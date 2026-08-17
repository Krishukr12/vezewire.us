import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { faqs } from "@/lib/site";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "FAQs",
  description:
    "Frequently asked questions about custom cable assembly manufacturing, lead times, and quality standards.",
  path: "/resources/faqs",
});

export default function FAQsPage() {
  return (
    <>
      <PageJsonLd path="/resources/faqs" faqs={faqs} />
      <PageHero
        eyebrow="Resources · FAQs"
        title="Frequently Asked Questions"
        description="Quick answers to common questions about our cable assembly manufacturing services."
      />

      <section className="container-tight max-w-3xl py-24">
        <div className="divide-y divide-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold">
                <span className="min-w-0 flex-1">{faq.question}</span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary transition group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">
            Have a question we didn&apos;t cover?
          </p>
          <Link href="/contact" className="btn-primary">
            Contact us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
