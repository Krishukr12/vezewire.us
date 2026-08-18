import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ResourcesHub } from "@/components/ResourcesHub";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Cable Assembly Resources & Technical Insights",
  description:
    "In-depth guides, manufacturing insights, and technical articles for procurement managers and engineering teams.",
  path: "/resources",
});

export default function ResourcesPage() {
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

      <ResourcesHub />
    </>
  );
}
