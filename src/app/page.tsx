import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CircleCheck,
  Clock,
  Cpu,
  Factory,
  Gauge,
  Globe,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { CTASection, SectionHeader } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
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
    icon: ShieldCheck,
    title: "ISO Certified Quality",
    text: "ISO 13485:2016 and ISO 9001:2015 certified manufacturing with documented quality systems.",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Testing",
    text: "100% continuity testing and manual dimension and visual inspection on every assembly.",
  },
  {
    icon: Cpu,
    title: "Expert Engineering",
    text: "Dedicated engineering team to support design optimization and manufacturing.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Production",
    text: "From prototype to high-volume manufacturing with consistent quality.",
  },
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
  [
    "ISO 13485:2016",
    "Medical devices quality management system certification",
  ],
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
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="space-y-6 lg:col-span-7">
            <div className="hero-stagger-item inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1.5 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              <span className="label-mono !text-[0.65rem] !text-foreground">
                An ISO 13485:2016 & ISO 9001:2015 Certified Company
              </span>
            </div>
            <h1 className="hero-stagger-item font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              Precision <span className="text-primary">Cable Assembly</span>{" "}
              Manufacturing for OEMs
            </h1>
            <p className="hero-stagger-item max-w-xl text-lg leading-relaxed text-muted-foreground">
              Custom wire harness and cable assembly solutions engineered for
              medical devices, EV systems, aerospace, robotics, and industrial
              OEMs — built to your drawings, tested to your spec, shipped on
              schedule.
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

      <section className="border-b border-border bg-surface/40">
        <div className="container-tight py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-widest text-muted-foreground lg:justify-between">
            {[
              "ISO 13485:2016",
              "ISO 9001:2015",
              "100% Continuity Testing",
              "Manual Dimension & Visual Inspection",
            ].map((item) => (
              <span key={item} className="whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Manufacturing Capabilities"
            title="Engineering-Grade Cable Assembly Services"
            description="Comprehensive manufacturing solutions from prototype to production, backed by rigorous quality control and technical expertise."
            centered
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <Reveal key={cap.slug} delay={index * 70}>
              <Link
                href={`/capabilities/${cap.slug}`}
                className="surface-card group flex h-full flex-col p-7"
              >
              <h3 className="font-display mb-3 text-xl font-semibold transition group-hover:text-primary">
                {cap.name}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {cap.short}
              </p>
              <ul className="mb-5 space-y-2">
                {cap.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                Learn More
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <SectionHeader
              eyebrow="Industry Expertise"
              title="Trusted by Leading Industries"
              description="Specialized cable assembly solutions engineered for the unique requirements of each industry sector."
              centered
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, index) => (
              <Reveal key={ind.slug} delay={index * 70}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="surface-card group flex min-h-[180px] flex-col justify-between p-7"
                >
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold transition group-hover:text-primary">
                    {ind.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {ind.short}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                  View Solutions
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <SectionHeader
            title="Why Choose VezeWire"
            description="Engineering excellence, quality assurance, and manufacturing precision that procurement managers trust."
            centered
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 60}>
              <div className="space-y-3 text-center">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-background">
        <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
        <div className="container-tight relative py-24">
          <Reveal>
            <SectionHeader
              title="Engineering & Manufacturing Workflow"
              description="Streamlined process from consultation to delivery, ensuring precision at every stage."
              centered
            />
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map(([title, text], index) => (
              <Reveal key={title} delay={index * 60}>
                <div className="relative">
                <p className="font-display text-7xl font-bold leading-none text-primary/15">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-6">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Technical Certifications & Compliance
          </h2>
          <p className="text-lg text-muted-foreground">
            Our manufacturing facility maintains the highest industry standards
            with comprehensive quality management systems and validation
            protocols.
          </p>
          <div className="space-y-3">
            {certifications.map(([title, text]) => (
              <div key={title} className="surface-card p-5">
                <h3 className="font-display mb-1 text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="surface-card self-start p-7 lg:p-9">
          <h3 className="font-display mb-5 text-2xl font-bold">
            Quality Testing Procedures
          </h3>
          <ul className="space-y-3">
            {testingProcedures.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight grid items-center gap-10 py-24 lg:grid-cols-12">
          <Reveal className="relative w-full lg:col-span-6">
            <div className="relative w-full overflow-hidden rounded-lg border border-border-strong">
            <Image
              src="/assets/facility-D7ii-qw2.jpg"
              alt="Inside the VezeWire manufacturing facility"
              width={1400}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
            </div>
          </Reveal>
          <Reveal className="space-y-5 lg:col-span-6" delay={80}>
            <p className="label-mono">Inside our facility</p>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              See where your harnesses are built.
            </h2>
            <p className="text-lg text-muted-foreground">
              Form-board assembly stations, automated crimp cells, dedicated test
              benches, and a quality lab — the production floor that ships your
              program.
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
              <p className="label-mono mb-3 !text-[0.6rem]">{study.industry}</p>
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
