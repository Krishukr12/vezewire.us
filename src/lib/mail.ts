import nodemailer from "nodemailer";
import { renderEnquiry, type Enquiry } from "@/lib/enquiry";
import { isRetryableMailError, withRetry } from "@/lib/retry";

export class MailConfigError extends Error {
  constructor() {
    super("Enquiry mail is not configured.");
    this.name = "MailConfigError";
  }
}

const salesInbox = "sales@vezewire.com";

function mailErrorDetails(error: unknown) {
  if (!error || typeof error !== "object") return { message: String(error) };
  const mailError = error as { code?: string; responseCode?: number; message?: string };
  return {
    code: mailError.code,
    responseCode: mailError.responseCode,
    message: mailError.message,
  };
}

function createTransport() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 587);
  const safePort = Number.isFinite(port) && port > 0 ? port : 587;
  return nodemailer.createTransport({
    host,
    port: safePort,
    secure: safePort === 465,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 20_000,
  });
}

export async function sendEnquiryMail(enquiry: Enquiry) {
  const transport = createTransport();
  if (!transport) throw new MailConfigError();

  const from = (process.env.SMTP_FROM || process.env.SMTP_USER || "").trim();
  const to = (process.env.ENQUIRY_TO || salesInbox).trim();
  if (!from || !to) throw new MailConfigError();

  const rendered = renderEnquiry(enquiry);
  await withRetry(
    () =>
      transport.sendMail({
        from,
        to,
        replyTo: rendered.replyTo,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
        attachments: enquiry.files.map((file) => ({
          filename: file.filename,
          content: file.content,
          contentType: file.contentType || undefined,
        })),
        headers: {
          "X-VezeWire-Submission": enquiry.submissionId,
        },
      }),
    {
      attempts: 3,
      delaysMs: [500, 1500],
      isRetryable: isRetryableMailError,
      onError: (error, attempt, willRetry) => {
        console.error("[enquiry] mail attempt failed", {
          submissionId: enquiry.submissionId,
          attempt,
          willRetry,
          ...mailErrorDetails(error),
        });
      },
    },
  );
}
