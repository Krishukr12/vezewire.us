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
import { industries } from "@/lib/data";
import { powerPanelGallery } from "@/lib/power-panel-gallery";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Power Panel Cable Assembly Solutions",
  description:
    "Reliable cable assemblies for power distribution, control panels, switchgear, and industrial electrical systems.",
  path: "/industries/power-panel",
});

const overview =
  "Power panel cable assemblies are critical for ensuring safe, efficient, and reliable power distribution across industrial facilities, commercial buildings, utility infrastructure, and automation systems. Our custom cable assemblies are engineered for control panels, switchboards, MCC panels, PCC panels, and electrical distribution equipment, delivering dependable performance in demanding environments.";

const technicalRequirements = [
  { label: "Wire", value: "MTW, TFFN, THHN" },
  { label: "Current", value: "High-current configs" },
  { label: "Termination", value: "Ferrules, ring/spade lugs" },
  { label: "Voltage", value: "Up to 1000V AC" },
];

const relatedServices = [
  { label: "Custom Cable Assembly", href: "/capabilities/custom-cable-assembly" },
  { label: "Wire Harness Assembly", href: "/capabilities/wire-harness-assembly" },
  { label: "Box Build Assembly", href: "/capabilities/box-build-assembly" },
];

const challenges = [
  "High-current power distribution",
  "Panel space optimization challenges",
  "Heat buildup in enclosures",
  "Reliable electrical connections",
  "Complex cable routing requirements",
  "Maintenance and service accessibility",
];

const solutions = [
  "Custom power panel assemblies",
  "High-current cable configurations",
  "Compact wiring architectures",
  "Pre-terminated cable assemblies",
  "Control and signal integration",
  "Robust insulation protection",
  "Organized cable management",
  "Application-specific harness solutions",
];

const applications = [
  "Control panel wiring assemblies",
  "Switchboard interconnect systems",
  "MCC panel cable assemblies",
  "PCC panel power distribution",
  "Industrial facility power distribution",
  "Commercial building electrical systems",
  "Utility infrastructure cabling",
  "Automation system panel harnesses",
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

const otherIndustries = industries.filter((i) => i.slug !== "power-panel").slice(0, 3);

export default function PowerPanelIndustryPage() {
  return (
    <>
      <PageJsonLd path="/industries/power-panel" />
      <IndustryServiceHero
        slug="power-panel"
        title="Power Panel Cable Assembly Solutions"
        description="Reliable cable assemblies for power distribution, control panels, switchgear, and industrial electrical systems."
      />

      <section className="container-tight grid gap-12 py-24 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <Reveal>
            <h2 className="font-display mb-5 text-3xl font-bold tracking-tight md:text-4xl">
              Industry Overview
            </h2>
            <p className="leading-relaxed text-muted-foreground">{overview}</p>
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
        <IndustryExplainer slug="power-panel" />
      </Reveal>

      <Reveal>
        <IndustryVisualBand
          slug="power-panel"
          title="Pre-terminated panel assemblies built for clean routing and service access."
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
          slides={powerPanelGallery}
          eyebrow="Application gallery"
          title="Power panel assemblies from our production floor"
          description="Box builds and high-voltage charging panel assemblies for distribution and control systems — autoplaying, or step through at your pace."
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
        slug="power-panel"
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
