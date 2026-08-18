import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero, BulletList } from "@/components/ui";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Testing Capabilities",
  description:
    "100% continuity testing and manual dimension and visual inspection for cable assemblies.",
  path: "/quality/testing",
});

const testingCapabilities = [
  "100% continuity testing on all assemblies",
  "Manual dimension and visual inspection",
];

export default function TestingPage() {
  return (
    <>
      <PageJsonLd path="/quality/testing" />
      <PageHero
        eyebrow={
          <Link href="/quality" className="label-mono hover:text-primary transition">
            ← Quality
          </Link>
        }
        title="Testing Capabilities"
        description="Every assembly is tested before it ships. No exceptions."
      />

      <section className="container-tight max-w-3xl py-24">
        <div className="surface-card p-7 lg:p-9">
          <BulletList items={testingCapabilities} />
        </div>
      </section>
    </>
  );
}
