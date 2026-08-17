import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Certifications & Compliance",
  description:
    "ISO 13485:2016 and ISO 9001:2015 certified cable assembly manufacturing.",
  path: "/quality/certifications",
});

const certifications = [
  {
    title: "ISO 13485:2016",
    description:
      "Medical devices quality management system certification covering design, manufacturing, testing, and shipping processes.",
    src: "/assets/certifications/iso-13485.svg",
    alt: "ISO 13485:2016 Certified Company",
  },
  {
    title: "ISO 9001:2015",
    description:
      "Quality management system certification for manufacturing processes and continuous improvement.",
    src: "/assets/certifications/iso-9001.svg",
    alt: "ISO 9001:2015 Certified Company",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageJsonLd path="/quality/certifications" />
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
            <div key={cert.title} className="surface-card flex flex-col p-7">
              <div className="mb-6 flex aspect-[16/10] w-full items-center justify-center rounded-md bg-white p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.src}
                  alt={cert.alt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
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
