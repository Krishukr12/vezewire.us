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
import { ManufacturingImageSlider } from "@/components/ManufacturingImageSlider";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { capabilities } from "@/lib/data";
import { customCableGallery } from "@/lib/custom-cable-gallery";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Custom Cable Assembly Solutions",
  description:
    "Engineered for Performance. Built for Reliability. Advanced cable assembly solutions for medical, automotive, aerospace, industrial, robotics, and defense applications.",
  path: "/capabilities/custom-cable-assembly",
});

const cableHarnessSolutions = [
  "Coaxial & Triaxial Cable Assemblies",
  "Flat Ribbon Cable Assemblies",
  "Overmolded Cable Assemblies",
  "Braided Cable Assemblies",
  "Potting Assemblies",
  "Electro-Mechanical Harness Assemblies",
];

const manufacturingCapabilities = [
  "Custom wire gauge selection (14–30 AWG)",
  "Multi-conductor and coaxial configurations",
  "Custom connector sourcing and termination",
  "Overmolding and strain relief solutions",
  "EMI/RFI shielding integration",
  "Color-coded wire identification",
  "Custom length specifications",
  "Environmental sealing options",
];

const manufacturingProcess = [
  {
    step: "01",
    title: "Engineering consultation and specification review",
    text: "Initial stage for custom projects",
  },
  {
    step: "02",
    title: "Material selection and sourcing validation",
    text: "Focus on procurement and quality",
  },
  {
    step: "03",
    title: "Prototype development and functional testing",
    text: "Early stage testing",
  },
  {
    step: "04",
    title: "Production tooling and fixture development",
    text: "Preparing for manufacturing",
  },
  {
    step: "05",
    title: "Manufacturing with in-process quality control",
    text: "The main production stage",
  },
  {
    step: "06",
    title: "Final testing and compliance validation",
    text: "Ensuring the final product meets standards",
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
      "Technical specifications, wire types, connectors, quantities, and any available drawings or samples help us provide an accurate quote quickly.",
  },
  {
    question: "Do you provide engineering support?",
    answer:
      "Yes. Our engineering team provides design review, material selection, and manufacturing optimization at no additional cost.",
  },
  {
    question: "What are your quality standards?",
    answer:
      "We are certified to ISO 13485:2016 and ISO 9001:2015, with 100% continuity testing and manual dimension and visual inspection on every assembly.",
  },
  {
    question: "Can you handle both prototype and production?",
    answer:
      "Yes. We support the full product lifecycle, from first-article prototypes through pilot runs and steady production volumes.",
  },
];

const otherCapabilities = capabilities
  .filter((c) => c.slug !== "custom-cable-assembly")
  .slice(0, 3);

export default function CustomCableAssemblyPage() {
  return (
    <>
      <PageJsonLd path="/capabilities/custom-cable-assembly" />
      <CapabilityServiceHero
        slug="custom-cable-assembly"
        title="Custom Cable Assembly Solutions"
        description="Engineered for Performance. Built for Reliability."
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            Service Overview
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Advanced cable assembly solutions engineered for low, medium, and high-volume
              production requirements. We specialize in custom cable assemblies for medical
              devices, automotive electronics, aerospace systems, renewable energy, industrial
              automation, robotics, and defense applications.
            </p>
            <p>
              Our integrated manufacturing capabilities support complex interconnect solutions,
              including overmolding, soldering, crimping, shielding, harness braiding, and
              electromechanical assemblies. From prototype development to full-scale production,
              we deliver precision-built assemblies backed by rigorous quality standards and
              comprehensive testing procedures.
            </p>
          </div>
          <h3 className="font-display mt-10 mb-5 text-xl font-semibold tracking-tight md:text-2xl">
            Types of Cable Harness Solutions
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {cableHarnessSolutions.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal>
        <CapabilityVisualBand
          slug="custom-cable-assembly"
          title="Cut, strip, terminate, and verify. Every assembly built to drawing."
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

      <Reveal>
        <ManufacturingImageSlider slides={customCableGallery} />
      </Reveal>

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
