import Link from "next/link";

const LOGO_SRC = "/assets/vezewire_logo_dark.svg";
const LOGO_ASPECT = 1980 / 666;

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

const sizes = {
  header: 48,
  footer: 56,
} as const;

export function Logo({ variant = "header", className = "" }: LogoProps) {
  const height = sizes[variant];
  const width = Math.round(height * LOGO_ASPECT);

  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center ${className}`}
      aria-label="VezeWire USA home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_SRC}
        alt="VezeWire USA"
        width={width}
        height={height}
        className={`w-auto max-w-none object-contain object-left brightness-[1.06] contrast-[1.1] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-[opacity,filter] duration-200 group-hover:opacity-90 group-hover:brightness-115 ${
          variant === "header" ? "h-11 sm:h-12" : "h-12 sm:h-14"
        }`}
        decoding="async"
        fetchPriority={variant === "header" ? "high" : "auto"}
      />
    </Link>
  );
}
