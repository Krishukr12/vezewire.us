import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact VezeWire USA",
  description: "Contact our U.S. engineering team for cable assembly and wire harness programs.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your program."
        description="Send us your drawings, BOM, or just a description of what you're building. Our U.S. engineering team responds within one business day."
      />

      <section className="container-tight grid gap-12 py-24 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="label-mono mb-1">Phone (US)</p>
              <a href={site.phoneHref} className="font-display text-xl font-semibold hover:text-primary transition">
                {site.phone}
              </a>
            </div>
            <div>
              <p className="label-mono mb-1">Email</p>
              <a href={site.emailHref} className="font-display text-xl font-semibold hover:text-primary transition">
                {site.email}
              </a>
            </div>
            <div>
              <p className="label-mono mb-1">U.S. Office</p>
              <p className="text-muted-foreground">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region}, {site.address.country}
              </p>
            </div>
          </div>

          <div className="surface-card p-6">
            <h2 className="font-display mb-4 text-lg font-semibold">What to include</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Harness drawing or photo (PDF / DXF / STEP)</li>
              <li>Expected annual quantity & ship-to state</li>
              <li>Industry & applicable standards (AS9100, ISO 13485:2016, UL, etc.)</li>
              <li>Target unit cost or budget if known</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm type="contact" />
        </div>
      </section>
    </>
  );
}
