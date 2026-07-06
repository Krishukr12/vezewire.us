"use client";

type ContactFormProps = {
  type: "contact" | "rfq";
};

const industries = [
  "Medical Devices",
  "EV & Battery Systems",
  "Aerospace",
  "Robotics",
  "Industrial Equipment",
  "Automotive",
  "Other / not sure",
];

export function ContactForm({ type }: ContactFormProps) {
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
          <input
            required
            type="text"
            className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Company <span className="text-primary">*</span>
          </span>
          <input
            required
            type="text"
            className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium">
            Work email <span className="text-primary">*</span>
          </span>
          <input
            required
            type="email"
            className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">Phone</span>
          <input
            type="tel"
            className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Industry</span>
        <select className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary">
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
          {type === "rfq" ? "Project description" : "Project details"}{" "}
          {type === "rfq" && <span className="text-primary">*</span>}
        </span>
        <textarea
          required={type === "rfq"}
          rows={5}
          className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
        />
      </label>

      {type === "rfq" && (
        <div className="rounded-md border border-dashed border-border-strong p-8 text-center">
          <p className="text-sm font-medium">Upload drawings, BOM, specs</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Click to upload files — PDF, DXF, STEP, XLSX — up to 10 files
          </p>
          <input type="file" multiple className="mt-4 text-xs" />
        </div>
      )}

      <button type="submit" className="btn-primary w-full justify-center">
        {type === "rfq" ? "Send RFQ" : "Send request"}
      </button>

      <p className="text-xs text-muted-foreground">
        By submitting, you agree we may contact you about your request. We
        don&apos;t share your information.
      </p>
    </form>
  );
}
