import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Contact VezeWire USA",
  description:
    "Contact our engineering team to discuss cable assembly requirements, request technical consultation, or schedule a design review.",
  path: "/contact",
});

const contactFaqs = [
  {
    question: "How quickly can I get a quote?",
    answer:
      "We provide detailed quotes within 24–48 hours for most standard cable assembly requests. Complex projects may require additional engineering review time.",
  },
  {
    question: "Do you provide engineering support?",
    answer:
      "Yes, our engineering team provides design review, material recommendations, and manufacturing optimization at no additional cost.",
  },
  {
    question: "What are your minimum order quantities?",
    answer:
      "We support prototype quantities from 1 unit to high-volume production runs of 10,000+ units per month.",
  },
  {
    question: "How do I schedule a consultation?",
    answer:
      "Contact us by phone or email to schedule a consultation with our engineering team. We're available Monday–Friday, 9 AM – 6 PM PST.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageJsonLd path="/contact" faqs={contactFaqs} />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-60" aria-hidden />
        <div className="container-tight relative py-20 text-center lg:py-28">
          <p className="hero-stagger-item label-mono mb-4">Contact</p>
          <h1 className="hero-stagger-item font-display mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Contact Our Engineering Team
          </h1>
          <p className="hero-stagger-item mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Reach out to discuss your cable assembly requirements, request technical
            consultation, or schedule a design review with our engineering team.
          </p>
        </div>
      </section>

      <section className="container-tight grid gap-10 py-24 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Send Us a Message
            </h2>
          </div>
          <ContactForm type="contact" />
        </Reveal>

        <div className="space-y-6 lg:col-span-5">
          <Reveal delay={80}>
            <div className="surface-card border-primary/20 bg-surface-elevated p-7">
              <h2 className="font-display mb-6 text-xl font-semibold">Direct Contact</h2>
              <ul className="space-y-5 text-sm">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-medium">USA Office</p>
                    <a href={site.phoneHref} className="text-muted-foreground hover:text-primary transition">
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-medium">India Office</p>
                    <div className="space-y-1 text-muted-foreground">
                      {site.manufacturingFacility.phones.map((phone) => (
                        <p key={phone.href}>
                          <a href={phone.href} className="hover:text-primary transition">
                            {phone.number}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href={site.emailHref} className="text-muted-foreground hover:text-primary transition">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-muted-foreground">
                      Monday – Friday, 9:00 AM – 6:00 PM PST
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="surface-card p-7">
              <div className="mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden />
                <h3 className="font-display font-semibold">USA Office Location</h3>
              </div>
              <address className="space-y-1 text-sm not-italic text-muted-foreground">
                <p>{site.address.street}</p>
                <p>
                  {site.address.city}, {site.address.region} {site.address.postal}
                </p>
                <p>United States of America</p>
              </address>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="surface-card p-7">
              <div className="mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden />
                <h3 className="font-display font-semibold">
                  {site.manufacturingFacility.label}
                </h3>
              </div>
              <address className="space-y-1 text-sm not-italic text-muted-foreground">
                <a
                  href={site.manufacturingFacility.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block space-y-1 transition hover:text-primary"
                >
                  <p>
                    {site.manufacturingFacility.city},{" "}
                    {site.manufacturingFacility.region}
                  </p>
                  <p>{site.manufacturingFacility.country}</p>
                </a>
              </address>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface/40">
        <div className="container-tight py-24">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              Common Questions
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {contactFaqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 70}>
                <div className="surface-card h-full p-7">
                  <h3 className="font-display mb-3 text-lg font-semibold">{faq.question}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
