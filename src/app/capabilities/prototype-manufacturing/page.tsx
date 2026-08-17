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
  title: "Prototype Cable Assembly Services",
  description:
    "Rapid prototyping for product development and R&D teams. Fast-turn prototype cable assemblies with engineering support, low MOQ, and quick iteration.",
  path: "/capabilities/prototype-manufacturing",
});

const manufacturingCapabilities = [
  "Low minimum order quantities (1–50 units)",
  "Rapid turnaround (1–2 weeks)",
  "Engineering design support",
  "Material recommendation and sourcing",
  "Functional testing development",
  "Design iteration support",
  "Transition to production planning",
  "Cost optimization guidance",
];

const manufacturingProcess = [
  {
    step: "01",
    title: "Initial design consultation",
    text: "Review requirements and project goals",
  },
  {
    step: "02",
    title: "Material and connector selection",
    text: "Qualified components for your application",
  },
  {
    step: "03",
    title: "Rapid prototype cable assembly",
    text: "Quick-turn build of first articles",
  },
  {
    step: "04",
    title: "Functional testing and validation",
    text: "Verify performance before next revision",
  },
  {
    step: "05",
    title: "Design feedback and optimization",
    text: "DFM recommendations for production readiness",
  },
  {
    step: "06",
    title: "Production readiness assessment",
    text: "Path from prototype to steady manufacturing",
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
  .filter((c) => c.slug !== "prototype-manufacturing")
  .slice(0, 3);

export default function PrototypeCableAssemblyPage() {
  return (
    <>
      <PageJsonLd path="/capabilities/prototype-manufacturing" />
      <CapabilityServiceHero
        slug="prototype-manufacturing"
        title="Prototype Cable Assembly Services"
        description="Rapid prototyping for product development and R&D teams"
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            Service Overview
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Rapid prototype cable assembly and wire harness manufacturing services for OEMs,
              medical device companies, automotive suppliers, industrial equipment manufacturers,
              and product development teams across the United States.
            </p>
            <p>
              Our prototype manufacturing capabilities accelerate product development through
              fast-turnaround production, engineering support, and design-for-manufacturing (DFM)
              expertise. From proof-of-concept builds and functional testing to low-volume
              production runs, we help customers reduce development cycles, validate designs, and
              prepare for scalable manufacturing with confidence.
            </p>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <CapabilityVisualBand
          slug="prototype-manufacturing"
          title="First articles in days. Iterate with engineering, not guesswork."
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
