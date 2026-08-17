import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { BulletList, PageHero } from "@/components/ui";
import { caseStudies } from "@/lib/site";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description: "Customer success stories from medical, industrial, and EV cable assembly programs.",
  path: "/resources/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageJsonLd path="/resources/case-studies" />
      <PageHero
        eyebrow={
          <Link href="/resources" className="label-mono hover:text-primary transition">
            ← Resources
          </Link>
        }
        title="Programs we've shipped."
        description="Real programs across medical, industrial, and EV, with measurable outcomes."
      />

      <section className="container-tight space-y-8 py-24">
        {caseStudies.map((study) => (
          <article key={study.slug} className="surface-card p-7 lg:p-9">
            <p className="label-mono mb-3 !text-[0.6rem]">{study.industry}</p>
            <h2 className="font-display mb-4 text-2xl font-bold">{study.title}</h2>
            <p className="mb-6 text-muted-foreground">{study.summary}</p>

            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-display mb-3 font-semibold">Challenge</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-display mb-3 font-semibold">Solution</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.solution}
                </p>
              </div>
              <div>
                <h3 className="font-display mb-3 font-semibold">Process</h3>
                <BulletList items={study.process} />
              </div>
              <div>
                <h3 className="font-display mb-3 font-semibold">Outcome</h3>
                <BulletList items={study.outcome} />
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
