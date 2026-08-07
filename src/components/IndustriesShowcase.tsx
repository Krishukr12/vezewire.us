"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Industry } from "@/lib/data";
import {
  getIndustryExplainer,
  getIndustryImage,
  industryShortLabels,
} from "@/lib/industry-images";

/** Home showcase overrides — keep industry detail pages on their own assets. */
const homeShowcaseImages: Partial<
  Record<string, { src: string; alt: string }>
> = {
  aerospace: {
    src: "/assets/industries/home-aerospace.png",
    alt: "Aerospace industry cable assemblies and harnesses",
  },
  automotive: {
    src: "/assets/industries/home-automotive.png",
    alt: "Automotive industry wire harness assemblies",
  },
  "medical-devices": {
    src: "/assets/industries/home-medical.png",
    alt: "Medical industry cable assemblies for clinical equipment",
  },
  robotics: {
    src: "/assets/industries/home-robotics.png",
    alt: "Industrial robotics cable assemblies and dress packs",
  },
};

type IndustriesShowcaseProps = {
  industries: Industry[];
};

export function IndustriesShowcase({ industries }: IndustriesShowcaseProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [frame, setFrame] = useState(0);
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = industries[active] ?? industries[0];
  const baseImage = getIndustryImage(current.slug);
  const image = baseImage
    ? { ...baseImage, ...homeShowcaseImages[current.slug] }
    : homeShowcaseImages[current.slug];
  const explainer = getIndustryExplainer(current.slug);
  const count = industries.length;
  const autoplayHeld = paused || !inView;
  const short = industryShortLabels[current.slug] ?? current.name;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (autoplayHeld || count < 2) return;

    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
      setFrame((f) => f + 1);
    }, 5600);
    return () => window.clearInterval(id);
  }, [autoplayHeld, count, active]);

  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[active];
    if (!rail || !tab) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;

    const target = tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  function select(index: number) {
    setActive(index);
    setFrame((f) => f + 1);
  }

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-lg border border-border-strong bg-surface"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div
        ref={railRef}
        role="tablist"
        aria-label="Industries we serve"
        className="flex min-w-0 gap-1 overflow-x-auto border-b border-border p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 xl:grid-cols-8 lg:gap-1 lg:overflow-visible"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {industries.map((ind, index) => {
          const isActive = index === active;
          return (
            <button
              key={ind.slug}
              type="button"
              role="tab"
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${labelId}-tab-${index}`}
              aria-selected={isActive}
              aria-controls={`${labelId}-panel`}
              onClick={() => select(index)}
              className={`relative shrink-0 rounded-md px-3 py-2.5 text-left transition-colors lg:px-3 lg:py-3 ${
                isActive
                  ? "bg-surface-elevated text-primary shadow-[inset_0_0_0_1px_oklch(62%_0.235_25_/_0.55)]"
                  : "text-muted-foreground hover:bg-background/60 hover:text-foreground"
              }`}
            >
              <span className="label-mono block text-[0.5rem]! opacity-70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block font-display text-[0.8rem] font-semibold leading-snug lg:text-[0.85rem]">
                <span className="lg:hidden">
                  {industryShortLabels[ind.slug] ?? ind.name}
                </span>
                <span className="hidden lg:inline">{ind.name}</span>
              </span>
              {isActive && (
                <span
                  className={`industry-progress pointer-events-none absolute inset-x-1 bottom-1 h-0.5 origin-left rounded-full bg-primary ${
                    autoplayHeld ? "industry-progress-paused" : ""
                  }`}
                  aria-hidden
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`${labelId}-panel`}
        role="tabpanel"
        aria-labelledby={`${labelId}-tab-${active}`}
        className="grid items-stretch lg:grid-cols-12"
      >
        <div
          key={`image-${current.slug}-${frame}`}
          className="relative min-h-60 overflow-hidden border-b border-border bg-background sm:min-h-70 lg:col-span-7 lg:min-h-0 lg:border-b-0 lg:border-r"
        >
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
              priority={active === 0}
            />
          ) : (
            <div className="absolute inset-0 bg-surface-elevated" aria-hidden />
          )}
        </div>

        <div className="flex flex-col justify-center gap-4 bg-surface-elevated p-5 sm:p-6 lg:col-span-5 lg:p-7">
          <div className="space-y-2">
            <p className="label-mono text-[0.58rem]! text-primary">
              Industry focus
            </p>
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-[1.65rem]">
              {current.name}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {explainer?.summary ?? current.short}
            </p>
          </div>

          {explainer && (
            <ol className="grid gap-2">
              {explainer.steps.map((step) => (
                <li
                  key={step.id}
                  className="flex items-start gap-3 rounded-md border border-border bg-background/70 px-3 py-2.5"
                >
                  <span className="font-display mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[0.7rem] font-bold text-primary-foreground">
                    {step.id.replace(/^0/, "")}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <Link
            href={`/industries/${current.slug}`}
            className="btn-primary mt-1 w-full justify-center sm:w-auto sm:self-start"
          >
            View {short} solutions
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
