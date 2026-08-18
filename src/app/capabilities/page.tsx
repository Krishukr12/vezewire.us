import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/ui";
import { capabilities } from "@/lib/data";
import { getCapabilityImage } from "@/lib/capability-images";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Manufacturing Capabilities",
  description:
    "Engineering-grade cable assembly services from prototype to production.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageJsonLd path="/capabilities" />
      <Reveal>
        <PageHero
          eyebrow="Capabilities"
          title="Engineering-Grade Cable Assembly Services"
          description="Comprehensive manufacturing solutions from prototype to production, backed by rigorous quality control and technical expertise."
        />
      </Reveal>

      <section className="container-tight py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => {
            const image = getCapabilityImage(cap.slug);
            return (
              <Reveal key={cap.slug} delay={index * 70}>
                <Link
                  href={`/capabilities/${cap.slug}`}
                  className="surface-card group flex h-full flex-col overflow-hidden p-0"
                >
                  {image && (
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="cap-page-photo object-cover object-center"
                        priority={index < 2}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent"
                        aria-hidden
                      />
                      <span className="absolute left-3 top-3 label-mono rounded-md border border-border-strong/70 bg-background/75 px-2 py-1 !text-[0.55rem] backdrop-blur-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h2 className="font-display mb-3 text-xl font-semibold transition group-hover:text-primary">
                      {cap.name}
                    </h2>
                    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                      {cap.short}
                    </p>
                    <ul className="mb-5 space-y-2">
                      {cap.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                      Learn More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
