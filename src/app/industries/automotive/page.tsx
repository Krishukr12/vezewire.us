import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CircleCheck,
  Hexagon,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { industries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Automotive Cable Assembly Solutions | VezeWire USA",
  description:
    "High-reliability wire harnesses for automotive and EV applications. Custom cable assemblies for OEMs, Tier 1 suppliers, and electric vehicle manufacturers.",
};

const overview =
  "Custom cable assemblies and wire harnesses engineered for automotive OEMs, Tier 1 suppliers, and electric vehicle manufacturers. Meeting the demanding requirements of modern vehicle electrical systems.";

const technicalRequirements = [
  { label: "Temperature Range", value: "-40°C to +125°C" },
  { label: "Voltage Range", value: "12V to 800V DC" },
  { label: "Vibration Resistance", value: "Per ISO 16750-3" },
  { label: "Quality Standard", value: "IATF 16949 aligned" },
];

const relatedServices = [
  { label: "Custom Cable Assembly", href: "/capabilities/custom-cable-assembly" },
  { label: "Wire Harness Assembly", href: "/capabilities/wire-harness-assembly" },
  { label: "Prototype Cable Assembly", href: "/capabilities/prototype-manufacturing" },
];

const challenges = [
  "Complex multi-branch harness routing for modern vehicles",
  "Environmental resistance to temperature, vibration, and fluids",
  "High-current power distribution for EV battery systems",
  "EMI/RFI shielding for sensitive electronic systems",
  "Compliance with automotive quality standards (IATF 16949)",
  "Cost optimization for high-volume production",
];

const solutions = [
  "Custom automotive-grade wire harness design",
  "High-temperature wire and connector selection",
  "Weatherproof sealing and environmental protection",
  "High-current power cable assemblies for EV systems",
  "CAN bus and LIN bus communication harnesses",
  "Overmolding and strain relief solutions",
  "Testing per automotive industry standards",
  "Volume manufacturing with quality traceability",
];

const applications = [
  "Engine compartment wiring harnesses",
  "Dashboard and instrument panel assemblies",
  "Battery management system (BMS) cables",
  "EV charging system interconnects",
  "Sensor and actuator wiring",
  "Infotainment system connections",
  "ADAS (Advanced Driver Assistance Systems) harnesses",
  "Powertrain control wiring",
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

const otherIndustries = industries.filter((i) => i.slug !== "automotive").slice(0, 3);

export default function AutomotiveIndustryPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-20 lg:py-28">
          <p className="hero-stagger-item label-mono mb-4">Industry Solutions</p>
          <h1 className="hero-stagger-item font-display max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Automotive Cable Assembly Solutions
          </h1>
          <p className="hero-stagger-item mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            High-reliability wire harnesses for automotive and EV applications
          </p>
          <div className="hero-stagger-item mt-8">
            <Link href="/rfq" className="btn-primary">
              Request Industry-Specific Quote
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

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
                  <Hexagon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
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

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              Typical Applications
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((item, index) => (
              <Reveal key={item} delay={index * 50}>
                <div className="surface-card flex h-full gap-3 p-6">
                  <Zap className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
        <div className="grid gap-4 md:grid-cols-3">
          {otherIndustries.map((other, index) => (
            <Reveal key={other.slug} delay={index * 70}>
              <Link
                href={`/industries/${other.slug}`}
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
