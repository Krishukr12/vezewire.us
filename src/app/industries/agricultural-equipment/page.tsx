import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CircleCheck,
  Shield,
  ShieldCheck,
} from "lucide-react";
import {
  IndustryExplainer,
  IndustryRelatedGrid,
  IndustryServiceHero,
  IndustryApplicationsSection,
  IndustryVisualBand,
} from "@/components/IndustryMedia";
import { ManufacturingImageSlider } from "@/components/ManufacturingImageSlider";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { agriculturalGallery } from "@/lib/agricultural-gallery";
import { industries } from "@/lib/data";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Agricultural Equipment Cable Assembly Manufacturing",
  description:
    "Durable cable assemblies and wire harness solutions for agricultural machinery, precision farming systems, and off-highway equipment.",
  path: "/industries/agricultural-equipment",
});

const overviewParagraphs = [
  "Modern agricultural equipment operates in some of the world's harshest environments, requiring cable assemblies that can withstand extreme temperatures, vibration, moisture, dust, chemicals, and continuous field operation. Reliable connectivity is critical for ensuring the performance of tractors, harvesters, sprayers, irrigation systems, and precision agriculture technologies.",
  "We manufacture custom agricultural cable assemblies, wire harnesses, sensor cables, power distribution systems, and control wiring solutions for agricultural equipment OEMs and automation providers. Our solutions are engineered to deliver long-term durability, dependable signal transmission, and reliable power connectivity in demanding farming and outdoor operating conditions.",
];

const technicalRequirements = [
  { label: "Environment", value: "UV, dust, mud, moisture" },
  { label: "Sealing", value: "IP67 / IP69K available" },
  { label: "Temp Range", value: "-40°C to +105°C" },
  { label: "Resistance", value: "Chemical & fertilizer" },
];

const relatedServices = [
  { label: "Custom Cable Assembly", href: "/capabilities/custom-cable-assembly" },
  { label: "Wire Harness Assembly", href: "/capabilities/wire-harness-assembly" },
  { label: "Prototype Cable Assembly", href: "/capabilities/prototype-manufacturing" },
];

const challenges = [
  "Extreme weather exposure",
  "Dust, mud, and moisture ingress",
  "Continuous vibration and shock",
  "Long-distance power transmission",
  "Chemical and fertilizer resistance",
  "Reliable sensor connectivity",
];

const solutions = [
  "UV & weather-resistant cables",
  "Rugged outdoor cable assemblies",
  "Vibration-resistant wire harnesses",
  "High-reliability sealed connectors",
  "Custom agricultural cable solutions",
  "Power and signal integration",
  "Moisture-protected cable systems",
  "Flexible equipment interconnects",
];

const applications = [
  "Tractor wiring harness assemblies",
  "Precision farming equipment systems",
  "Irrigation control cable networks",
  "Harvesting machine interconnect systems",
  "Autonomous farming vehicle wiring",
  "Agricultural sensor connectivity solutions",
  "Smart greenhouse control systems",
  "Livestock monitoring cable assemblies",
];

const qualityStandards = [
  {
    icon: Award,
    title: "Certified Quality",
    text: "ISO 13485:2016 and ISO 9001:2015 quality management systems",
  },
  {
    icon: ShieldCheck,
    title: "100% Testing",
    text: "100% continuity testing and manual dimension and visual inspection",
  },
  {
    icon: CircleCheck,
    title: "Full Traceability",
    text: "Material certification and documentation",
  },
];

const otherIndustries = industries
  .filter((i) => i.slug !== "agricultural-equipment")
  .slice(0, 3);

export default function AgriculturalEquipmentIndustryPage() {
  return (
    <>
      <PageJsonLd path="/industries/agricultural-equipment" />
      <IndustryServiceHero
        slug="agricultural-equipment"
        title="Agricultural Equipment Cable Assembly Manufacturing"
        description="Durable Cable Assemblies and Wire Harness Solutions for Agricultural Machinery, Precision Farming Systems, and Off-Highway Equipment"
      />

      <section className="container-tight grid gap-12 py-24 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <Reveal>
            <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
              Industry Overview
            </h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              {overviewParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="surface-card p-7">
              <h3 className="font-display mb-5 text-lg font-semibold">Technical Requirements</h3>
              <dl className="grid gap-4 sm:grid-cols-2">
                {technicalRequirements.map((spec) => (
                  <div key={spec.label}>
                    <dt className="label-mono mb-1 text-[0.65rem]!">{spec.label}</dt>
                    <dd className="font-display font-semibold">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <Reveal delay={100}>
            <div className="surface-card border-primary/20 bg-surface-elevated p-7">
              <h3 className="font-display mb-3 text-lg font-semibold">Get Expert Consultation</h3>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                Discuss your industry-specific requirements with our engineering team.
              </p>
              <Link href="/rfq" className="btn-primary w-full justify-center">
                Request Quote
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="surface-card p-7">
              <h3 className="font-display mb-4 text-lg font-semibold">Related Services</h3>
              <ul className="space-y-3">
                {relatedServices.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
                    >
                      {service.label}
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </aside>
      </section>

      <Reveal>
        <IndustryExplainer slug="agricultural-equipment" />
      </Reveal>

      <Reveal>
        <IndustryVisualBand
          slug="agricultural-equipment"
          title="Rugged outdoor harnesses engineered for continuous field duty."
        />
      </Reveal>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              Industry Challenges We Address
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((item, index) => (
              <Reveal key={item} delay={index * 60}>
                <div className="surface-card flex h-full gap-4 p-6">
                  <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <ManufacturingImageSlider
          slides={agriculturalGallery}
          eyebrow="Application gallery"
          title="Agricultural harnesses from our production floor"
          description="M12 controller harness builds for tractors, implements, and precision farming systems — autoplaying, or step through at your pace."
        />
      </Reveal>

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Our Solutions
          </h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, index) => (
            <Reveal key={item} delay={index * 50}>
              <div className="surface-card flex h-full gap-3 p-6">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <p className="text-sm leading-relaxed">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <IndustryApplicationsSection
        slug="agricultural-equipment"
        applications={applications}
      />

      <section className="container-tight py-24">
        <Reveal>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Quality Standards for Your Industry
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We understand the critical nature of your applications and maintain rigorous quality
              control processes aligned with industry-specific standards and regulatory
              requirements.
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
      </section>

      <Reveal>
        <CTASection
          title="Ready to Discuss Your Industry Requirements?"
          description="Our engineering team has extensive experience with industry-specific cable assembly challenges. Request a consultation to explore optimal solutions for your application."
          secondaryHref="/contact"
          secondaryLabel="Contact Engineering Team"
        />
      </Reveal>

      <section className="container-tight border-t border-border py-24">
        <Reveal>
          <h2 className="font-display mb-8 text-2xl font-bold">Other industries</h2>
        </Reveal>
        <Reveal delay={60}>
          <IndustryRelatedGrid items={otherIndustries} />
        </Reveal>
      </section>
    </>
  );
}
