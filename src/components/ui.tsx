import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PageHeroProps = {
  eyebrow?: React.ReactNode;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
      <div className="container-tight relative py-20 lg:py-24">
        {eyebrow && (
          <div className="mb-4">{typeof eyebrow === "string" ? <p className="label-mono">{eyebrow}</p> : eyebrow}</div>
        )}
        <h1 className="font-display max-w-4xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>
        )}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`mb-14 space-y-4 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      {eyebrow && (
        <div className={centered ? "flex justify-center" : ""}>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="label-mono !text-[0.65rem]">{eyebrow}</span>
          </div>
        </div>
      )}
      <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export function CTASection({
  title,
  description,
  primaryHref = "/rfq",
  primaryLabel = "Request a Quote",
  secondaryHref = "/contact",
  secondaryLabel = "Contact Engineering Team",
}: {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const secondaryExternal =
    secondaryHref.startsWith("tel:") || secondaryHref.startsWith("mailto:");

  return (
    <section className="border-t border-border bg-surface/40">
      <div className="container-tight py-24 text-center">
        <h2 className="font-display mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          {secondaryExternal ? (
            <a href={secondaryHref} className="btn-ghost">
              {secondaryLabel}
            </a>
          ) : (
            <Link href={secondaryHref} className="btn-ghost">
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function SpecGrid({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {specs.map((spec) => (
        <div key={spec.label} className="surface-card p-5">
          <p className="label-mono mb-2 !text-[0.6rem]">{spec.label}</p>
          <p className="font-display text-lg font-semibold">{spec.value}</p>
        </div>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={item} className="flex gap-4">
          <span className="font-display text-2xl font-bold text-primary/30">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="pt-1 text-sm leading-relaxed">{item}</span>
        </li>
      ))}
    </ol>
  );
}
