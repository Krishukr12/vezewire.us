import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description:
    "ISO 13485:2016 and ISO 9001:2015 certified cable assembly manufacturing.",
};

const certifications = [
  {
    title: "ISO 13485:2016",
    description:
      "Medical devices quality management system certification covering design, manufacturing, testing, and shipping processes.",
  },
  {
    title: "ISO 9001:2015",
    description:
      "Quality management system certification for manufacturing processes and continuous improvement.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <Link href="/quality" className="label-mono hover:text-primary transition">
            ← Quality
          </Link>
        }
        title="Certifications & Compliance"
        description="Our manufacturing facility maintains the highest industry standards with comprehensive quality management systems and validation protocols."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => (
            <div key={cert.title} className="surface-card p-7">
              <h2 className="font-display mb-3 text-xl font-semibold">{cert.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
