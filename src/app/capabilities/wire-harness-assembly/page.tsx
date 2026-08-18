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
import { wireHarnessGallery } from "@/lib/wire-harness-gallery";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Wire Harness Assembly Manufacturing",
  description:
    "Custom Wire Harness Manufacturers for Medical, Automotive, Renewable Energy, robotics & Industrial OEMs. Prototype through high-volume production with ISO 13485:2016 and ISO 9001:2015 quality systems.",
  path: "/capabilities/wire-harness-assembly",
});

const harnessSolutions = [
  "Custom Wire Harness Assemblies",
  "Medical Device Wire Harnesses",
  "Automotive Wire Harness Assemblies",
  "EV Battery & Charging Harnesses",
  "Industrial Control Harnesses",
  "Aerospace & Defense Harness Systems",
  "Electromechanical Harness Assemblies",
];

const manufacturingCapabilities = [
  "Multi-branch harness configurations",
  "Advanced wire routing and bundling",
  "Connector assembly and crimping",
  "Heat shrink and protective sleeving",
  "Labeling and identification systems",
  "Mounting hardware integration",
  "Weatherproof and sealed designs",
  "Custom testing fixtures",
];

const manufacturingProcess = [
  {
    step: "01",
    title: "Design review and DFM analysis",
    text: "Engineering review of drawings and build feasibility",
  },
  {
    step: "02",
    title: "Routing optimization and documentation",
    text: "Harness layout planning and work instructions",
  },
  {
    step: "03",
    title: "Component sourcing and validation",
    text: "Connector and wire material qualification",
  },
  {
    step: "04",
    title: "Assembly fixture development",
    text: "Form boards and production tooling setup",
  },
  {
    step: "05",
    title: "Production with quality checkpoints",
    text: "In-process inspection at every build stage",
  },
  {
    step: "06",
    title: "Electrical testing and validation",
    text: "100% continuity testing and final inspection",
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
  .filter((c) => c.slug !== "wire-harness-assembly")
  .slice(0, 3);

export default function WireHarnessAssemblyPage() {
  return (
    <>
      <PageJsonLd path="/capabilities/wire-harness-assembly" />
      <CapabilityServiceHero
        slug="wire-harness-assembly"
        title="Wire Harness Assembly Manufacturing"
        description="Custom Wire Harness Manufacturers for Medical, Automotive, Renewable Energy, robotics & Industrial OEMs"
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
            Service Overview
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Vezewire specializes in custom wire harness manufacturing and cable assembly
              solutions for OEMs in the medical, automotive, renewable energy, aerospace,
              defense, and industrial sectors. Our capabilities include complex wire harness
              assemblies, coaxial cable assemblies, overmolded cable solutions,
              electromechanical assemblies, and high-reliability interconnect systems.
            </p>
            <p>
              From prototype development to high-volume production, we deliver
              precision-engineered solutions backed by rigorous quality control, 100%
              continuity testing, and ISO-certified manufacturing processes.
            </p>
          </div>
          <h3 className="font-display mt-10 mb-5 text-xl font-semibold tracking-tight md:text-2xl">
            Types of Wire Harness Solutions
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {harnessSolutions.map((item) => (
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
          slug="wire-harness-assembly"
          title="Form-board routing, branch termination, and full circuit validation."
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
        <ManufacturingImageSlider
          slides={wireHarnessGallery}
          title="Harness builds from our production floor"
          description="Multi-branch and application-specific wire harness assemblies across automotive, medical, robotics, and industrial programs — autoplaying, or step through at your pace."
        />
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
