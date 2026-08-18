import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { CTASection, PageHero } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Manufacturing Process",
  description:
    "How VezeWire takes cable assemblies from drawing review through production, testing, and lot release — with quality control at every stage.",
  path: "/quality/process",
});

const stages = [
  {
    step: "01",
    title: "Consultation",
    subtitle: "Spec intake",
    text: "We review your drawings, connector callouts, volumes, and application environment so the quote and build plan match what you actually need on the floor.",
    checkpoint: "Requirements captured · open questions closed",
    src: "/assets/workflow/wf-consultation.jpg",
    alt: "Engineering consultation with cable drawings and connector samples",
  },
  {
    step: "02",
    title: "Design review",
    subtitle: "DFM & validation",
    text: "Engineering validates manufacturability, material selection, routing, and test coverage before anything hits the line — reducing rework after release.",
    checkpoint: "DFM feedback · BOM & process plan locked",
    src: "/assets/workflow/wf-design-review.jpg",
    alt: "Design review of cable assembly drawings with precision measurement tools",
  },
  {
    step: "03",
    title: "Prototyping",
    subtitle: "First article",
    text: "Rapid first-article builds prove fit, form, and function. You get a sample you can install and measure against, with changes folded back into the work instructions.",
    checkpoint: "First article approved · build notes updated",
    src: "/assets/workflow/wf-prototyping.jpg",
    alt: "Technician building a prototype wire harness on a form board",
  },
  {
    step: "04",
    title: "Production",
    subtitle: "Scale build",
    text: "Released assemblies run under controlled work instructions with in-process checks — cut, strip, terminate, route, and finish to the same standard every lot.",
    checkpoint: "In-process inspection · lot traceability",
    src: "/assets/workflow/wf-production.jpg",
    alt: "Production floor assembly of multi-branch wire harnesses",
  },
  {
    step: "05",
    title: "Testing",
    subtitle: "Validation",
    text: "Every assembly receives 100% continuity testing plus manual dimension and visual inspection before it is cleared for packing.",
    checkpoint: "100% continuity · visual & dimension pass",
    src: "/assets/workflow/wf-testing.jpg",
    alt: "Electrical continuity and quality testing of finished assemblies",
  },
  {
    step: "06",
    title: "Delivery",
    subtitle: "Ship ready",
    text: "Finished lots ship with labeling, packaging, and documentation aligned to your program — ready for receiving, kitting, or line-side use.",
    checkpoint: "Docs complete · on-time release",
    src: "/assets/workflow/wf-delivery.jpg",
    alt: "Finished wire harnesses tagged, packed, and ready for shipment",
  },
] as const;

const qualityPillars = [
  "Documented work instructions at every station",
  "Material and lot traceability through release",
  "100% continuity testing before shipment",
  "ISO 13485:2016 and ISO 9001:2015 aligned controls",
];

export default function ProcessPage() {
  return (
    <>
      <PageJsonLd path="/quality/process" />
      <PageHero
        eyebrow={
          <Link href="/quality" className="label-mono hover:text-primary transition">
            ← Quality
          </Link>
        }
        title="Manufacturing Process"
        description="A disciplined path from first drawing review to tested assemblies on your dock — with quality gates you can audit."
      >
        <Link href="/rfq" className="btn-primary">
          Request a Quote
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
        <Link href="/quality/testing" className="btn-ghost">
          Testing Capabilities
        </Link>
      </PageHero>

      <section className="border-y border-border bg-surface/30">
        <div className="container-tight py-16 md:py-24">
          <ol className="space-y-10 md:space-y-14">
            {stages.map((stage, index) => {
              const imageLeft = index % 2 === 0;
              return (
                <Reveal key={stage.step} delay={index * 40}>
                  <li className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
                    <div
                      className={`relative overflow-hidden rounded-lg border border-border-strong bg-surface ${
                        imageLeft ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <div className="relative aspect-16/10 w-full">
                        <Image
                          src={stage.src}
                          alt={stage.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/50 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 inline-flex items-center rounded-md border border-border-strong/70 bg-background/80 px-2.5 py-1 font-mono text-[0.6rem] font-medium text-primary backdrop-blur-sm">
                          {stage.step}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`space-y-3 ${
                        imageLeft ? "md:order-2" : "md:order-1 md:text-right"
                      }`}
                    >
                      <p className="label-mono">{stage.subtitle}</p>
                      <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                        {stage.title}
                      </h3>
                      <p
                        className={`max-w-md leading-relaxed text-muted-foreground ${
                          imageLeft ? "" : "md:ml-auto"
                        }`}
                      >
                        {stage.text}
                      </p>
                      <p
                        className={`inline-flex items-start gap-2 rounded-md border border-border bg-surface px-3 py-2 text-left text-xs text-foreground/90 ${
                          imageLeft ? "" : "md:ml-auto"
                        }`}
                      >
                        <CircleCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden
                        />
                        <span>{stage.checkpoint}</span>
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="container-tight py-20 md:py-24">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="label-mono mb-3">Quality at every gate</p>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Controls that travel with the build
              </h2>
            </div>
            <p className="leading-relaxed text-muted-foreground lg:col-span-7">
              Process discipline is how we keep medical, automotive, and industrial
              programs consistent from prototype through production release.
            </p>
          </div>
        </Reveal>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {qualityPillars.map((item, index) => (
            <Reveal key={item} delay={index * 50}>
              <li className="flex h-full gap-3 rounded-lg border border-border bg-surface px-5 py-4">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <Reveal>
        <CTASection
          title="Ready to put a drawing through this process?"
          description="Share specifications and volumes — we will map the build path from consultation through tested delivery."
          secondaryHref="/quality/certifications"
          secondaryLabel="View Certifications"
        />
      </Reveal>
    </>
  );
}
