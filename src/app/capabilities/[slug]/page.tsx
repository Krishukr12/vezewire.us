import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CapabilityRelatedGrid,
  CapabilityServiceHero,
  CapabilityVisualBand,
} from "@/components/CapabilityMedia";
import { Reveal } from "@/components/Reveal";
import {
  BulletList,
  CTASection,
  NumberedList,
  SectionHeader,
} from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import {
  capabilities,
  capabilitySlugs,
  getCapability,
} from "@/lib/data";
import { site } from "@/lib/site";
import { PageJsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return capabilitySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) return {};
  return pageMetadata({
    title: cap.title,
    description: cap.description,
    path: `/capabilities/${slug}`,
  });
}

export default async function CapabilityDetailPage({ params }: Props) {
  const { slug } = await params;
  const cap = getCapability(slug);
  if (!cap) notFound();

  const others = capabilities.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      <PageJsonLd path={`/capabilities/${slug}`} />
      <CapabilityServiceHero
        slug={cap.slug}
        eyebrow="Capabilities"
        title={cap.name}
        description={cap.hero}
        ctaLabel="Request a Quote"
      />

      <section className="border-b border-border bg-surface/40">
        <div className="container-tight py-10">
          <Reveal>
            <p className="label-mono mb-4">Build spec</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cap.specs.map((spec, index) => (
              <Reveal key={spec.label} delay={index * 60}>
                <div className="surface-card p-5">
                  <p className="label-mono mb-2 !text-[0.6rem]">{spec.label}</p>
                  <p className="font-display text-lg font-semibold">{spec.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <Reveal>
          <div>
            <SectionHeader eyebrow="Overview" title="What we build." />
            <p className="text-muted-foreground leading-relaxed">{cap.overview}</p>
            <Link
              href="/capabilities"
              className="mt-6 inline-flex text-sm font-medium text-primary transition hover:underline"
            >
              ← All capabilities
            </Link>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div>
            <SectionHeader eyebrow="Applications" title="Where it ships." />
            <BulletList items={cap.applications} />
          </div>
        </Reveal>
      </section>

      <Reveal>
        <CapabilityVisualBand
          slug={cap.slug}
          title={`${cap.name}: engineered, assembled, and verified under one roof.`}
        />
      </Reveal>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight grid gap-10 py-24 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionHeader eyebrow="Manufacturing process" title="How we build it." />
              <NumberedList items={cap.process} />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <SectionHeader eyebrow="Testing & validation" title="How we verify it." />
              <BulletList items={cap.testing} />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title={`Ready to scope your ${cap.name.toLowerCase()} program?`}
        description="Send drawings or a description. Our engineering team responds within 24–48 hours."
        secondaryHref={site.phoneHref}
        secondaryLabel={`Call ${site.phone}`}
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-8 text-2xl font-bold">Other capabilities</h2>
        </Reveal>
        <Reveal delay={60}>
          <CapabilityRelatedGrid items={others} />
        </Reveal>
      </section>
    </>
  );
}
