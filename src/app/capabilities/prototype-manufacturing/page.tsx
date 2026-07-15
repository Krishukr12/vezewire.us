import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CircleCheck,
  FileCheck,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { capabilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Prototype Cable Assembly Services | VezeWire USA",
  description:
    "Rapid prototyping for product development and R&D teams. Fast-turn prototype cable assemblies with engineering support, low MOQ, and quick iteration.",
};

const keySpecifications = [
  { label: "Minimum Order", value: "1 unit" },
  { label: "Typical Lead Time", value: "5–10 business days" },
  { label: "Engineering Support", value: "Included" },
  { label: "Design Iterations", value: "Unlimited revisions" },
];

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
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-20 lg:py-28">
          <p className="hero-stagger-item label-mono mb-4">Manufacturing Services</p>
          <h1 className="hero-stagger-item font-display max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Prototype Cable Assembly Services
          </h1>
          <p className="hero-stagger-item mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Rapid prototyping for product development and R&D teams
          </p>
          <div className="hero-stagger-item mt-8">
            <Link href="/rfq" className="btn-primary">
              Request Quote
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-tight grid gap-12 py-24 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Reveal>
            <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
              Service Overview
            </h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Fast-turnaround prototype cable assemblies for startups, R&D teams, and product
                development programs. Engineering support included to accelerate your design
                iteration process.
              </p>
              <p>
                Our prototype services enable rapid development cycles with quick-turn manufacturing
                capabilities. We support low-volume runs from single units to small batches, with
                full engineering collaboration to optimize your designs for manufacturability.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="lg:col-span-4">
          <div className="surface-card border-primary/20 bg-surface-elevated p-7">
            <h3 className="font-display mb-5 text-lg font-semibold">Key Specifications</h3>
            <dl className="space-y-4">
              {keySpecifications.map((spec) => (
                <div key={spec.label}>
                  <dt className="label-mono mb-1 text-[0.65rem]!">{spec.label}</dt>
                  <dd className="font-display font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/rfq" className="btn-primary mt-6 w-full justify-center">
              Request Quote
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </Reveal>
      </section>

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
        <div className="grid gap-4 md:grid-cols-3">
          {otherCapabilities.map((other, index) => (
            <Reveal key={other.slug} delay={index * 70}>
              <Link
                href={`/capabilities/${other.slug}`}
                className="surface-card group block p-6"
              >
                <h3 className="font-display mb-2 font-semibold group-hover:text-primary transition">
                  {other.name}
                </h3>
                <p className="text-sm text-muted-foreground">{other.short}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
