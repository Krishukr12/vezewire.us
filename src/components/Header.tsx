"use client";

import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { NavDropdown } from "./NavDropdown";
import { isNavEnabled, mainNav, site } from "@/lib/site";

const navLinkClass =
  "inline-flex shrink-0 items-center whitespace-nowrap px-2 py-2 text-sm font-medium leading-none text-muted-foreground transition-colors hover:text-foreground xl:px-3";

const navLinkDisabledClass =
  "inline-flex shrink-0 cursor-not-allowed items-center whitespace-nowrap px-2 py-2 text-sm font-medium leading-none text-muted-foreground/40 xl:px-3";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container-tight grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex shrink-0 items-center justify-self-start">
          <Logo />
        </div>

        <nav
          className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1"
          aria-label="Main"
        >
          {mainNav.map((item) =>
            "children" in item && item.children ? (
              <NavDropdown
                key={item.label}
                label={item.label}
                href={item.href}
                items={[...item.children]}
                disabled={!isNavEnabled(item.href)}
              />
            ) : isNavEnabled(item.href) ? (
              <Link key={item.label} href={item.href} className={navLinkClass}>
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className={navLinkDisabledClass}
                aria-disabled="true"
              >
                {item.label}
              </span>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center justify-self-end gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap text-sm leading-none text-muted-foreground transition hover:text-primary xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            {site.phone}
          </a>
          <Link href="/rfq" className="btn-primary !px-4 !py-2 text-sm leading-none">
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex shrink-0 items-center justify-center justify-self-end p-2 text-foreground lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav className="container-tight flex flex-col gap-1 py-4" aria-label="Mobile">
            {mainNav.map((item) => {
              const enabled = isNavEnabled(item.href);

              return (
                <div key={item.label}>
                  {enabled ? (
                    <Link
                      href={item.href}
                      className="block rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-surface hover:text-foreground"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className="block cursor-not-allowed rounded-md px-3 py-3 text-base font-medium text-muted-foreground/40"
                      aria-disabled="true"
                    >
                      {item.label}
                    </span>
                  )}
                  {"children" in item &&
                    item.children?.map((child) =>
                      isNavEnabled(child.href) ? (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-2 pl-6 text-sm text-muted-foreground hover:text-foreground"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ) : (
                        <span
                          key={child.href}
                          className="block cursor-not-allowed py-2 pl-6 text-sm text-muted-foreground/40"
                          aria-disabled="true"
                        >
                          {child.label}
                        </span>
                      ),
                    )}
                </div>
              );
            })}
            <div className="mt-2 flex flex-col gap-3 border-t border-border pt-4">
              <a
                href={site.phoneHref}
                className="btn-ghost justify-center"
                onClick={() => setMobileOpen(false)}
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
              <Link
                href="/rfq"
                className="btn-primary justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Request a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
