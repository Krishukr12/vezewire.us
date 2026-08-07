"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { GallerySlide } from "@/lib/custom-cable-gallery";

const AUTOPLAY_MS = 4800;

type ManufacturingImageSliderProps = {
  slides: GallerySlide[];
  eyebrow?: string;
  title?: string;
  description?: string;
};

export function ManufacturingImageSlider({
  slides,
  eyebrow = "Application gallery",
  title = "Assemblies from our production floor",
  description = "A look at custom cable and harness builds across industries — autoplaying, or step through at your pace.",
}: ManufacturingImageSliderProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [inView, setInView] = useState(true);
  const [frame, setFrame] = useState(0);
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const count = slides.length;
  const current = slides[active] ?? slides[0];
  const autoplayHeld = paused || manualPause || !inView || count < 2;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (autoplayHeld) return;

    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
      setFrame((f) => f + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplayHeld, count, active]);

  useEffect(() => {
    const strip = thumbStripRef.current;
    const thumb = thumbRefs.current[active];
    if (!strip || !thumb) return;

    const target =
      thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  function select(index: number) {
    setActive(index);
    setFrame((f) => f + 1);
  }

  function go(delta: number) {
    select((active + delta + count) % count);
  }

  if (!current) return null;

  return (
    <section className="container-tight py-20 md:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
        <p className="label-mono mb-3">{eyebrow}</p>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      <div
        ref={rootRef}
        className="mfg-slider overflow-hidden rounded-lg border border-border-strong bg-surface"
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setPaused(false);
          }
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="relative aspect-16/10 w-full overflow-hidden sm:aspect-video lg:aspect-21/9"
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          aria-live={autoplayHeld ? "polite" : "off"}
        >
          <Image
            key={`${current.serial}-${frame}`}
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 1240px) 100vw, 1240px"
            className="mfg-slider-image object-cover object-center"
            priority={active === 0}
          />

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/20 to-background/25" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/50 via-transparent to-transparent" />

          {!autoplayHeld && (
            <span
              key={`progress-${active}-${frame}`}
              className="mfg-slider-progress pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 origin-left bg-primary"
              aria-hidden
            />
          )}

          <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-3 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="label-mono rounded-md border border-border-strong/70 bg-background/75 px-2.5 py-1 text-[0.55rem]! backdrop-blur-sm sm:text-[0.6rem]!">
                {String(current.serial).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              <span className="hidden rounded-md border border-border-strong/70 bg-background/75 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground backdrop-blur-sm sm:inline">
                {current.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setManualPause((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
                aria-label={manualPause ? "Resume slideshow" : "Pause slideshow"}
              >
                {manualPause ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
                aria-label="Previous assembly"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
                aria-label="Next assembly"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6 md:p-8">
            <p className="label-mono mb-2 sm:hidden">{current.category}</p>
            <h3
              id={`${labelId}-slide-title`}
              className="font-display max-w-xl text-xl font-bold tracking-tight sm:text-2xl md:text-3xl"
            >
              {current.title}
            </h3>
          </div>
        </div>

        <div className="border-t border-border bg-surface-elevated/80 p-3 sm:p-4">
          <div
            ref={thumbStripRef}
            className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Assembly thumbnails"
          >
            {slides.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.serial}
                  type="button"
                  role="tab"
                  ref={(el) => {
                    thumbRefs.current[index] = el;
                  }}
                  aria-selected={isActive}
                  aria-label={`Show slide ${slide.serial}: ${slide.title}`}
                  onClick={() => select(index)}
                  className={`group relative h-16 w-[4.75rem] shrink-0 overflow-hidden rounded-md border transition sm:h-[4.5rem] sm:w-28 ${
                    isActive
                      ? "border-primary shadow-[inset_0_0_0_1px_oklch(62%_0.235_25_/_0.55)]"
                      : "border-border opacity-70 hover:border-border-strong hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute inset-x-0 bottom-0 bg-background/80 px-1 py-0.5 text-center font-mono text-[0.55rem] tracking-wider ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {String(slide.serial).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
