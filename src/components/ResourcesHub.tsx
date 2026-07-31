"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/ui";
import {
  popularTopics,
  resourceArticles,
  resourceCategories,
  type ResourceCategory,
} from "@/lib/resources-articles";

function ArticleCard({
  article,
  delay = 0,
}: {
  article: (typeof resourceArticles)[number];
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <article className="surface-card flex h-full flex-col p-7">
        <p className="label-mono mb-3 text-primary!">{article.category}</p>
        <h3 className="font-display mb-3 text-lg font-semibold leading-snug">
          {article.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
          <span>
            {article.date} · {article.readTime}
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Read Article
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export function ResourcesHub() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | "All">(
    "All",
  );

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return resourceArticles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const matchesQuery =
        !normalized ||
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const featuredArticles = resourceArticles.filter((a) => a.featured);

  return (
    <>
      <section className="border-b border-border bg-surface/30">
        <div className="container-tight py-8">
          <Reveal>
            <label className="relative block">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, guides, and resources..."
                className="w-full rounded-md border border-border bg-background py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
              />
            </label>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className={
                  activeCategory === "All"
                    ? "rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                    : "rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                }
              >
                All Articles
              </button>
              {resourceCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={
                    activeCategory === category
                      ? "rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
                      : "rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-tight py-24">
        {filteredArticles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <ArticleCard key={article.slug} article={article} delay={index * 60} />
            ))}
          </div>
        ) : (
          <Reveal>
            <p className="text-center text-muted-foreground">
              No articles match your search. Try a different keyword or category.
            </p>
          </Reveal>
        )}
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              Featured Articles
            </h2>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredArticles.map((article, index) => (
              <ArticleCard key={article.slug} article={article} delay={index * 70} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Popular Topics
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularTopics.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 70}>
              <button
                type="button"
                onClick={() => setActiveCategory(topic.category)}
                className="surface-card group h-full w-full p-7 text-left"
              >
                <h3 className="font-display mb-2 text-lg font-semibold group-hover:text-primary transition">
                  {topic.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {topic.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {topic.count} Articles
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <CTASection
          title="Have a Technical Question?"
          description="Our engineering team is available to discuss your cable assembly requirements and provide technical guidance."
          secondaryHref="/contact"
          secondaryLabel="Contact Engineering Team"
        />
      </Reveal>
    </>
  );
}
