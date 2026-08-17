import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { PageJsonLd } from "@/components/JsonLd";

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
      <PageHero
        eyebrow="Request a Quote"
        title="Send drawings. Get a quote in 48 hours."
        description="Upload your harness drawings, BOM, or specifications. Our engineering team will respond with a DFM review and detailed quote within one to two business days."
      />

      <section className="container-tight max-w-2xl py-24">
        <ContactForm type="rfq" />
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Prefer to talk first?{" "}
          <Link href="/contact" className="text-primary hover:underline">
            Contact our engineering team
          </Link>
        </p>
      </section>
    </>
  );
}
