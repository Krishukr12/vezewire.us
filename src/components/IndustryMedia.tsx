import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  getIndustryApplicationImage,
  getIndustryContextImage,
  getIndustryExplainer,
  getIndustryImage,
  industryShortLabels,
} from "@/lib/industry-images";

type HeroProps = {
  slug: string;
  eyebrow?: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function IndustryServiceHero({
  slug,
  eyebrow = "Industry Solutions",
  title,
  description,
  ctaHref = "/rfq",
  ctaLabel = "Request Industry-Specific Quote",
}: HeroProps) {
  const image = getIndustryImage(slug);

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-0 grid-bg grid-bg-fade opacity-60"
        aria-hidden
      />
      <div className="container-tight relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="space-y-6 lg:col-span-5">
          <p className="hero-stagger-item label-mono">{eyebrow}</p>
          <h1 className="hero-stagger-item font-display max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.15rem]">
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

        <div className="hero-image-enter lg:col-span-7 lg:flex lg:justify-end">
          <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-border-strong shadow-2xl sm:max-w-lg">
            <div className="relative aspect-[5/4] w-full">
              {image && (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="industry-page-photo object-cover object-center"
                  priority
                />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent"
                aria-hidden
              />
              {image && (
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="label-mono !text-[0.55rem]">Built assembly</p>
                  <p className="font-display text-sm font-semibold">
                    {image.caption}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ExplainerProps = {
  slug: string;
};

export function IndustryExplainer({ slug }: ExplainerProps) {
  const explainer = getIndustryExplainer(slug);
  const label = industryShortLabels[slug] ?? "Industry";
  // Prefer installed-context shot so this section does not repeat the hero.
  const image =
    getIndustryContextImage(slug) ??
    getIndustryApplicationImage(slug) ??
    getIndustryImage(slug);
  if (!explainer) return null;

  return (
    <section className="border-y border-border bg-surface/40">
      <div className="container-tight py-20 lg:py-24">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="label-mono">{label} explained</p>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {explainer.headline}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {explainer.summary}
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative overflow-hidden rounded-lg border border-border-strong bg-background lg:col-span-7">
            {image ? (
              <div className="relative aspect-[5/4] w-full sm:aspect-[16/11] lg:min-h-[380px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="industry-page-photo object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/75 via-transparent to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="label-mono !text-[0.55rem]">Application view</p>
                  <p className="font-display text-sm font-semibold sm:text-base">
                    {image.caption}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <ol className="flex flex-col gap-3 lg:col-span-5">
            {explainer.steps.map((step, index) => (
              <li
                key={step.id}
                className="industry-step-card relative flex gap-4 rounded-lg border border-border bg-surface-elevated p-5"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              >
                <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/35 bg-primary/10 text-lg font-bold text-primary">
                  {step.id}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
            <li className="mt-auto rounded-lg border border-dashed border-border-strong/80 bg-background/50 px-5 py-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                VezeWire builds the cables and harnesses that make this path
                production-ready, with testing and documentation for OEM programs.
              </p>
            </li>
          </ol>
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

export function IndustryVisualBand({
  slug,
  label = "On the application",
  title,
}: BandProps) {
  const image = getIndustryImage(slug);
  const detailImage =
    getIndustryContextImage(slug) ??
    getIndustryApplicationImage(slug) ??
    undefined;
  if (!image) return null;

  return (
    <section className="relative overflow-hidden border-y border-border">
      <div className="relative min-h-[240px] w-full sm:min-h-[300px] lg:min-h-[320px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="industry-page-photo object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/35"
          aria-hidden
        />
        <div className="container-tight relative grid min-h-[240px] items-center gap-8 py-10 sm:min-h-[300px] lg:min-h-[320px] lg:grid-cols-12">
          <div className="max-w-xl space-y-2 lg:col-span-6">
            <p className="label-mono">{label}</p>
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </p>
            <p className="pt-1 text-sm text-muted-foreground">{image.focus}</p>
          </div>
          {detailImage && (
            <div className="hidden lg:col-span-6 lg:block">
              <div className="overflow-hidden rounded-lg border border-border-strong/70 bg-background/40 shadow-2xl backdrop-blur-sm">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={detailImage.src}
                    alt={detailImage.alt}
                    fill
                    sizes="40vw"
                    className="industry-page-photo object-cover object-center"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type RelatedProps = {
  items: { slug: string; name: string; short: string }[];
};

type ApplicationsProps = {
  slug: string;
  applications: string[];
};

/** Typical Applications: diagram image when available; text list only as fallback. */
export function IndustryApplicationsSection({
  slug,
  applications,
}: ApplicationsProps) {
  const image = getIndustryApplicationImage(slug);

  return (
    <section className="border-y border-border bg-surface/40">
      <div className="container-tight py-24">
        <Reveal>
          <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            Typical Applications
          </h2>
        </Reveal>

        {image ? (
          <Reveal delay={40}>
            <div className="overflow-hidden rounded-lg border border-border-strong bg-[#0a0a0a] shadow-2xl">
              <div className="relative aspect-[16/10] w-full sm:aspect-[2/1]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((item, index) => (
              <Reveal key={item} delay={index * 50}>
                <div className="surface-card flex h-full gap-3 p-6">
                  <Zap
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function IndustryRelatedGrid({ items }: RelatedProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((other) => {
        const image = getIndustryImage(other.slug);
        return (
          <Link
            key={other.slug}
            href={`/industries/${other.slug}`}
            className="surface-card group flex h-full flex-col overflow-hidden p-0"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
              {image && (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="industry-page-photo object-cover object-center"
                />
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 to-transparent"
                aria-hidden
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display mb-2 font-semibold transition group-hover:text-primary">
                {other.name}
              </h3>
              <p className="text-sm text-muted-foreground">{other.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                View solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
