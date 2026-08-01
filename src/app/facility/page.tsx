import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facilitySections } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing Facility",
  description:
    "Tour the VezeWire USA manufacturing facility — form-board stations, crimp cells, test benches, and quality lab.",
};

export default function FacilityPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative space-y-10 py-20 lg:space-y-12 lg:py-24">
          <div>
            <p className="label-mono mb-4">Manufacturing Facility</p>
            <h1 className="font-display max-w-4xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Inside the facility that ships your program.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              People trust factories they can see. Here&apos;s where your harnesses
              get formed, crimped, tested, and packed for shipment.
            </p>
          </div>
          <div className="relative w-full overflow-hidden rounded-lg border border-border-strong">
            <video
              src="/assets/facility-masks.mp4"
              className="aspect-[21/9] w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Inside the VezeWire manufacturing facility"
            />
          </div>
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
