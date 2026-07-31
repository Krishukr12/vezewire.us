"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { isNavEnabled, type NavItem } from "@/lib/site";

type NavDropdownProps = {
  label: string;
  href: string;
  items: NavItem[];
  disabled?: boolean;
};

const disabledClass =
  "inline-flex shrink-0 cursor-not-allowed items-center gap-1 whitespace-nowrap px-2 py-2 text-sm font-medium leading-none text-muted-foreground/40 xl:px-3";

export function NavDropdown({ label, href, items, disabled = false }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const handleOpen = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(true);
  };

  const handleClose = () => {
    closeTimerRef.current = setTimeout(() => setOpen(false), 100);
  };

  if (disabled) {
    return (
      <span className={disabledClass} aria-disabled="true">
        {label}
        <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-40" />
      </span>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      <Link
        href={href}
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-2 text-sm font-medium leading-none transition-colors xl:px-3 ${
          open
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
        onClick={() => setOpen(false)}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </Link>

      <div
        className={`absolute left-0 top-full z-50 min-w-[260px] pt-1.5 transition-all duration-200 ease-out ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden rounded-lg border border-border-strong/80 bg-surface-elevated/95 py-1.5 shadow-2xl shadow-black/50 ring-1 ring-white/5 backdrop-blur-md">
          {items.map((item) =>
            isNavEnabled(item.href) ? (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2.5 text-sm text-muted-foreground transition-all duration-150 hover:bg-primary/10 hover:pl-5 hover:text-primary"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.href}
                className="block cursor-not-allowed px-4 py-2.5 text-sm text-muted-foreground/40"
                aria-disabled="true"
              >
                {item.label}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
