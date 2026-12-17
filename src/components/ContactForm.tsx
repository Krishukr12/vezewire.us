"use client";

import { useRef, useState } from "react";
import { postEnquiry } from "@/lib/submit-enquiry";

const contactSubjects = [
  "General Inquiry",
  "Request a Quote",
  "Engineering Consultation",
  "Design Review",
  "Existing Order Support",
];

const inputClass =
  "w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary";

export function ContactForm() {
  const sendingRef = useRef(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="surface-card space-y-3 p-7 lg:p-9">
        <h2 className="font-display text-2xl font-bold tracking-tight">Message sent</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Thanks. We typically respond within 24 hours during business days.
        </p>
        <button type="button" className="btn-ghost mt-2" onClick={() => setSent(false)}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="surface-card relative space-y-5 p-7 lg:p-9"
      onSubmit={async (event) => {
        event.preventDefault();
        if (sendingRef.current) return;
        const form = event.currentTarget;
        if (!form.reportValidity()) return;

        const submissionId = crypto.randomUUID();
        sendingRef.current = true;
        setSending(true);
        setError("");
        try {
          await postEnquiry(() => {
            const body = new FormData(form);
            body.delete("files");
            const firstName = String(body.get("firstName") ?? "").trim();
            const lastName = String(body.get("lastName") ?? "").trim();
            body.set("name", `${firstName} ${lastName}`.trim());
            body.set("source", "contact");
            body.set("submissionId", submissionId);
            return body;
          });
          setSent(true);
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
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            First Name <span className="text-primary">*</span>
          </span>
          <input required name="firstName" autoComplete="given-name" type="text" className={inputClass} />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Last Name <span className="text-primary">*</span>
          </span>
          <input required name="lastName" autoComplete="family-name" type="text" className={inputClass} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Email Address <span className="text-primary">*</span>
          </span>
          <input required name="email" autoComplete="email" type="email" className={inputClass} />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">Phone Number</span>
          <input name="phone" autoComplete="tel" type="tel" className={inputClass} />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Company Name</span>
        <input name="company" autoComplete="organization" type="text" className={inputClass} />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">
          Subject <span className="text-primary">*</span>
        </span>
        <select required name="subject" defaultValue="General Inquiry" className={inputClass}>
          {contactSubjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">
          Message <span className="text-primary">*</span>
        </span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Please describe your inquiry or requirements..."
          className={inputClass}
        />
      </label>

      {error ? (
        <p className="text-sm text-primary" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
        disabled={sending}
      >
        {sending ? "Sending…" : "Send Message"}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        We typically respond within 24 hours during business days.
      </p>

      <div className="absolute -left-[9999px] !m-0 h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this blank
          <input name="vw_hp" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </form>
  );
}
