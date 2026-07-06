import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  BulletList,
  CTASection,
  NumberedList,
  PageHero,
  SectionHeader,
  SpecGrid,
} from "@/components/ui";
import {
  capabilities,
  capabilitySlugs,
  getCapability,
} from "@/lib/data";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return capabilitySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) return {};
  return { title: cap.title, description: cap.description };
}

export default async function CapabilityDetailPage({ params }: Props) {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) notFound();

  const others = capabilities.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={
          <Link href="/capabilities" className="label-mono hover:text-primary transition">
            ← All capabilities
          </Link>
        }
        title={cap.name}
        description={cap.hero}
      >
        <Link href="/rfq" className="btn-primary">
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/contact" className="btn-ghost">
          Talk to engineering
        </Link>
      </PageHero>

      <section className="border-b border-border bg-surface/40">
        <div className="container-tight py-10">
          <p className="label-mono mb-4">Build spec</p>
          <SpecGrid specs={cap.specs} />
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Overview" title="What we build." />
          <p className="text-muted-foreground leading-relaxed">{cap.overview}</p>
        </div>
        <div>
          <SectionHeader eyebrow="Applications" title="Where it ships." />
          <BulletList items={cap.applications} />
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight grid gap-10 py-24 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Manufacturing process" title="How we build it." />
            <NumberedList items={cap.process} />
          </div>
          <div>
            <SectionHeader eyebrow="Testing & validation" title="How we verify it." />
            <BulletList items={cap.testing} />
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to scope your ${cap.name.toLowerCase()} program?`}
        description="Send drawings or a description. Our engineering team responds within 24–48 hours."
        secondaryHref={site.phoneHref}
        secondaryLabel={`Call ${site.phone}`}
      />

      <section className="container-tight py-24">
        <h2 className="font-display mb-8 text-2xl font-bold">Other capabilities</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              href={`/capabilities/${other.slug}`}
              className="surface-card group p-6"
            >
              <h3 className="font-display mb-2 font-semibold group-hover:text-primary transition">
                {other.name}
              </h3>
              <p className="text-sm text-muted-foreground">{other.short}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
