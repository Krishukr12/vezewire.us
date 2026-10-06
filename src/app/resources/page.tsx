import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { ResourcesHub } from "@/components/ResourcesHub";
import { PageJsonLd } from "@/components/JsonLd";
import { blogPath, blogPosts } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: "Cable Assembly Resources & Technical Insights",
  description:
    "In-depth guides, manufacturing insights, and technical articles for procurement managers and engineering teams.",
  path: "/resources",
});

export default function ResourcesPage() {
  const featured = blogPosts[0];

  return (
    <>
      <PageJsonLd path="/resources" />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-20 text-center lg:py-28">
          <p className="hero-stagger-item label-mono mb-4">Knowledge Base</p>
          <h1 className="hero-stagger-item font-display mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Cable Assembly Resources & Technical Insights
          </h1>
          <p className="hero-stagger-item mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            In-depth guides, manufacturing insights, and technical articles for
            procurement managers and engineering teams.
          </p>
        </div>
      </section>

      {featured && (
        <section className="border-b border-border">
          <div className="container-tight py-12 lg:py-16">
            <p className="label-mono mb-5">From the blog</p>
            <article className="surface-card p-7 md:p-9">
              <p className="label-mono mb-3">{featured.category}</p>
              <h2 className="font-display max-w-3xl text-2xl font-bold tracking-tight md:text-3xl">
                <Link
                  href={blogPath(featured.slug)}
                  className="transition hover:text-primary"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                {featured.excerpt}
              </p>
              <Link
                href={blogPath(featured.slug)}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary"
              >
                Read the article
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          </div>
        </section>
      )}

      <ResourcesHub />
    </>
  );
}
