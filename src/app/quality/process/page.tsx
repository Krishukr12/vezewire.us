import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, NumberedList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Manufacturing Process",
  description:
    "Streamlined cable assembly process from consultation to delivery with quality control at every stage.",
};

const process = [
  "Consultation — discuss specifications and requirements",
  "Design review — engineering validation and DFM feedback",
  "Prototyping — rapid prototype development and testing",
  "Production — scalable manufacturing with quality control",
  "Testing — comprehensive validation and certification",
  "Delivery — on-time shipping with full documentation",
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <Link href="/quality" className="label-mono hover:text-primary transition">
            ← Quality
          </Link>
        }
        title="Manufacturing Process"
        description="Streamlined process from consultation to delivery, ensuring precision at every stage."
      />

      <section className="container-tight max-w-3xl py-24">
        <NumberedList items={process} />
      </section>
    </>
  );
}
