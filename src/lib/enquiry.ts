const maxFiles = 10;
const maxTotalBytes = 4 * 1024 * 1024;
const allowedExtensions = new Set([
  "pdf",
  "dxf",
  "dwg",
  "step",
  "stp",
  "igs",
  "iges",
  "xlsx",
  "xls",
  "csv",
  "zip",
  "png",
  "jpg",
  "jpeg",
]);

export class EnquiryError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "EnquiryError";
    this.status = status;
  }
}

export type EnquiryFile = {
  filename: string;
  content: Buffer;
  contentType: string;
  size: number;
};

export type Enquiry = {
  submissionId: string;
  source: "rfq" | "contact";
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  honeypot: string;
  files: EnquiryFile[];
};

function oneLine(value: string, max: number) {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function field(form: FormData, name: string, max: number) {
  return oneLine(String(form.get(name) ?? ""), max);
}

function isUpload(value: FormDataEntryValue): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    "arrayBuffer" in value &&
    "name" in value &&
    "size" in value
  );
}

function safeFilename(name: string) {
  const base = name.split(/[/\\]/).pop() ?? "attachment";
  const cleaned = base.replace(/[^\w.\- ()]+/g, "_").slice(0, 120);
  return cleaned || "attachment";
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function readFiles(form: FormData) {
  const uploads = form.getAll("files").filter(isUpload).filter((file) => file.size > 0);
  if (uploads.length > maxFiles) {
    throw new EnquiryError("You can attach up to 10 files.", 400);
  }

  let total = 0;
  const files: EnquiryFile[] = [];
  for (const file of uploads) {
    const filename = safeFilename(file.name);
    const extension = filename.split(".").pop()?.toLowerCase() ?? "";
    if (!allowedExtensions.has(extension)) {
      throw new EnquiryError("Use PDF, DXF, STEP, XLSX, ZIP, or an image.", 400);
    }
    total += file.size;
    if (total > maxTotalBytes) {
      throw new EnquiryError("Attachments must be 4 MB or less in total.", 413);
    }
    files.push({
      filename,
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
      size: file.size,
    });
  }
  return files;
}

export async function parseEnquiry(form: FormData): Promise<Enquiry> {
  const source = field(form, "source", 20);
  if (source !== "rfq" && source !== "contact") {
    throw new EnquiryError("Could not send your request.", 400);
  }

  const name = field(form, "name", 120);
  const email = field(form, "email", 200).toLowerCase();
  const company = field(form, "company", 160);
  const phone = field(form, "phone", 40);
  const subject = field(form, "subject", 120);
  const message = String(form.get("message") ?? "").replace(/\r\n/g, "\n").trim().slice(0, 5000);
  const submissionId = field(form, "submissionId", 80);
  const honeypot = String(form.get("vw_hp") ?? "").trim();

  if (!name) throw new EnquiryError("Enter your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new EnquiryError("Enter a valid email address.", 400);
  }
  if (source === "rfq" && !company) throw new EnquiryError("Enter your company.", 400);
  if (source === "contact" && !subject) throw new EnquiryError("Choose a subject.", 400);
  if (!message) throw new EnquiryError("Tell us what you need.", 400);
  if (!/^[A-Za-z0-9_-]{8,80}$/.test(submissionId)) {
    throw new EnquiryError("Could not send your request.", 400);
  }

  return {
    submissionId,
    source,
    name,
    email,
    company,
    phone,
    subject,
    message,
    honeypot,
    files: source === "contact" ? [] : await readFiles(form),
  };
}

export function renderEnquiry(enquiry: Enquiry) {
  const kind = enquiry.source === "rfq" ? "Quote request" : "Website enquiry";
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Company", enquiry.company || "—"],
    ["Phone", enquiry.phone || "—"],
    ["Subject", enquiry.subject || (enquiry.source === "rfq" ? "Quote request" : "—")],
    ["Page", enquiry.source === "rfq" ? "https://vezewire.us/rfq" : "https://vezewire.us/contact"],
  ];
  const attachments = enquiry.files.length
    ? enquiry.files.map((file) => `- ${file.filename} (${formatSize(file.size)})`).join("\n")
    : "None";

  const text = [
    `${kind} from vezewire.us`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    enquiry.message,
    "",
    "Attachments:",
    attachments,
  ].join("\n");

  const subject = oneLine(
    enquiry.source === "rfq"
      ? `Quote request — ${enquiry.company || enquiry.name}`
      : `${enquiry.subject || "Website enquiry"} — ${enquiry.name}`,
    140,
  );

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#666">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const html = [
    `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111">`,
    `<p style="margin:0 0 12px"><strong>${escapeHtml(kind)}</strong> from vezewire.us</p>`,
    `<table style="border-collapse:collapse">${htmlRows}</table>`,
    `<p style="margin:16px 0 4px"><strong>Message</strong></p>`,
    `<p style="margin:0;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>`,
    `<p style="margin:16px 0 4px"><strong>Attachments</strong></p>`,
    `<p style="margin:0;white-space:pre-wrap">${escapeHtml(attachments)}</p>`,
    `</div>`,
  ].join("");

  return { subject, text, html, replyTo: enquiry.email };
}
