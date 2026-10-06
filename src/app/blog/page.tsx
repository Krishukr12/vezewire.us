import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageJsonLd } from "@/components/JsonLd";
import { blogPath, blogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical notes for U.S. OEM engineers and buyers specifying custom cable assemblies.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageJsonLd path="/blog" />
      <div className="relative overflow-hidden border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-tight relative py-12 md:py-16">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary">
            Resources · Blog
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[2.3rem] font-semibold leading-[1.12] tracking-tight sm:text-5xl">
            Notes from the quote desk.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.125rem] leading-relaxed text-muted-foreground">
            What to send, what to specify, and what actually moves a cable
            assembly RFQ. Written for U.S. OEM engineering and purchasing.
          </p>
        </div>
      </div>

      <div className="container-tight py-12 lg:py-16">
        {featured ? (
          <article className="overflow-hidden rounded-lg border border-border bg-surface">
            <Link href={blogPath(featured.slug)} className="group block lg:grid lg:grid-cols-2">
              <div className="relative min-h-[16rem] overflow-hidden border-b border-border lg:min-h-[22rem] lg:border-b-0 lg:border-r">
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  {featured.category}
                </p>
                <h2 className="mt-3 font-display text-[1.7rem] font-semibold leading-snug tracking-tight sm:text-[2rem]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>
                    {featured.date} · {featured.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                    Read the article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </p>
              </div>
            </Link>
          </article>
        ) : null}

        {rest.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  {post.category}
                </p>
                <h2 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight">
                  <Link href={blogPath(post.slug)} className="hover:text-primary">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <p className="mt-5 text-sm text-muted-foreground">
                  {post.date} · {post.readTime}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}
