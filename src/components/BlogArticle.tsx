import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { site } from "@/lib/site";
import { CTASection } from "@/components/ui";
import { ReadingProgress } from "@/components/ReadingProgress";

function LinkedParagraph({
  text,
  lead = false,
}: {
  text: string;
  lead?: boolean;
}) {
  const className = lead ? "blog-lead" : undefined;

  if (text.includes("vezewire.us/rfq") && text.includes("mp@vezewire.com")) {
    return (
      <p className={className}>
        Upload what you have on the{" "}
        <Link href="/rfq" className="blog-link">
          Request a Quote
        </Link>{" "}
        page at vezewire.us/rfq, or email the pack to{" "}
        <a href={site.emailHref} className="blog-link">
          mp@vezewire.com
        </a>
        . If the drawing is ugly, send it anyway. Ugly and complete beats clean and
        empty.
      </p>
    );
  }

  return <p className={className}>{text}</p>;
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const headings = post.blocks.filter(
    (block): block is Extract<BlogPost["blocks"][number], { type: "h2" }> =>
      block.type === "h2",
  );

  const body = post.blocks.filter((block, index) => {
    if (index === 0 && block.type === "p" && block.text === post.excerpt) {
      return false;
    }
    return true;
  });

  return (
    <article>
      <ReadingProgress />

      <header className="relative overflow-hidden border-b border-border">
        <div className="grid-bg grid-bg-fade pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-tight relative py-10 md:py-14">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All articles
          </Link>

          <p className="mt-8 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary">
            {post.category}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-[2.15rem] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-[2.7rem] lg:text-[3.15rem]">
            {post.title}
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1.15rem] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="text-foreground">{site.name}</span>
            <span aria-hidden className="text-border-strong">
              /
            </span>
            <time dateTime={post.dateIso}>{post.date}</time>
            <span aria-hidden className="text-border-strong">
              /
            </span>
            <span>{post.readTime}</span>
          </p>

          <div className="relative mt-10 overflow-hidden rounded-lg border border-border">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              width={1600}
              height={720}
              priority
              className="aspect-[2.4/1] w-full object-cover object-[center_35%]"
            />
          </div>
        </div>
      </header>

      <div className="container-tight py-10 lg:py-14">
        <div className="mx-auto max-w-[46rem]">
        <div className="mb-10 border-b border-border pb-8">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            In this article
          </p>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {headings.map((heading, index) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className="group flex gap-3 text-[0.95rem] leading-snug text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="w-5 shrink-0 font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="group-hover:underline group-hover:underline-offset-4">
                    {heading.text}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div className="blog-prose">
          {body.map((block, index) => {
            if (block.type === "p") {
              return (
                <LinkedParagraph
                  key={index}
                  text={block.text}
                  lead={index === 0}
                />
              );
            }

            if (block.type === "h2") {
              return (
                <h2 key={block.id} id={block.id}>
                  {block.text}
                </h2>
              );
            }

            if (block.type === "ol") {
              return (
                <ol key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              );
            }

            if (block.type === "ul") {
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }

            return (
              <aside key={index} className="pack-card">
                <p className="pack-kicker">RFQ pack</p>
                <p className="pack-intro">{block.intro}</p>
                <ul className="pack-list">
                  {block.items.map((item) => (
                    <li key={item}>
                      <Check className="pack-check" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            );
          })}
        </div>
        </div>
      </div>

      <CTASection
        title="Send the pack you have."
        description="Upload drawings, a BOM, or a project description. Engineering will come back with a DFM review and a quote."
        primaryHref="/rfq"
        primaryLabel="Request a Quote"
        secondaryHref={site.emailHref}
        secondaryLabel="Email mp@vezewire.com"
      />
    </article>
  );
}
