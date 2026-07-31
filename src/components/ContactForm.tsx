"use client";

type ContactFormProps = {
  type: "contact" | "rfq";
};

const industries = [
  "Automotive",
  "Medical Devices",
  "Aerospace",
  "Robotics",
  "Industrial Equipment",
  "EV & Battery Systems",
  "Agricultural Equipment",
  "Power Panel",
  "Other / not sure",
];

const contactSubjects = [
  "General Inquiry",
  "Request a Quote",
  "Engineering Consultation",
  "Design Review",
  "Existing Order Support",
];

const inputClass =
  "w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary";

export function ContactForm({ type }: ContactFormProps) {
  if (type === "contact") {
    return (
      <form
        className="surface-card space-y-5 p-7 lg:p-9"
        onSubmit={(e) => {
          e.preventDefault();
          alert(
            "Thank you! We typically respond within 24 hours during business days.",
          );
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-medium">
              First Name <span className="text-primary">*</span>
            </span>
            <input required type="text" className={inputClass} />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-medium">
              Last Name <span className="text-primary">*</span>
            </span>
            <input required type="text" className={inputClass} />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-medium">
              Email Address <span className="text-primary">*</span>
            </span>
            <input required type="email" className={inputClass} />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-medium">Phone Number</span>
            <input type="tel" className={inputClass} />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="text-sm font-medium">Company Name</span>
          <input type="text" className={inputClass} />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Subject <span className="text-primary">*</span>
          </span>
          <select
            required
            defaultValue="General Inquiry"
            className={inputClass}
          >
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
            rows={5}
            placeholder="Please describe your inquiry or requirements..."
            className={inputClass}
          />
        </label>

        <button type="submit" className="btn-primary w-full justify-center">
          Send Message
        </button>

        <p className="text-center text-sm text-muted-foreground">
          We typically respond within 24 hours during business days.
        </p>
      </form>
    );
  }

  return (
    <form
      className="surface-card space-y-5 p-7 lg:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thank you! Our team will respond within one business day.");
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Full name <span className="text-primary">*</span>
          </span>
          <input required type="text" className={inputClass} />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Company <span className="text-primary">*</span>
          </span>
          <input required type="text" className={inputClass} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Work email <span className="text-primary">*</span>
          </span>
          <input required type="email" className={inputClass} />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">Phone</span>
          <input type="tel" className={inputClass} />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Industry</span>
        <select className={inputClass}>
          <option value="">Select…</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">
          Project description <span className="text-primary">*</span>
        </span>
        <textarea required rows={5} className={inputClass} />
      </label>

      <div className="rounded-md border border-dashed border-border-strong p-8 text-center">
        <p className="text-sm font-medium">Upload drawings, BOM, specs</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Click to upload files — PDF, DXF, STEP, XLSX — up to 10 files
        </p>
        <input type="file" multiple className="mt-4 text-xs" />
      </div>

      <button type="submit" className="btn-primary w-full justify-center">
        Send RFQ
      </button>

      <p className="text-xs text-muted-foreground">
        By submitting, you agree we may contact you about your request. We
        don&apos;t share your information.
      </p>
    </form>
  );
}
