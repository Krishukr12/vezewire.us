import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { facilitySections } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing Facility",
  description:
    "Tour the VezeWire USA manufacturing facility — form-board stations, crimp cells, test benches, and quality lab.",
};

export default function FacilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing Facility"
        title="Inside the facility that ships your program."
        description="People trust factories they can see. Here's where your harnesses get formed, crimped, tested, and packed for shipment."
      />

      <section className="container-tight pb-12">
        <div className="relative w-full overflow-hidden rounded-lg border border-border-strong">
          <Image
            src="/assets/facility-D7ii-qw2.jpg"
            alt="Inside the VezeWire manufacturing facility"
            width={1400}
            height={600}
            className="aspect-[21/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="container-tight grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {facilitySections.map((section) => (
          <div key={section.title} className="surface-card p-7">
            <h2 className="font-display mb-3 text-xl font-semibold">{section.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {section.description}
            </p>
          </div>
        ))}
      </section>

      <section className="container-tight py-24 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          Want to qualify our facility?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Request our quality manual, audit info, and certifications — or schedule
          a virtual walkthrough.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/rfq" className="btn-primary">
            Request Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
