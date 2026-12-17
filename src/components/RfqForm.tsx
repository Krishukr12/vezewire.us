"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, FileText, Upload, X } from "lucide-react";
import { postEnquiry } from "@/lib/submit-enquiry";

const accepted =
  ".pdf,.dxf,.dwg,.step,.stp,.igs,.iges,.xlsx,.xls,.csv,.zip,.png,.jpg,.jpeg";
const acceptedPattern =
  /\.(pdf|dxf|dwg|step|stp|igs|iges|xlsx|xls|csv|zip|png|jpe?g)$/i;
const maxFiles = 10;
const maxTotalBytes = 4 * 1024 * 1024;

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/55 focus:border-primary focus:ring-2 focus:ring-primary/25";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function RfqForm() {
  const fileRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [files, setFiles] = useState<File[]>([]);
  const [fileNote, setFileNote] = useState("");
  const [dragging, setDragging] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const sendingRef = useRef(false);
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(
    null,
  );

  useEffect(() => {
    if (!submitted) return;
    document.getElementById("rfq-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [submitted]);

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    const next = [...files];
    let skippedForLimit = false;
    let rejected = false;
    for (const file of Array.from(list)) {
      if (!acceptedPattern.test(file.name)) {
        rejected = true;
        continue;
      }
      if (next.some((item) => item.name === file.name && item.size === file.size)) {
        continue;
      }
      if (next.length >= maxFiles) {
        skippedForLimit = true;
        break;
      }
      next.push(file);
    }
    setFiles(next);
    if (skippedForLimit) setFileNote(`You can attach up to ${maxFiles} files.`);
    else if (rejected) setFileNote("Use PDF, DXF, STEP, XLSX, ZIP, or an image.");
    else setFileNote("");
    if (fileRef.current) fileRef.current.value = "";
  }

  if (submitted) {
    return (
      <div
        id="rfq-form"
        className="scroll-mt-24 rounded-lg border border-border border-t-2 border-t-primary bg-surface px-6 py-14 text-center md:px-10"
      >
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
          <Check className="h-5 w-5" aria-hidden />
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Request received</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Thanks, {submitted.name}. We’ll reply to {submitted.email} within one
          to two business days.
        </p>
        <button
          type="button"
          className="btn-ghost mt-8"
          onClick={() => {
            setSubmitted(null);
            setFiles([]);
            setFileNote("");
          }}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="rfq-form"
      className="relative scroll-mt-24 rounded-lg border border-border border-t-2 border-t-primary bg-surface"
      onSubmit={async (event) => {
        event.preventDefault();
        if (sendingRef.current) return;
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
        if (totalBytes > maxTotalBytes) {
          setError("Attachments must be 4 MB or less in total.");
          return;
        }

        const data = new FormData(form);
        const name = String(data.get("name") ?? "").trim();
        const email = String(data.get("email") ?? "").trim();
        const submissionId = crypto.randomUUID();
        sendingRef.current = true;
        setSending(true);
        setError("");
        try {
          await postEnquiry(() => {
            const body = new FormData(form);
            body.delete("files");
            for (const file of files) body.append("files", file);
            body.set("source", "rfq");
            body.set("submissionId", submissionId);
            return body;
          });
          setSubmitted({ name, email });
        } catch (submitError) {
          setError(
            submitError instanceof Error
              ? submitError.message
              : "We couldn't send this just now. Please try again.",
          );
        } finally {
          sendingRef.current = false;
          setSending(false);
        }
      }}
    >
      <div className="border-b border-border px-5 py-5 md:px-7">
        <p className="label-mono mb-1.5">Quote request</p>
        <h2 className="text-xl font-semibold tracking-tight">
          Tell us what you need
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A name, an email, and a sentence is enough. Drawings help if you have them.
        </p>
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this blank
          <input name="vw_hp" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="space-y-4 px-5 py-6 md:px-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rfq-name" className="mb-1.5 block text-[0.8rem] font-medium">
              Name <span className="text-primary">*</span>
            </label>
            <input
              id="rfq-name"
              name="name"
              required
              autoComplete="name"
              type="text"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="rfq-email" className="mb-1.5 block text-[0.8rem] font-medium">
              Work email <span className="text-primary">*</span>
            </label>
            <input
              id="rfq-email"
              name="email"
              required
              autoComplete="email"
              type="email"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="rfq-company" className="mb-1.5 block text-[0.8rem] font-medium">
            Company <span className="text-primary">*</span>
          </label>
          <input
            id="rfq-company"
            name="company"
            required
            autoComplete="organization"
            type="text"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="rfq-message" className="mb-1.5 block text-[0.8rem] font-medium">
            What should we quote? <span className="text-primary">*</span>
          </label>
          <textarea
            id="rfq-message"
            name="message"
            required
            rows={4}
            placeholder="A harness, cable, or box build — quantity if you know it."
            className={`${fieldClass} resize-y leading-relaxed`}
          />
        </div>

        <div>
          <input
            ref={fileRef}
            id="rfq-files"
            type="file"
            multiple
            accept={accepted}
            className="sr-only"
            onChange={(event) => addFiles(event.target.files)}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault();
              dragDepth.current += 1;
              setDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={(event) => {
              event.preventDefault();
              dragDepth.current -= 1;
              if (dragDepth.current <= 0) {
                dragDepth.current = 0;
                setDragging(false);
              }
            }}
            onDrop={(event) => {
              event.preventDefault();
              dragDepth.current = 0;
              setDragging(false);
              addFiles(event.dataTransfer.files);
            }}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
              dragging
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border bg-background text-foreground hover:border-border-strong"
            }`}
          >
            <Upload className="h-4 w-4 text-primary" aria-hidden />
            {dragging ? "Drop to attach" : "Attach drawings"}
            <span className="text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              Optional
            </span>
          </button>

          {files.length > 0 ? (
            <ul className="mt-2 space-y-1.5" aria-label="Attached files">
              {files.map((file, index) => (
                <li
                  key={`${file.name}-${file.size}-${index}`}
                  className="flex items-center gap-3 rounded-md border border-border bg-background px-3 py-2"
                >
                  <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
                  <span className="shrink-0 text-[0.7rem] text-muted-foreground">
                    {formatSize(file.size)}
                  </span>
                  <button
                    type="button"
                    className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => {
                      setFiles((current) => current.filter((_, i) => i !== index));
                      setFileNote("");
                    }}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {fileNote ? (
            <p className="mt-2 text-xs text-primary" role="status">
              {fileNote}
            </p>
          ) : null}
        </div>
      </div>

      <div className="border-t border-border px-5 py-5 md:px-7">
        {error ? (
          <p className="mb-3 text-sm text-primary" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
          disabled={sending}
        >
          {sending ? "Sending…" : "Request a quote"}
          {sending ? null : <ArrowRight className="h-4 w-4" aria-hidden />}
        </button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          We’ll reply within one to two business days. We don’t share your details.
        </p>
      </div>
    </form>
  );
}
