import { NextResponse } from "next/server";
import { EnquiryError, parseEnquiry } from "@/lib/enquiry";
import { allowEnquiry, rememberEnquiry, wasEnquirySent } from "@/lib/enquiry-guard";
import { MailConfigError, sendEnquiryMail } from "@/lib/mail";

export const runtime = "nodejs";
export const maxDuration = 20;

const failedMessage =
  "We couldn't send this just now. Please try again, or email sales@vezewire.com.";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function sameOrigin(request: Request) {
  const host = request.headers.get("host");
  if (!host) return false;
  const source = request.headers.get("origin") || request.headers.get("referer");
  if (!source) return false;
  try {
    return new URL(source).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: failedMessage }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Could not read your request." }, { status: 400 });
  }

  try {
    const enquiry = await parseEnquiry(form);
    if (enquiry.honeypot) return NextResponse.json({ ok: true });
    if (wasEnquirySent(enquiry.submissionId)) return NextResponse.json({ ok: true });
    if (!allowEnquiry(clientIp(request), enquiry.submissionId)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 },
      );
    }

    await sendEnquiryMail(enquiry);
    rememberEnquiry(enquiry.submissionId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof EnquiryError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    if (error instanceof MailConfigError) {
      console.error("[enquiry] mail is not configured");
      return NextResponse.json({ error: failedMessage }, { status: 503 });
    }
    console.error(
      "[enquiry] send failed",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json({ error: failedMessage }, { status: 502 });
  }
}
