"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Capability } from "@/lib/data";
import { capabilityImages } from "@/lib/capability-images";

const processPreview: Record<string, string[]> = {
  "custom-cable-assembly": [
    "Review your drawing",
    "Cut · strip · crimp",
    "Assemble & jacket",
    "100% continuity test",
  ],
  "wire-harness-assembly": [
    "Form-board layout",
    "Branch & terminate",
    "Bundle · tape · lace",
    "Full circuit test",
  ],
  "prototype-manufacturing": [
    "Same-day DFM review",
    "Hand-build first article",
    "Iterate with engineering",
    "Ship in 7–14 days",
  ],
  "low-volume-manufacturing": [
    "Pilot kickoff",
    "Batch assemble",
    "Lot documentation",
    "Scheduled drops",
  ],
  "box-build-assembly": [
    "Kit & stage parts",
    "Install harnesses",
    "Integrate electronics",
    "Final system test",
  ],
};

const shortNames: Record<string, string> = {
  "custom-cable-assembly": "Custom Cable",
  "wire-harness-assembly": "Wire Harness",
  "prototype-manufacturing": "Prototype",
  "low-volume-manufacturing": "Low Volume",
  "box-build-assembly": "Box Build",
};

/** Home showcase overrides — keep capability detail pages on their own assets. */
const homeShowcaseImages: Partial<
  Record<string, { src: string; alt: string }>
> = {
  "custom-cable-assembly": {
    src: "/assets/capabilities/home-custom-cable.png",
    alt: "Medical ECG harness cable assembly with multi-pin connectors",
  },
  "wire-harness-assembly": {
    src: "/assets/capabilities/home-wire-harness.png",
    alt: "Total industrial wire harness kit with multi-branch cables and connectors for cleaning machines",
  },
};

type CapabilitiesShowcaseProps = {
  capabilities: Capability[];
};

export function CapabilitiesShowcase({
  capabilities,
}: CapabilitiesShowcaseProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [stepKey, setStepKey] = useState(0);
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const chipStripRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = capabilities[active] ?? capabilities[0];
  const baseImage = capabilityImages[current.slug];
  const image = baseImage
    ? { ...baseImage, ...homeShowcaseImages[current.slug] }
    : homeShowcaseImages[current.slug];
  const steps = processPreview[current.slug] ?? current.process.slice(0, 4);
  const count = capabilities.length;
  const autoplayHeld = paused || !inView;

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
      setStepKey((k) => k + 1);
    }, 5200);
    return () => window.clearInterval(id);
    // Reset the timer whenever the active slide changes (manual or auto)
  }, [autoplayHeld, count, active]);

  // Keep active chip centered in the strip without scrolling the page
  useEffect(() => {
    const strip = chipStripRef.current;
    const chip = chipRefs.current[active];
    if (!strip || !chip || window.matchMedia("(min-width: 1024px)").matches) return;

    const target =
      chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  function select(index: number) {
    setActive(index);
    setStepKey((k) => k + 1);
  }

  function go(delta: number) {
    select((active + delta + count) % count);
  }

  return (
    <div
      ref={rootRef}
      className="capabilities-showcase grid min-w-0 gap-3 lg:grid-cols-12 lg:items-stretch lg:gap-4"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div
        className="cap-picker min-w-0 lg:col-span-4 lg:flex lg:h-full lg:min-h-0 lg:flex-col"
        role="tablist"
        aria-label="Manufacturing capabilities"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={chipStripRef}
          className="flex w-full min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:min-h-0 lg:flex-1 lg:snap-none lg:flex-col lg:gap-2 lg:overflow-visible"
        >
          {capabilities.map((cap, index) => {
            const isActive = index === active;
            return (
              <button
                key={cap.slug}
                type="button"
                role="tab"
                ref={(el) => {
                  chipRefs.current[index] = el;
                }}
                id={`${labelId}-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`${labelId}-panel`}
                onClick={() => select(index)}
                className={`cap-tab group relative box-border flex w-[min(100%,18rem)] shrink-0 snap-center flex-col justify-center rounded-lg border border-border text-left outline-none transition-colors duration-300 focus-visible:border-primary sm:w-[min(100%,20rem)] lg:w-full lg:max-w-none ${
                  isActive
                    ? "bg-surface-elevated shadow-[inset_0_0_0_1px_oklch(62%_0.235_25_/_0.7)]"
                    : "bg-surface/60 hover:bg-surface hover:shadow-[inset_0_0_0_1px_oklch(42%_0.02_250_/_0.8)]"
                } px-3 py-2.5 lg:min-h-0 lg:flex-1 lg:px-4 lg:py-3`}
              >
                {isActive && (
                  <span
                    className={`cap-tab-progress pointer-events-none absolute inset-x-px bottom-px h-0.5 origin-left rounded-full bg-primary ${
                      autoplayHeld ? "cap-tab-progress-paused" : ""
                    }`}
                    aria-hidden
                  />
                )}
                <span
                  className={`label-mono !text-[0.55rem] ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-0.5 block font-display text-[0.8rem] font-semibold leading-snug transition-colors lg:mt-1 lg:text-[0.95rem] ${
                    isActive
                      ? "text-primary"
                      : "text-foreground group-hover:text-primary"
                  }`}
                >
                  <span className="lg:hidden">
                    {shortNames[cap.slug] ?? cap.name}
                  </span>
                  <span className="hidden lg:inline">{cap.name}</span>
                </span>
                <span className="mt-1 hidden text-xs leading-snug text-muted-foreground line-clamp-2 lg:block">
                  {cap.short}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${labelId}-panel`}
        role="tabpanel"
        aria-labelledby={`${labelId}-tab-${active}`}
        className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border-strong bg-surface lg:col-span-8"
      >
        {/* Shorter image on phone so card fits one screen */}
        <div className="relative h-[clamp(140px,28svh,200px)] w-full shrink-0 overflow-hidden sm:h-[clamp(180px,32svh,240px)] lg:h-[220px] lg:shrink-0">
          {image && (
            <Image
              key={`${current.slug}-${stepKey}`}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="cap-image object-cover object-center"
              priority={active === 0}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-background/20" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5 sm:p-4">
            <p className="label-mono rounded-md border border-border-strong/70 bg-background/75 px-2 py-1 !text-[0.55rem] backdrop-blur-sm sm:!text-[0.6rem]">
              How we build it
            </p>
            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
                aria-label="Previous capability"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
                aria-label="Next capability"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 border-t border-border bg-surface-elevated p-3.5 sm:gap-3.5 sm:p-5">
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl lg:text-2xl">
                {current.name}
              </h3>
              <span className="label-mono shrink-0 !text-[0.55rem] text-muted-foreground lg:hidden">
                {active + 1}/{count}
              </span>
            </div>
            {/* Short blurb on phone; full overview on larger screens */}
            <p className="text-xs leading-relaxed text-muted-foreground sm:hidden">
              {current.short}
            </p>
            <p className="hidden text-sm leading-relaxed text-muted-foreground sm:line-clamp-2 sm:block lg:text-[0.95rem]">
              {current.overview}
            </p>
          </div>

          <ol
            key={`steps-${stepKey}`}
            className="grid w-full grid-cols-2 gap-2 lg:grid-cols-4"
          >
            {steps.map((step, i) => (
              <li
                key={step}
                className="cap-process-step flex min-h-[4.25rem] min-w-0 flex-col justify-center rounded-md border border-border bg-background/80 px-2.5 py-2"
                style={{ animationDelay: `${0.12 + i * 0.07}s` }}
              >
                <span className="label-mono text-[0.5rem]! text-primary!">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block text-[0.7rem] font-medium leading-snug sm:text-xs">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-auto flex items-center gap-3 pt-0.5">
            <Link
              href={`/capabilities/${current.slug}`}
              className="btn-primary min-w-0 flex-1 items-center justify-center px-4 py-2.5 text-[0.85rem] leading-none sm:flex-none sm:px-5 sm:py-3"
            >
              Explore {shortNames[current.slug] ?? current.name}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>

            <div
              className="flex shrink-0 items-center gap-1.5 lg:hidden"
              role="presentation"
            >
              {capabilities.map((cap, index) => (
                <button
                  key={cap.slug}
                  type="button"
                  onClick={() => select(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    index === active
                      ? "w-5 bg-primary"
                      : "w-1.5 bg-border-strong"
                  }`}
                  aria-label={`Show ${cap.name}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
