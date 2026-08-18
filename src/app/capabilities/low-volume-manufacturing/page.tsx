import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  Award,
  CircleCheck,
  FileCheck,
  ShieldCheck,
} from "lucide-react";
import {
  CapabilityRelatedGrid,
  CapabilityServiceHero,
  CapabilityVisualBand,
} from "@/components/CapabilityMedia";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { capabilities } from "@/lib/data";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Low Volume Cable Manufacturing",
  description:
    "Low-volume cable assembly manufacturing services for OEMs requiring prototype, pilot, and specialized production runs without high-volume commitments. Cost-effective low-volume manufacturing with ISO 13485:2016 and ISO 9001:2015 quality systems.",
  path: "/capabilities/low-volume-manufacturing",
});

const manufacturingCapabilities = [
  "Flexible order quantities (50–5,000 units)",
  "No tooling amortization requirements",
  "Quality systems and traceability",
  "Scalable to higher volumes",
  "Engineering documentation included",
  "Material procurement management",
  "Inventory and release programs",
  "Just-in-time delivery options",
];

const manufacturingProcess = [
  {
    step: "01",
    title: "Volume assessment and pricing",
    text: "Quote based on quantity and program requirements",
  },
  {
    step: "02",
    title: "Production planning and scheduling",
    text: "Build schedule aligned to your release plan",
  },
  {
    step: "03",
    title: "Material procurement and staging",
    text: "Components sourced and kitted for production",
  },
  {
    step: "04",
    title: "Manufacturing with quality control",
    text: "In-process inspection at every build stage",
  },
  {
    step: "05",
    title: "Testing and validation",
    text: "100% continuity testing and final inspection",
  },
  {
    step: "06",
    title: "Packaging and delivery",
    text: "Labeled, documented, and shipped on schedule",
  },
];

const qualityStandards = [
  {
    icon: ShieldCheck,
    title: "100% Testing",
    text: "100% continuity testing and manual dimension and visual inspection on all assemblies",
  },
  {
    icon: Award,
    title: "ISO Certified",
    text: "ISO 13485:2016 and ISO 9001:2015 quality management systems",
  },
  {
    icon: FileCheck,
    title: "Full Traceability",
    text: "Complete documentation and material tracking",
  },
];

const faqs = [
  {
    question: "What information do you need for a quote?",
    answer:
      "We need technical specifications including wire types, connectors, quantities, and any special requirements. Drawings or samples are helpful but not required.",
  },
  {
    question: "Do you provide engineering support?",
    answer:
      "Yes, our engineering team provides design review, material selection guidance, and manufacturing optimization recommendations at no additional cost.",
  },
  {
    question: "What are your quality standards?",
    answer:
      "We are certified to ISO 13485:2016 and ISO 9001:2015, with 100% continuity testing and manual dimension and visual inspection on every assembly.",
  },
  {
    question: "Can you handle both prototype and production?",
    answer:
      "Yes, we support the full product lifecycle from prototype development through high-volume manufacturing with consistent quality.",
  },
];

const otherCapabilities = capabilities
  .filter((c) => c.slug !== "low-volume-manufacturing")
  .slice(0, 3);

export default function LowVolumeManufacturingPage() {
  return (
    <>
      <PageJsonLd path="/capabilities/low-volume-manufacturing" />
      <CapabilityServiceHero
        slug="low-volume-manufacturing"
        title="Low Volume Cable Manufacturing"
        description="Low-volume cable assembly manufacturing services for OEMs requiring prototype, pilot, and specialized production runs without high-volume commitments."
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            Service Overview
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Low-volume cable assembly and wire harness manufacturing services designed for OEMs,
              startups, and product development teams that require flexibility, precision, and rapid
              turnaround. We support medical devices, robotics, industrial automation, automotive
              electronics, renewable energy systems, aerospace, and defense applications with
              production volumes tailored to your exact requirements.
            </p>
            <p>
              Whether you&apos;re developing next-generation robotic systems, launching a new
              product, supporting aftermarket demand, or managing specialized equipment programs,
              our low-volume manufacturing solutions deliver the same quality standards, engineering
              expertise, and testing protocols as full-scale production. With scalable manufacturing
              capabilities, customers can seamlessly transition from prototype and pilot builds to
              volume production as demand grows.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <CapabilityVisualBand
          slug="low-volume-manufacturing"
          title="Pilot lots and specialty runs with production-grade process control."
        />
      </Reveal>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              Manufacturing Capabilities
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {manufacturingCapabilities.map((item, index) => (
              <Reveal key={item} delay={index * 50}>
                <div className="surface-card flex h-full gap-3 p-6">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Manufacturing Process
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {manufacturingProcess.map(({ step, title, text }, index) => (
            <Reveal key={step} delay={index * 60}>
              <div className="surface-card h-full p-7">
                <p className="font-display mb-3 text-4xl font-bold text-primary/30">{step}</p>
                <h3 className="font-display mb-2 text-lg font-semibold leading-snug">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Quality Standards & Testing
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Every assembly undergoes rigorous testing and quality control procedures to ensure
                compliance with industry standards and customer specifications.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {qualityStandards.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 70}>
                <div className="surface-card h-full p-7 text-center">
                  <div className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" aria-hidden />
                  </div>
                  <h3 className="font-display mb-2 text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 70}>
              <div className="surface-card h-full p-7">
                <h3 className="font-display mb-3 text-lg font-semibold">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <CTASection
          title="Ready to Discuss Your Project?"
          description="Request a detailed quote or schedule an engineering consultation to review your specifications."
          secondaryHref="/contact"
          secondaryLabel="Contact Us"
        />
      </Reveal>

      <section className="container-tight border-t border-border py-24">
        <Reveal>
          <h2 className="font-display mb-8 text-2xl font-bold">Other capabilities</h2>
        </Reveal>
        <Reveal delay={60}>
          <CapabilityRelatedGrid items={otherCapabilities} />
        </Reveal>
      </section>
    </>
  );
}
