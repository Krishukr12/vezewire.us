import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CircleCheck,
  Clock,
  Factory,
  Gauge,
  Globe,
} from "lucide-react";
import { CTASection, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { WirePaths, CableRibbon } from "@/components/WirePaths";
import {
  CompanyFootprint,
  WhyChooseArt,
  WorkflowWire,
} from "@/components/ServiceVisuals";
import { CapabilitiesShowcase } from "@/components/CapabilitiesShowcase";
import { IndustriesShowcase } from "@/components/IndustriesShowcase";
import { WorkflowShowcase } from "@/components/WorkflowShowcase";
import { capabilities, industries } from "@/lib/data";
import { caseStudies, faqs, site } from "@/lib/site";

const stats = [
  { icon: Factory, value: "10,000+", label: "Units/Month" },
  { icon: Gauge, value: "99.8%", label: "Pass Rate" },
  { icon: Clock, value: "2–4", label: "Weeks Lead Time" },
  { icon: Globe, value: "25+", label: "Countries Served" },
];

const whyChoose = [
  {
    art: "quality" as const,
    title: "ISO Certified Quality",
    text: "ISO 13485:2016 and ISO 9001:2015 certified manufacturing with documented quality systems.",
  },
  {
    art: "testing" as const,
    title: "Rigorous Testing",
    text: "100% continuity testing and manual dimension and visual inspection on every assembly.",
  },
  {
    art: "engineering" as const,
    title: "Expert Engineering",
    text: "Dedicated engineering team to support design optimization and manufacturing.",
  },
  {
    art: "scale" as const,
    title: "Scalable Production",
    text: "From prototype to high-volume manufacturing with consistent quality.",
  },
];

const companyHighlights = [
  { value: "Bengaluru", label: "ISO-certified plant" },
  { value: "Folsom, CA", label: "US sales & engineering" },
  { value: "25+", label: "Countries served" },
  { value: "99.8%", label: "Quality pass rate" },
];

const workflow = [
  ["Consultation", "Discuss specifications and requirements"],
  ["Design Review", "Engineering validation and optimization"],
  ["Prototyping", "Rapid prototype development and testing"],
  ["Production", "Scalable manufacturing with quality control"],
  ["Testing", "Comprehensive validation and certification"],
  ["Delivery", "On-time shipping to your facility"],
] as const;

const certifications = [
  ["ISO 13485:2016", "Medical devices quality management system certification"],
  [
    "ISO 9001:2015",
    "Quality management system certification for manufacturing processes",
  ],
] as const;

const testingProcedures = [
  "100% continuity testing on all assemblies",
  "Manual dimension and visual inspection",
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="absolute inset-0 grid-bg grid-bg-fade opacity-60"
          aria-hidden
        />
        <WirePaths variant="hero" />
        <div className="container-tight relative grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="space-y-6 lg:col-span-7">
            <div className="hero-stagger-item inline-flex max-w-full items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1.5 backdrop-blur">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-primary" />
              <span className="label-mono min-w-0 !text-[0.65rem] !leading-snug !text-foreground">
                An ISO 13485:2016 & ISO 9001:2015 Certified Company
              </span>
            </div>
            <h1 className="hero-stagger-item font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              Precision <span className="text-primary">Cable Assembly</span>{" "}
              Manufacturing for OEMs
            </h1>
            <p className="hero-stagger-item max-w-xl text-lg leading-relaxed text-muted-foreground">
              A specialized manufacturing partner delivering high-performance
              wire harnesses and cable assemblies for medical devices,
              automotive electronics, solar energy systems, aerospace platforms,
              defense equipment, and industrial automation applications.
            </p>
            <div className="hero-stagger-item flex flex-wrap items-center gap-3 pt-2">
              <Link href="/rfq" className="btn-primary">
                Request a Quote
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link href="/capabilities" className="btn-ghost">
                View Capabilities
              </Link>
            </div>
            <dl className="hero-stagger-item grid grid-cols-2 gap-4 border-t border-border pt-8 sm:grid-cols-4">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label}>
                  <Icon className="mb-2 h-5 w-5 text-primary" />
                  <dt className="font-display text-2xl font-bold">{value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-image-enter relative w-full lg:col-span-5">
            <div
              className="pointer-events-none absolute -inset-6 -z-10 opacity-70"
              aria-hidden
            >
              <CableRibbon className="h-full w-full scale-110 opacity-60" />
            </div>
            <div className="relative w-full overflow-hidden rounded-lg border border-border-strong shadow-2xl">
              <Image
                src="/assets/hero-harness-Ced01Pw6.jpg"
                alt="Precision custom wire harness with gold-pin connectors manufactured by VezeWire USA"
                width={1600}
                height={2000}
                className="aspect-[4/5] w-full object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 space-y-2 p-6">
                <p className="label-mono">Build · Custom OEM</p>
                <p className="font-display text-xl font-semibold">
                  Custom OEM cable assembly
                </p>
                <p className="text-sm text-muted-foreground">
                  Engineered, built, and tested under one roof
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border bg-surface/40">
        <div
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 opacity-40"
          aria-hidden
        >
          <WorkflowWire className="h-full w-full" />
        </div>
        <div className="container-tight relative py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground sm:text-xs lg:justify-between">
            {[
              "ISO 13485:2016",
              "ISO 9001:2015",
              "100% Continuity Testing",
              "Manual Dimension & Visual Inspection",
            ].map((item) => (
              <span
                key={item}
                className="max-w-full text-center sm:whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight overflow-x-clip py-16 md:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Manufacturing Capabilities"
            title="Engineering-Grade Cable Assembly Services"
            description="Watch how each capability moves from drawing to tested assembly. Pick a service or let the story cycle through."
            centered
          />
        </Reveal>
        <Reveal delay={80}>
          <CapabilitiesShowcase capabilities={capabilities} />
        </Reveal>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface/40">
        <WirePaths variant="section" className="opacity-50" />
        <div className="container-tight relative py-24">
          <Reveal>
            <SectionHeader
              eyebrow="Industry Expertise"
              title="Trusted by Leading Industries"
              description="Pick a sector to see the assemblies we build for it, and where they typically go."
              centered
            />
          </Reveal>
          <Reveal delay={80}>
            <IndustriesShowcase industries={industries} />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface/40">
        <WirePaths variant="section" className="opacity-40" />
        <div className="container-tight relative py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="relative lg:col-span-5">
              <p className="label-mono mb-4">Global operations</p>
              <CompanyFootprint className="w-full" />
              <dl className="mt-5 grid grid-cols-2 gap-3">
                {companyHighlights.map(({ value, label }) => (
                  <div
                    key={label}
                    className="border-l-2 border-primary/40 pl-3"
                  >
                    <dt className="font-display text-sm font-semibold">
                      {value}
                    </dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">
                      {label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeader
                  eyebrow="Why VezeWire"
                  title="A manufacturing partner built for OEM programs"
                  description="US representation, ISO-certified production in Bengaluru, and engineering support that procurement managers trust from prototype through volume."
                />
              </Reveal>
              <div className="grid gap-8 sm:grid-cols-2">
                {whyChoose.map(({ art, title, text }, index) => (
                  <Reveal key={title} delay={index * 60}>
                    <div className="space-y-3">
                      <WhyChooseArt kind={art} />
                      <h3 className="font-display text-lg font-semibold">
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border">
        <WirePaths variant="section" className="opacity-35" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(62%_0.235_25_/_0.12),transparent_58%)]"
          aria-hidden
        />
        <div className="container-tight relative py-24 md:py-28">
          <Reveal>
            <SectionHeader
              eyebrow="End-to-End Process"
              title="Engineering & Manufacturing Workflow"
              description="Six stages from first spec review to tested assemblies on your dock."
              centered
            />
          </Reveal>
          <Reveal delay={80}>
            <WorkflowShowcase steps={workflow} />
          </Reveal>
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-6">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Technical Certifications & Compliance
            </h2>
            <p className="text-lg text-muted-foreground">
              Our manufacturing facility operates under internationally
              recognized quality management standards, ensuring precision,
              reliability, and regulatory compliance across every product.
              Certified to ISO 13485:2016 for medical device quality management
              and ISO 9001:2015 for manufacturing excellence, we maintain
              rigorous quality control processes, comprehensive documentation,
              and validated inspection protocols to meet the demanding
              requirements of the medical, healthcare, and industrial sectors.
            </p>
            <div className="space-y-3">
              {certifications.map(([title, text]) => (
                <div
                  key={title}
                  className="surface-card relative overflow-hidden p-5"
                >
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-30"
                    aria-hidden
                  >
                    <CableRibbon />
                  </div>
                  <h3 className="font-display relative mb-1 text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="relative text-sm text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="flex flex-col gap-6">
            <div className="surface-card relative self-start overflow-hidden p-7 lg:p-9">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                aria-hidden
              >
                <CableRibbon className="h-full w-full" tone="muted" />
              </div>
              <h3 className="font-display relative mb-5 text-2xl font-bold">
                Quality Testing Procedures
              </h3>
              <ul className="relative space-y-3">
                {testingProcedures.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  src: "/assets/certifications/iso-13485.svg",
                  alt: "ISO 13485:2016 Certified Company",
                  label: "ISO 13485:2016",
                },
                {
                  src: "/assets/certifications/iso-9001.svg",
                  alt: "ISO 9001:2015 Certified Company",
                  label: "ISO 9001:2015",
                },
              ].map((cert) => (
                <div
                  key={cert.label}
                  className="surface-card flex flex-col items-center justify-center gap-3 overflow-hidden p-4"
                >
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center rounded-md bg-white p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="label-mono text-center !text-[0.65rem]">
                    {cert.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight grid items-center gap-10 py-24 lg:grid-cols-12">
          <Reveal className="relative w-full lg:col-span-6">
            <div className="relative w-full overflow-hidden rounded-lg border border-border-strong">
              <video
                src="/assets/facility-masks.mp4"
                className="aspect-[4/3] w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Inside the VezeWire manufacturing facility"
              />
            </div>
          </Reveal>
          <Reveal className="space-y-5 lg:col-span-6" delay={80}>
            <p className="label-mono">Inside our facility</p>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              See where your harnesses are built.
            </h2>
            <p className="text-lg text-muted-foreground">
              Form-board assembly stations, automated crimp cells, dedicated
              test benches, and a quality lab. The production floor that ships
              your program.
            </p>
            <Link href="/facility" className="btn-ghost mt-2">
              Tour the facility
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 max-w-2xl space-y-3">
              <p className="label-mono">Customer success</p>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Programs we&apos;ve shipped.
              </h2>
            </div>
            <Link href="/resources/case-studies" className="btn-ghost shrink-0">
              All case studies
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 80}>
              <Link
                href="/resources/case-studies"
                className="surface-card group flex h-full flex-col p-7"
              >
                <p className="label-mono mb-3 !text-[0.6rem]">
                  {study.industry}
                </p>
                <h3 className="font-display mb-3 text-lg font-semibold transition group-hover:text-primary">
                  {study.title}
                </h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <SectionHeader
              title="Frequently Asked Questions"
              description="Quick answers to common questions about our cable assembly manufacturing services."
              centered
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="mx-auto max-w-3xl divide-y divide-border">
              {faqs.slice(0, 5).map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold">
                    <span className="min-w-0 flex-1">{faq.question}</span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary transition group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/resources/faqs" className="btn-ghost">
                All FAQs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Ready to Start Your Project?"
        description="Get a detailed quote for your custom cable assembly requirements. Our engineering team will review your specifications and provide a comprehensive proposal within 24–48 hours."
      />
      <div className="border-t border-border bg-surface/40 py-6 text-center text-sm text-muted-foreground">
        Or call{" "}
        <a href={site.phoneHref} className="text-primary hover:underline">
          {site.phone}
        </a>
      </div>
    </>
  );
}
