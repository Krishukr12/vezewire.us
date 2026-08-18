import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/ui";
import { industries } from "@/lib/data";
import {
  getIndustryExplainer,
  getIndustryImage,
} from "@/lib/industry-images";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Specialized cable assembly solutions for medical, EV, aerospace, robotics, industrial, automotive, agricultural equipment, and power panel OEMs.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageJsonLd path="/industries" />
      <Reveal>
        <PageHero
          eyebrow="Industries"
          title="Trusted by Leading Industries"
          description="Specialized cable assembly solutions engineered for the unique requirements of each industry sector."
        />
      </Reveal>

      <section className="container-tight py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, index) => {
            const image = getIndustryImage(ind.slug);
            const explainer = getIndustryExplainer(ind.slug);
            return (
              <Reveal key={ind.slug} delay={index * 70}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="surface-card group flex h-full flex-col overflow-hidden p-0"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
                    {image && (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="industry-page-photo object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/50 to-transparent"
                      aria-hidden
                    />
                    <span className="absolute left-3 top-3 label-mono rounded-md border border-border-strong/70 bg-background/80 px-2 py-1 !text-[0.55rem] backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h2 className="font-display mb-4 text-xl font-semibold transition group-hover:text-primary">
                      {ind.name}
                    </h2>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                      {explainer?.summary ?? ind.short}
                    </p>
                    {explainer && (
                      <ol className="mb-5 space-y-1.5">
                        {explainer.steps.map((step) => (
                          <li
                            key={step.id}
                            className="flex items-center gap-2 text-xs text-muted-foreground"
                          >
                            <span className="font-display flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[0.65rem] font-bold text-primary">
                              {step.id.replace(/^0/, "")}
                            </span>
                            <span>{step.title}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
                      View Solutions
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
