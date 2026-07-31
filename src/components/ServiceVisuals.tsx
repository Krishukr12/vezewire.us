import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { getCapabilityImage } from "@/lib/capability-images";

const capabilityArt: Record<
  string,
  { label: string; paths: ReactNode }
> = {
  "custom-cable-assembly": {
    label: "Custom Cable",
    paths: (
      <>
        <path
          d="M20 70 H90 L110 50 H200"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M20 82 H95 L115 62 H200"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.55"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M20 94 H100 L120 74 H200"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.35"
          strokeLinecap="round"
          fill="none"
        />
        <rect
          x="196"
          y="42"
          width="36"
          height="40"
          rx="3"
          fill="currentColor"
          fillOpacity="0.15"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M232 52 H250 M232 62 H250 M232 72 H250"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  "wire-harness-assembly": {
    label: "Wire Harness",
    paths: (
      <>
        <path
          d="M30 40 C80 40, 90 75, 140 75 S200 40, 250 45"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M30 55 C85 55, 95 90, 145 90 S205 55, 250 60"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.55"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M30 70 C90 70, 100 105, 150 105 S210 70, 250 75"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.35"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M140 75 V30 M145 90 V115 M150 105 V40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <circle cx="140" cy="75" r="5" fill="currentColor" fillOpacity="0.4" />
        <circle cx="145" cy="90" r="4" fill="currentColor" fillOpacity="0.3" />
      </>
    ),
  },
  "prototype-manufacturing": {
    label: "Prototype",
    paths: (
      <>
        <rect
          x="40"
          y="35"
          width="70"
          height="55"
          rx="4"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <path
          d="M110 55 H160 L180 40 H230"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M110 70 H165 L185 55 H230"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="75" cy="62" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M72 62 H78 M75 59 V65" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  "low-volume-manufacturing": {
    label: "Low Volume",
    paths: (
      <>
        <path
          d="M25 80 H70 L95 50 H155 L180 80 H235"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 92 H75 L100 62 H150 L175 92 H235"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeOpacity="0.45"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[70, 125, 180].map((x) => (
          <rect
            key={x}
            x={x}
            y="38"
            width="18"
            height="12"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </>
    ),
  },
  "box-build-assembly": {
    label: "Box Build",
    paths: (
      <>
        <rect
          x="55"
          y="28"
          width="150"
          height="80"
          rx="4"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="70"
          y="42"
          width="50"
          height="28"
          rx="2"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M130 56 H175 M130 66 H160"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M80 90 H120 M95 90 V108 M110 90 V108"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="175" cy="85" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
  },
};

const industryArt: Record<string, ReactNode> = {
  automotive: (
    <>
      <path
        d="M30 75 H90 L110 45 H170 L190 75 H250"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="85" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="200" cy="85" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M130 55 V30 M150 55 V35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  "medical-devices": (
    <>
      <circle cx="130" cy="65" r="28" stroke="currentColor" strokeWidth="1.5" fill="none" strokeOpacity="0.4" />
      <path
        d="M40 65 H85 L100 45 L115 85 L130 55 L145 75 L160 65 H220"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  aerospace: (
    <>
      <path
        d="M40 90 L130 30 L220 90"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeOpacity="0.4"
      />
      <path
        d="M70 70 H190 M130 30 V95"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M100 55 L130 40 L160 55"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="none"
        strokeLinejoin="round"
      />
    </>
  ),
  robotics: (
    <>
      <rect
        x="100"
        y="35"
        width="60"
        height="45"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M70 55 H100 M160 55 H190 M130 80 V105"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="70" cy="55" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="190" cy="55" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="130" cy="105" r="5" fill="currentColor" fillOpacity="0.4" />
    </>
  ),
  "industrial-equipment": (
    <>
      <rect
        x="50"
        y="40"
        width="40"
        height="50"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <rect
        x="110"
        y="30"
        width="40"
        height="60"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <rect
        x="170"
        y="45"
        width="40"
        height="45"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M90 65 H110 M150 65 H170"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  "ev-battery-systems": (
    <>
      <rect
        x="70"
        y="35"
        width="120"
        height="55"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M95 50 V75 M115 50 V75 M135 50 V75 M155 50 V75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M40 62 H70 M190 62 H230"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M125 35 V22 M118 28 H132" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  "agricultural-equipment": (
    <>
      <rect
        x="40"
        y="55"
        width="110"
        height="35"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="70" cy="95" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="130" cy="95" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path
        d="M150 70 H210 M180 55 V85"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="210" cy="70" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </>
  ),
  "power-panel": (
    <>
      <rect
        x="50"
        y="25"
        width="70"
        height="80"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M65 40 V90 M85 40 V90 M105 40 V90"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <rect
        x="150"
        y="35"
        width="55"
        height="60"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M120 55 H150 M120 75 H150"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </>
  ),
};

export function CapabilityVisual({ slug }: { slug: string }) {
  const image = getCapabilityImage(slug);

  if (image) {
    return (
      <div className="capability-visual group relative mb-5 aspect-[16/10] overflow-hidden rounded-md border border-border bg-background/60">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="cap-page-photo object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/40 to-transparent"
          aria-hidden
        />
      </div>
    );
  }

  const art = capabilityArt[slug] ?? capabilityArt["custom-cable-assembly"];

  return (
    <div className="capability-visual relative mb-5 overflow-hidden rounded-md border border-border bg-background/60">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,oklch(62%_0.235_25_/_0.18),transparent_60%)]" />
      </div>
      <svg
        viewBox="0 0 260 130"
        className="relative h-[100px] w-full text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <g className="capability-art">{art.paths}</g>
      </svg>
    </div>
  );
}

export function IndustryVisual({ slug }: { slug: string }) {
  const art = industryArt[slug] ?? industryArt.automotive;

  return (
    <div className="relative mb-4 h-[88px] overflow-hidden rounded-md border border-border bg-background/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,oklch(62%_0.235_25_/_0.14),transparent_65%)]" />
      <svg
        viewBox="0 0 260 130"
        className="relative h-full w-full text-primary/80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {art}
      </svg>
    </div>
  );
}

/** Large side illustration for “Why VezeWire” / quality sections. */
export function HarnessCrossSection({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="cs-copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(62% 0.235 25)" />
          <stop offset="100%" stopColor="oklch(72% 0.18 55)" />
        </linearGradient>
      </defs>

      {/* Outer jacket */}
      <ellipse
        cx="200"
        cy="160"
        rx="110"
        ry="110"
        fill="oklch(24% 0.016 250)"
        stroke="oklch(42% 0.02 250)"
        strokeWidth="2"
      />
      <ellipse
        cx="200"
        cy="160"
        rx="95"
        ry="95"
        fill="oklch(20% 0.014 250)"
        stroke="oklch(62% 0.235 25)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Conductor cores */}
      {[
        [165, 130],
        [200, 115],
        [235, 130],
        [155, 170],
        [200, 160],
        [245, 170],
        [175, 200],
        [225, 200],
      ].map(([cx, cy], i) => (
        <g key={i} className="wire-core" style={{ animationDelay: `${i * 0.12}s` }}>
          <circle
            cx={cx}
            cy={cy}
            r="16"
            fill="oklch(28% 0.02 250)"
            stroke="url(#cs-copper)"
            strokeWidth="2"
          />
          <circle cx={cx} cy={cy} r="7" fill="url(#cs-copper)" fillOpacity="0.85" />
        </g>
      ))}

      {/* Side leads */}
      <path
        className="wire-flow"
        d="M90 160 H55 C40 160, 30 140, 20 120"
        stroke="url(#cs-copper)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        className="wire-flow"
        d="M310 160 H345 C360 160, 370 180, 380 200"
        stroke="url(#cs-copper)"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ animationDelay: "0.5s" }}
      />
    </svg>
  );
}

/** Company footprint — US office + India plant for “Why Choose VezeWire”. */
export function CompanyFootprint({ className = "" }: { className?: string }) {
  return (
    <div className={`company-footprint relative overflow-hidden rounded-lg border border-border-strong bg-surface ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_65%,oklch(62%_0.235_25_/_0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,oklch(62%_0.235_25_/_0.1),transparent_50%)]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      <svg
        viewBox="0 0 420 380"
        className="relative w-full text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="cf-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(62% 0.235 25)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(72% 0.18 55)" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Latitude / longitude grid arcs */}
        <ellipse
          cx="210"
          cy="175"
          rx="155"
          ry="95"
          stroke="oklch(42% 0.02 250)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <ellipse
          cx="210"
          cy="175"
          rx="110"
          ry="68"
          stroke="oklch(42% 0.02 250)"
          strokeWidth="1"
          strokeOpacity="0.3"
        />
        <path
          d="M55 175 H365 M210 80 V270"
          stroke="oklch(42% 0.02 250)"
          strokeWidth="1"
          strokeOpacity="0.35"
        />

        {/* Supply route India → USA */}
        <path
          className="wire-flow"
          d="M118 205 C170 95, 250 95, 302 148"
          stroke="url(#cf-route)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle className="wire-pulse-dot" r="3.5" fill="oklch(62% 0.235 25)">
          <animateMotion
            dur="3.6s"
            repeatCount="indefinite"
            path="M118 205 C170 95, 250 95, 302 148"
          />
        </circle>

        {/* India plant node */}
        <g className="wire-node" style={{ animationDelay: "0.1s" }}>
          <circle
            cx="118"
            cy="205"
            r="32"
            fill="oklch(20% 0.014 250)"
            stroke="oklch(62% 0.235 25)"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          {/* Factory silhouette */}
          <path
            d="M102 218 V198 H110 V188 H118 V198 H126 V188 H134 V218 Z"
            fill="oklch(28% 0.02 250)"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M110 188 L114 180 L118 188 M126 188 L130 180 L134 188"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M106 206 H112 M120 206 H126 M106 212 H112 M120 212 H126"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.7"
          />
        </g>
        <text
          x="118"
          y="252"
          textAnchor="middle"
          fill="oklch(96% 0.005 250)"
          fontSize="11"
          fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          fontWeight="600"
        >
          Bengaluru
        </text>
        <text
          x="118"
          y="266"
          textAnchor="middle"
          fill="oklch(68% 0.012 250)"
          fontSize="9"
          fontFamily="ui-monospace, monospace"
          letterSpacing="0.08em"
        >
          MANUFACTURING
        </text>

        {/* USA office node */}
        <g className="wire-node" style={{ animationDelay: "0.25s" }}>
          <circle
            cx="302"
            cy="148"
            r="28"
            fill="oklch(20% 0.014 250)"
            stroke="oklch(62% 0.235 25)"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <rect
            x="288"
            y="136"
            width="28"
            height="22"
            rx="2"
            fill="oklch(28% 0.02 250)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M288 140 H316 M295 136 V158 M309 136 V158"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path
            d="M292 136 L302 128 L312 136"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
        <text
          x="302"
          y="192"
          textAnchor="middle"
          fill="oklch(96% 0.005 250)"
          fontSize="11"
          fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          fontWeight="600"
        >
          Folsom, CA
        </text>
        <text
          x="302"
          y="206"
          textAnchor="middle"
          fill="oklch(68% 0.012 250)"
          fontSize="9"
          fontFamily="ui-monospace, monospace"
          letterSpacing="0.08em"
        >
          US OFFICE
        </text>

        {/* Capacity bars (ascending) */}
        <g transform="translate(48, 290)">
          <text
            x="0"
            y="0"
            fill="oklch(68% 0.012 250)"
            fontSize="9"
            fontFamily="ui-monospace, monospace"
            letterSpacing="0.1em"
          >
            MONTHLY CAPACITY
          </text>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const height = 14 + i * 6;
            const baseline = 60;
            return (
              <rect
                key={i}
                className="company-bar"
                x={i * 18}
                y={baseline - height}
                width="12"
                height={height}
                rx="1.5"
                fill="oklch(62% 0.235 25)"
                fillOpacity={0.35 + i * 0.08}
                style={{ animationDelay: `${0.15 + i * 0.08}s` }}
              />
            );
          })}
          <text
            x="140"
            y="58"
            fill="oklch(96% 0.005 250)"
            fontSize="13"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
            fontWeight="700"
          >
            10,000+
          </text>
          <text
            x="195"
            y="42"
            fill="oklch(68% 0.012 250)"
            fontSize="10"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
          >
            units
          </text>
        </g>
      </svg>
    </div>
  );
}

const whyChooseArt: Record<string, ReactNode> = {
  quality: (
    <>
      <circle
        cx="40"
        cy="40"
        r="26"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle
        cx="40"
        cy="40"
        r="18"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
        strokeDasharray="3 2"
      />
      <path
        d="M30 40 L37 47 L52 32"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  testing: (
    <>
      <rect
        x="18"
        y="22"
        width="28"
        height="36"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M24 32 H40 M24 40 H36 M24 48 H38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path
        d="M46 30 H58 L66 40 L58 50 H46"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="66" cy="40" r="3.5" fill="currentColor" fillOpacity="0.85" />
    </>
  ),
  engineering: (
    <>
      <rect
        x="16"
        y="18"
        width="48"
        height="44"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M24 30 H56 M24 40 H48 M24 50 H52"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <circle cx="56" cy="40" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path
        d="M56 34 V46 M50 40 H62"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </>
  ),
  scale: (
    <>
      <path
        d="M18 58 V40 H30 V58 M34 58 V28 H46 V58 M50 58 V18 H62 V58"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M20 52 H28 M36 40 H44 M52 30 H60"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.55"
      />
      <path
        d="M18 14 L66 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.35"
      />
      <path
        d="M22 48 L38 32 L58 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
};

export function WhyChooseArt({
  kind,
  className = "",
}: {
  kind: keyof typeof whyChooseArt;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-md border border-primary/30 bg-primary/10 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(62%_0.235_25_/_0.22),transparent_70%)]" />
      <svg
        viewBox="0 0 80 80"
        className="relative h-9 w-9 text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {whyChooseArt[kind]}
      </svg>
    </div>
  );
}

const workflowStepArt = {
  consultation: (
    <>
      <path
        d="M18 52 C18 44, 22 38, 30 38 C34 38, 37 40, 39 43"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="30" cy="32" r="8" stroke="currentColor" strokeWidth="2" />
      <path
        d="M50 52 C50 44, 54 38, 62 38 C66 38, 69 40, 71 43"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="62" cy="32" r="8" stroke="currentColor" strokeWidth="2" />
      <rect
        x="34"
        y="48"
        width="24"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M38 54 H54 M38 58 H50"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </>
  ),
  "design-review": (
    <>
      <rect
        x="14"
        y="16"
        width="52"
        height="48"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M20 28 H60 M20 36 H52 M20 44 H56 M20 52 H44"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M22 24 L38 24 L38 20 L58 20"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="58" cy="20" r="2" fill="currentColor" />
      <path
        className="wire-flow"
        d="M48 56 L62 62 L62 56"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  prototyping: (
    <>
      <path
        d="M12 58 H68"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <rect
        x="18"
        y="42"
        width="44"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        className="wire-flow"
        d="M24 46 C32 28, 48 28, 56 46"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        className="wire-flow"
        d="M30 46 C36 34, 44 34, 50 46"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ animationDelay: "0.35s" }}
      />
      <circle cx="24" cy="46" r="3" fill="currentColor" fillOpacity="0.85" />
      <circle cx="56" cy="46" r="3" fill="currentColor" fillOpacity="0.85" />
    </>
  ),
  production: (
    <>
      <rect
        x="10"
        y="34"
        width="60"
        height="22"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M18 34 V28 H28 V34 M32 34 V26 H42 V34 M46 34 V28 H56 V34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="22" cy="44" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="44" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="58" cy="44" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        className="wire-flow"
        d="M10 56 H70"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
    </>
  ),
  testing: (
    <>
      <rect
        x="22"
        y="22"
        width="36"
        height="28"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M30 34 H50 M30 40 H44"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M58 30 L58 48"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 38 L22 34 L22 42 Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
      <path
        className="wire-core"
        d="M58 30 C52 24, 46 24, 40 30"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="40" cy="30" r="2.5" fill="currentColor" />
    </>
  ),
  delivery: (
    <>
      <path
        d="M16 46 H52 L58 52 H68 V58 H12 V52 Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M58 52 H68 L72 46 H52"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="58" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="58" cy="58" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        className="wire-flow"
        d="M72 40 H78 M75 37 V43"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </>
  ),
} as const;

export type WorkflowStepKind = keyof typeof workflowStepArt;

const workflowStepKinds: WorkflowStepKind[] = [
  "consultation",
  "design-review",
  "prototyping",
  "production",
  "testing",
  "delivery",
];

export function WorkflowStepArt({
  index,
  className = "",
  style,
}: {
  index: number;
  className?: string;
  style?: CSSProperties;
}) {
  const kind = workflowStepKinds[index] ?? "consultation";

  return (
    <div
      className={`workflow-step-art relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-md border border-primary/25 bg-surface-elevated/80 ${className}`}
      style={style}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,oklch(62%_0.235_25_/_0.2),transparent_68%)]"
        aria-hidden
      />
      <svg
        viewBox="0 0 80 80"
        className="relative h-11 w-11 text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {workflowStepArt[kind]}
      </svg>
    </div>
  );
}

/** Animated connector that draws between workflow steps. */
export function WorkflowWire({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 800 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="none"
    >
      <path
        className="wire-draw-loop"
        d="M0 20 H800"
        stroke="oklch(62% 0.235 25)"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeDasharray="6 10"
      />
      <circle className="wire-pulse-dot" cx="0" cy="20" r="3.5" fill="oklch(62% 0.235 25)">
        <animateMotion dur="4s" repeatCount="indefinite" path="M0 0 H800" />
      </circle>
    </svg>
  );
}
