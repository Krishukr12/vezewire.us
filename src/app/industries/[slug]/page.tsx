import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  IndustryApplicationsSection,
  IndustryExplainer,
  IndustryRelatedGrid,
  IndustryServiceHero,
  IndustryVisualBand,
} from "@/components/IndustryMedia";
import { Reveal } from "@/components/Reveal";
import {
  BulletList,
  CTASection,
  SectionHeader,
  SpecGrid,
} from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import {
  getIndustry,
  industries,
  industrySlugs,
} from "@/lib/data";
import { PageJsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({
    title: ind.title,
    description: ind.description,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const others = industries.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <>
      <PageJsonLd path={`/industries/${slug}`} />
      <IndustryServiceHero
        slug={ind.slug}
        eyebrow="Industries"
        title={ind.name}
        description={ind.hero}
        ctaLabel="Request a Quote"
      />

      <section className="border-b border-border bg-surface/40">
        <div className="container-tight py-10">
          <SpecGrid specs={ind.specs} />
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Challenges" title="What programs demand." />
          <BulletList items={ind.challenges} />
          <Link
            href="/industries"
            className="mt-6 inline-flex text-sm font-medium text-primary transition hover:underline"
          >
            ← All industries
          </Link>
        </div>
        <div>
          <SectionHeader eyebrow="How we deliver" title="Built for your sector." />
          <BulletList items={ind.highlights} />
        </div>
      </section>

      <Reveal>
        <IndustryExplainer slug={ind.slug} />
      </Reveal>

      <Reveal>
        <IndustryVisualBand
          slug={ind.slug}
          title={`${ind.name} interconnects, mapped from power trunks to end devices.`}
        />
      </Reveal>

      <IndustryApplicationsSection
        slug={ind.slug}
        applications={ind.applications}
      />

      <CTASection
        title={`Ready to scope your ${ind.name.toLowerCase()} program?`}
        description="Send drawings or a description. Our engineering team responds within 24–48 hours."
      />

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-8 text-2xl font-bold">Other industries</h2>
        </Reveal>
        <Reveal delay={60}>
          <IndustryRelatedGrid items={others} />
        </Reveal>
      </section>
    </>
  );
}
