import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/JsonLd";
import { RfqForm } from "@/components/RfqForm";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Upload your harness drawings, BOM, or specifications. Our engineering team responds with a DFM review and detailed quote within 1–2 business days.",
  path: "/rfq",
});

export default function RFQPage() {
  return (
    <>
      <PageJsonLd path="/rfq" />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-16 lg:py-20">
          <p className="label-mono mb-4">Request a Quote</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Send drawings. We&apos;ll get back to you.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Upload a harness drawing, BOM, or a short description. Engineering
            replies with a DFM review and a detailed quote.
          </p>
        </div>
      </section>

      <section className="container-tight py-12 lg:py-16">
        <div className="mx-auto max-w-2xl">
          <RfqForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Prefer to talk it through?{" "}
          <a href={site.phoneHref} className="text-foreground hover:text-primary">
            {site.phone}
          </a>
          <span className="mx-2 text-border-strong" aria-hidden>
            ·
          </span>
          <a href={site.emailHref} className="text-foreground hover:text-primary">
            {site.email}
          </a>
          <span className="mx-2 text-border-strong" aria-hidden>
            ·
          </span>
          <Link href="/contact" className="text-foreground hover:text-primary">
            Contact engineering
          </Link>
        </p>
      </section>
    </>
  );
}
