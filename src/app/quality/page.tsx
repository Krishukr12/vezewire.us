import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Quality & Compliance",
  description:
    "ISO 13485:2016 and ISO 9001:2015 certified manufacturing with 100% continuity testing and manual dimension and visual inspection.",
  path: "/quality",
});

const qualityLinks = [
  {
    href: "/quality/certifications",
    title: "Certifications",
    description:
      "ISO 13485:2016 and ISO 9001:2015 certification documentation.",
  },
  {
    href: "/quality/testing",
    title: "Testing Capabilities",
    description:
      "100% continuity testing and manual dimension and visual inspection.",
  },
  {
    href: "/quality/process",
    title: "Manufacturing Process",
    description:
      "Disciplined process from drawing review through final lot release.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageJsonLd path="/quality" />
      <PageHero
        eyebrow="Quality"
        title="Quality you can audit."
        description="Every assembly runs the same disciplined manufacturing and quality process: documented, traceable, and built to the standard your program requires."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {qualityLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="surface-card group flex flex-col p-7"
            >
              <h2 className="font-display mb-3 text-xl font-semibold group-hover:text-primary transition">
                {item.title}
              </h2>
              <p className="mb-5 flex-1 text-sm text-muted-foreground">
                {item.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
