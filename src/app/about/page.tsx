import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  Cpu,
  Globe,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import { site } from "@/lib/site";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "About VezeWire USA",
  description:
    "Engineering excellence in cable assembly manufacturing. US-focused representation with ISO 13485:2016 and ISO 9001:2015 certified production in Bangalore, India.",
  path: "/about",
});

const stats = [
  { value: "10,000+", label: "Units Produced Monthly" },
  { value: "99.8%", label: "Quality Pass Rate" },
  { value: "25+", label: "Countries Served" },
  { value: "2–4", label: "Weeks Lead Time" },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    text: "ISO 13485:2016 and ISO 9001:2015 certified, with 100% continuity testing and manual dimension and visual inspection on every assembly.",
  },
  {
    icon: Cpu,
    title: "Engineering Support",
    text: "Dedicated engineering team for design review, DFM feedback, and manufacturing-process optimization on every program.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Capacity",
    text: "Production from prototype quantities through high-volume runs of 10,000+ units, with the same quality system at every scale.",
  },
  {
    icon: Globe,
    title: "US Representation",
    text: "California-based sales and engineering support, giving American OEMs a local point of contact backed by offshore production capacity.",
  },
];

const certifications = [
  {
    title: "ISO 13485:2016",
    description:
      "Medical devices quality management system certification covering design, manufacturing, testing, and shipping processes.",
    src: "/assets/certifications/iso-13485.svg",
    alt: "ISO 13485:2016 Certified Company",
  },
  {
    title: "ISO 9001:2015",
    description:
      "Quality management system certification for manufacturing processes and continuous improvement.",
    src: "/assets/certifications/iso-9001.svg",
    alt: "ISO 9001:2015 Certified Company",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageJsonLd path="/about" />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-20 text-center lg:py-28">
          <p className="hero-stagger-item label-mono mb-4">About</p>
          <h1 className="hero-stagger-item font-display mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Engineering Excellence in Cable Assembly Manufacturing
          </h1>
          <p className="hero-stagger-item mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            VezeWire delivers precision cable assembly and wire harness manufacturing
            solutions to OEMs across automotive, aerospace, medical devices, industrial
            equipment, agricultural equipment, and power panel sectors.
          </p>
        </div>
      </section>

      <section className="container-tight grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="space-y-5">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              US-Focused Manufacturing from Bangalore
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              VezeWire combines the cost advantages of offshore manufacturing with the
              engineering expertise and quality systems that demanding OEM programs
              require.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our state-of-the-art facility in Bangalore, India, is complemented by US
              representation in Folsom, California, giving American customers a local
              point of contact backed by scalable production capacity.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Certified to ISO 13485:2016 and ISO 9001:2015, with 100% continuity testing
              and manual dimension and visual inspection on every assembly.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <div className="surface-card p-6 text-center">
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Why OEMs Choose VezeWire
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We deliver the quality and reliability of disciplined manufacturing with
                the cost efficiency of offshore production.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 70}>
                <div className="surface-card h-full p-7">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display mb-3 text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                Certifications & Standards
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We maintain the highest quality standards and industry certifications to
                serve demanding OEM applications.
              </p>
            </div>
          </Reveal>
          <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 80}>
                <div className="surface-card flex h-full flex-col p-7">
                  <div className="mb-6 flex aspect-[16/10] w-full items-center justify-center rounded-md bg-white p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h3 className="font-display mb-3 text-xl font-semibold">{cert.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-10 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Our Locations
          </h2>
        </Reveal>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal delay={60}>
            <div className="surface-card h-full p-7">
              <h3 className="font-display mb-2 text-xl font-semibold">
                {site.address.label}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                US sales, engineering support, and customer service
              </p>
              <address className="space-y-1 text-sm not-italic text-muted-foreground">
                <p>{site.address.street}</p>
                <p>
                  {site.address.city}, {site.address.region} {site.address.postal}
                </p>
                <p>
                  <a href={site.phoneHref} className="hover:text-primary transition">
                    {site.phone}
                  </a>
                </p>
              </address>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="surface-card h-full p-7">
              <h3 className="font-display mb-2 text-xl font-semibold">
                {site.manufacturingFacility.label}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                {site.manufacturingFacility.description}
              </p>
              <address className="space-y-1 text-sm not-italic text-muted-foreground">
                <a
                  href={site.manufacturingFacility.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block space-y-1 transition hover:text-primary"
                >
                  <p>{site.manufacturingFacility.street}</p>
                  <p>
                    {site.manufacturingFacility.city},{" "}
                    {site.manufacturingFacility.region}{" "}
                    {site.manufacturingFacility.postal}
                  </p>
                  <p>{site.manufacturingFacility.country}</p>
                </a>
                {site.manufacturingFacility.phones.map((phone) => (
                  <p key={phone.href}>
                    <a href={phone.href} className="hover:text-primary transition">
                      {phone.number}
                    </a>
                  </p>
                ))}
              </address>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <CTASection
          title="Partner with VezeWire"
          description="Discover how our engineering expertise and manufacturing capabilities can support your product development and production requirements."
          primaryLabel="Request a Quote"
          secondaryHref="/contact"
          secondaryLabel="Contact Us"
        />
      </Reveal>
    </>
  );
}
