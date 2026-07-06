import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { industries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Specialized cable assembly solutions for medical, EV, aerospace, robotics, industrial, and automotive OEMs.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Trusted by Leading Industries"
        description="Specialized cable assembly solutions engineered for the unique requirements of each industry sector."
      />

      <section className="container-tight py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="surface-card group flex min-h-[180px] flex-col justify-between p-7"
            >
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold transition group-hover:text-primary">
                  {ind.name}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {ind.short}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                View Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
