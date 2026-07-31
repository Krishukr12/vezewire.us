import Link from "next/link";
import { Logo } from "./Logo";
import { capabilityNav, industryNav, isNavEnabled, site } from "@/lib/site";

const footerLinkClass = "hover:text-primary transition";
const footerLinkDisabledClass = "cursor-not-allowed text-muted-foreground/40";

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  if (isNavEnabled(href)) {
    return (
      <Link href={href} className={footerLinkClass}>
        {children}
      </Link>
    );
  }

  return (
    <span className={footerLinkDisabledClass} aria-disabled="true">
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-tight grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <Logo variant="footer" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Supporting global OEMs with precision wire harnesses and
            interconnect solutions engineered for medical technology, automotive
            mobility, renewable energy, aerospace, defense, agricultural
            equipment, power panel systems, and advanced industrial markets.
          </p>
          <div className="space-y-5 text-sm text-muted-foreground">
            <div className="space-y-1">
              <p className="label-mono !text-[0.65rem]">{site.address.label}</p>
              <p>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
                <br />
                {site.address.country}
              </p>
            </div>
            <div className="space-y-1">
              <p className="label-mono !text-[0.65rem]">
                {site.manufacturingFacility.label}
              </p>
              <a
                href={site.manufacturingFacility.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition hover:text-primary"
              >
                {site.manufacturingFacility.street}
                <br />
                {site.manufacturingFacility.city},{" "}
                {site.manufacturingFacility.region}{" "}
                {site.manufacturingFacility.postal}
                <br />
                {site.manufacturingFacility.country}
              </a>
            </div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={site.phoneHref}
                className="whitespace-nowrap transition hover:text-primary"
              >
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="whitespace-nowrap transition hover:text-primary"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-display mb-4 text-sm font-semibold">
            Capabilities
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {capabilityNav.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-4 text-sm font-semibold">
            Industries
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {industryNav.map((item) => (
              <li key={item.href}>
                <FooterLink href={item.href}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-4 text-sm font-semibold">Company</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <FooterLink href="/about">About Us</FooterLink>
            </li>
            <li>
              <FooterLink href="/quality">Quality</FooterLink>
            </li>
            <li>
              <FooterLink href="/facility">Facility</FooterLink>
            </li>
            <li>
              <FooterLink href="/resources">Resources</FooterLink>
            </li>
            <li>
              <FooterLink href="/contact">Contact</FooterLink>
            </li>
            <li>
              <FooterLink href="/rfq">Request Quote</FooterLink>
            </li>
          </ul>

          <div className="mt-6">
            <h3 className="font-display mb-3 text-sm font-semibold">
              Certifications
            </h3>
            <ul className="space-y-1 text-xs font-mono uppercase tracking-widest text-muted-foreground">
              <li>ISO 13485:2016</li>
              <li>ISO 9001:2015</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-tight flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VezeWire USA. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
