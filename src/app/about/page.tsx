import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About VezeWire USA",
  description:
    "VezeWire USA is the United States operation of VezeWire Technologies — wire harness and cable assembly manufacturing for global OEMs since 2013.",
};

const stats = [
  { value: "12+", label: "Years in operation" },
  { value: "6", label: "Industries served" },
  { value: "500+", label: "Active part numbers" },
  { value: "100%", label: "Electrical test coverage" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Trusted partner in electrical connectivity."
        description="VezeWire USA is the United States operation of VezeWire Technologies — a wire harness and cable assembly manufacturer serving global OEMs since 2013. We bring the same ISO 13485:2016 certified quality system, mil-spec expertise, and engineering rigor to American programs, with a U.S.-based sales and engineering team you can reach in your time zone."
      />

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-3">
        {[
          {
            title: "Our Vision",
            text: "To be the preferred wire harness partner for U.S. innovators — leading with cutting-edge process, uncompromising quality, and the engineering depth that defense, aerospace, and medical programs demand.",
          },
          {
            title: "Our Mission",
            text: "Design, manufacture, and reliably deliver superior-quality wire harnesses tailored to each customer's program. Cultivate enduring partnerships built on trust, integrity, and shared success.",
          },
          {
            title: "Our Values",
            text: "Customer-centric engineering. Transparent communication. Continuous improvement on every line item. And a deep respect for the mission your harness is going into.",
          },
        ].map((item) => (
          <div key={item.title} className="surface-card p-7">
            <h2 className="font-display mb-4 text-2xl font-bold">{item.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <p className="label-mono mb-4">By the numbers</p>
          <h2 className="font-display mb-12 max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            A track record built one harness at a time.
          </h2>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="surface-card p-7 text-center">
                <dt className="font-display text-4xl font-bold text-primary">{value}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-tight py-24 text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight">
          Ready to build something together?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell us about your program. We&apos;ll respond within one business day.
        </p>
        <Link href="/contact" className="btn-primary mt-8">
          Get in touch
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
