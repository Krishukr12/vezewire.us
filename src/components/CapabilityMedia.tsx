import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCapabilityImage } from "@/lib/capability-images";

type FrameProps = {
  slug: string;
  priority?: boolean;
  className?: string;
  aspect?: "hero" | "card" | "band";
  showCaption?: boolean;
};

const aspectClass = {
  hero: "aspect-[4/3] sm:aspect-[5/4]",
  card: "aspect-[16/10]",
  band: "aspect-[21/9] min-h-[220px] sm:min-h-[280px]",
} as const;

export function CapabilityPhotoFrame({
  slug,
  priority = false,
  className = "",
  aspect = "hero",
  showCaption = true,
}: FrameProps) {
  const image = getCapabilityImage(slug);
  if (!image) return null;

  return (
    <div
      className={`group/photo relative w-full overflow-hidden rounded-lg border border-border-strong bg-surface shadow-2xl ${aspectClass[aspect]} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={
          aspect === "band"
            ? "100vw"
            : aspect === "card"
              ? "(max-width: 768px) 100vw, 33vw"
              : "(max-width: 1024px) 100vw, 50vw"
        }
        className="cap-page-photo object-cover object-center"
        priority={priority}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/photo:opacity-100"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,oklch(62%_0.235_25_/_0.22),transparent_55%)]" />
      </div>
      {showCaption && (
        <div className="absolute inset-x-0 bottom-0 space-y-1 p-4 sm:p-5">
          <p className="label-mono !text-[0.6rem]">Manufacturing</p>
          <p className="font-display text-sm font-semibold sm:text-base">
            {image.caption}
          </p>
        </div>
      )}
    </div>
  );
}

type HeroProps = {
  slug: string;
  eyebrow?: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function CapabilityServiceHero({
  slug,
  eyebrow = "Manufacturing Services",
  title,
  description,
  ctaHref = "/rfq",
  ctaLabel = "Request Quote",
}: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-0 grid-bg grid-bg-fade opacity-60"
        aria-hidden
      />
      <div className="container-tight relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="space-y-6 lg:col-span-6">
          <p className="hero-stagger-item label-mono">{eyebrow}</p>
          <h1 className="hero-stagger-item font-display max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>
          <p className="hero-stagger-item max-w-xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="hero-stagger-item pt-2">
            <Link href={ctaHref} className="btn-primary">
              {ctaLabel}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
        <div className="hero-image-enter lg:col-span-6">
          <CapabilityPhotoFrame slug={slug} priority aspect="hero" />
        </div>
      </div>
    </section>
  );
}

type BandProps = {
  slug: string;
  label?: string;
  title: string;
};

export function CapabilityVisualBand({
  slug,
  label = "On the production line",
  title,
}: BandProps) {
  const image = getCapabilityImage(slug);
  if (!image) return null;
  const bandSrc = image.bandSrc ?? image.src;
  const bandAlt = image.bandAlt ?? image.alt;

  return (
    <section className="relative overflow-hidden border-y border-border">
      <div className="relative min-h-[240px] w-full sm:min-h-[300px] lg:min-h-[340px]">
        <Image
          src={bandSrc}
          alt={bandAlt}
          fill
          sizes="100vw"
          className="cap-page-photo object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-background via-background/75 to-background/25"
          aria-hidden
        />
        <div className="container-tight relative flex min-h-[240px] items-end py-10 sm:min-h-[300px] lg:min-h-[340px]">
          <div className="max-w-xl space-y-2">
            <p className="label-mono">{label}</p>
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type RelatedProps = {
  items: { slug: string; name: string; short: string }[];
};

export function CapabilityRelatedGrid({ items }: RelatedProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((other) => {
        const image = getCapabilityImage(other.slug);
        return (
          <Link
            key={other.slug}
            href={`/capabilities/${other.slug}`}
            className="surface-card group flex h-full flex-col overflow-hidden p-0"
          >
            {image && (
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="cap-page-photo object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/50 to-transparent"
                  aria-hidden
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display mb-2 font-semibold transition group-hover:text-primary">
                {other.name}
              </h3>
              <p className="text-sm text-muted-foreground">{other.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                Learn more
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
