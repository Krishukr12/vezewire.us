import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Technical Guides",
  description:
    "Technical guides for cable assembly specifications and manufacturing best practices.",
  path: "/resources/guides",
});

const guides = [
  {
    title: "Design for Manufacturability (DFM) Checklist",
    description:
      "Key drawing and BOM elements that speed up quoting, reduce rework, and improve first-article yield.",
  },
  {
    title: "Connector Selection for Harsh Environments",
    description:
      "Sealed connectors, shielding options, and jacket materials for automotive, industrial, and outdoor applications.",
  },
  {
    title: "High-Voltage Cable Assembly Best Practices",
    description:
      "Isolation, routing, labeling, and test requirements for EV and battery interconnect programs.",
  },
];

export default function GuidesPage() {
  return (
    <>
      <PageJsonLd path="/resources/guides" />
      <PageHero
        eyebrow={
          <Link href="/resources" className="label-mono hover:text-primary transition">
            ← Resources
          </Link>
        }
        title="Technical Guides"
        description="Practical guidance for procurement and engineering teams specifying custom cable assemblies and wire harnesses."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <div key={guide.title} className="surface-card p-7">
              <h2 className="font-display mb-3 text-lg font-semibold">{guide.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {guide.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
