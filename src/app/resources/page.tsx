import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { resourcesNav } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Case studies, technical guides, FAQs, and facility information for VezeWire USA.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Engineering resources for procurement teams."
        description="Case studies, technical guides, FAQs, and facility information to help you qualify VezeWire as your cable assembly partner."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 md:grid-cols-2">
          {resourcesNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="surface-card group flex items-center justify-between p-7"
            >
              <h2 className="font-display text-xl font-semibold group-hover:text-primary transition">
                {item.label}
              </h2>
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
