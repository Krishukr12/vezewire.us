import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  BulletList,
  CTASection,
  PageHero,
  SectionHeader,
  SpecGrid,
} from "@/components/ui";
import {
  getIndustry,
  industries,
  industrySlugs,
} from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return { title: ind.title, description: ind.description };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const others = industries.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={
          <Link href="/industries" className="label-mono hover:text-primary transition">
            ← All industries
          </Link>
        }
        title={ind.name}
        description={ind.hero}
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
          <SpecGrid specs={ind.specs} />
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Challenges" title="What programs demand." />
          <BulletList items={ind.challenges} />
        </div>
        <div>
          <SectionHeader eyebrow="How we deliver" title="Built for your sector." />
          <BulletList items={ind.highlights} />
        </div>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <SectionHeader eyebrow="Applications" title="Where it ships." />
          <BulletList items={ind.applications} />
        </div>
      </section>

      <CTASection
        title={`Ready to scope your ${ind.name.toLowerCase()} program?`}
        description="Send drawings or a description. Our engineering team responds within 24–48 hours."
      />

      <section className="container-tight py-24">
        <h2 className="font-display mb-8 text-2xl font-bold">Other industries</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              href={`/industries/${other.slug}`}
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
