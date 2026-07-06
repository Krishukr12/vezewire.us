import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { PageHero } from "@/components/ui";
import { capabilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Manufacturing Capabilities",
  description:
    "Engineering-grade cable assembly services from prototype to production.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Engineering-Grade Cable Assembly Services"
        description="Comprehensive manufacturing solutions from prototype to production, backed by rigorous quality control and technical expertise."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <Link
              key={cap.slug}
              href={`/capabilities/${cap.slug}`}
              className="surface-card group flex flex-col p-7"
            >
              <h2 className="font-display mb-3 text-xl font-semibold transition group-hover:text-primary">
                {cap.name}
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {cap.short}
              </p>
              <ul className="mb-5 space-y-2">
                {cap.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn More
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
