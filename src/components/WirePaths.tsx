type WirePathsProps = {
  className?: string;
  variant?: "hero" | "section" | "dense";
};

/** Decorative animated cable paths — brand atmosphere, not UI chrome. */
export function WirePaths({ className = "", variant = "hero" }: WirePathsProps) {
  const opacity = variant === "dense" ? 0.55 : variant === "section" ? 0.35 : 0.45;
  const uid = variant;

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1200 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`wire-copper-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="oklch(62% 0.235 25)" stopOpacity="0" />
          <stop offset="35%" stopColor="oklch(62% 0.235 25)" stopOpacity={opacity} />
          <stop offset="70%" stopColor="oklch(72% 0.18 55)" stopOpacity={opacity * 0.7} />
          <stop offset="100%" stopColor="oklch(62% 0.235 25)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`wire-signal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(70% 0.02 250)" stopOpacity="0" />
          <stop offset="40%" stopColor="oklch(78% 0.02 250)" stopOpacity={opacity * 0.5} />
          <stop offset="100%" stopColor="oklch(62% 0.235 25)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main harness bundle */}
      <path
        className="wire-draw"
        pathLength={1}
        d="M-40 180 C 120 160, 180 240, 320 220 S 520 120, 680 160 S 900 280, 1040 240 S 1180 160, 1240 190"
        stroke={`url(#wire-copper-${uid})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ animationDelay: "0s" }}
      />
      <path
        className="wire-draw"
        pathLength={1}
        d="M-40 198 C 130 178, 190 255, 330 238 S 530 145, 690 178 S 910 295, 1050 258 S 1185 175, 1240 205"
        stroke={`url(#wire-copper-${uid})`}
        strokeWidth="1.75"
        strokeLinecap="round"
        style={{ animationDelay: "0.15s" }}
      />
      <path
        className="wire-draw"
        pathLength={1}
        d="M-40 216 C 140 200, 200 270, 340 255 S 540 170, 700 195 S 920 310, 1060 275 S 1190 190, 1240 220"
        stroke={`url(#wire-signal-${uid})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        style={{ animationDelay: "0.3s" }}
      />

      {/* Secondary routes */}
      <path
        className="wire-draw"
        pathLength={1}
        d="M 80 520 C 220 480, 280 560, 420 530 S 620 420, 780 460 S 980 580, 1120 520"
        stroke={`url(#wire-signal-${uid})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ animationDelay: "0.45s" }}
      />
      <path
        className="wire-draw"
        pathLength={1}
        d="M 200 -20 C 280 80, 240 180, 360 260 S 560 340, 640 420 S 720 560, 860 640"
        stroke={`url(#wire-copper-${uid})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ animationDelay: "0.2s" }}
      />
      <path
        className="wire-draw"
        pathLength={1}
        d="M 980 -10 C 920 100, 1040 200, 980 320 S 860 440, 920 540 S 1080 620, 1140 720"
        stroke={`url(#wire-signal-${uid})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        style={{ animationDelay: "0.55s" }}
      />

      {/* Connector nodes */}
      <g className="wire-node" style={{ animationDelay: "0.8s" }}>
        <circle cx="320" cy="220" r="4" fill="oklch(62% 0.235 25)" fillOpacity="0.7" />
        <circle cx="320" cy="220" r="9" stroke="oklch(62% 0.235 25)" strokeOpacity="0.35" strokeWidth="1" fill="none" />
      </g>
      <g className="wire-node" style={{ animationDelay: "1s" }}>
        <circle cx="680" cy="160" r="3.5" fill="oklch(72% 0.18 55)" fillOpacity="0.65" />
        <circle cx="680" cy="160" r="8" stroke="oklch(72% 0.18 55)" strokeOpacity="0.3" strokeWidth="1" fill="none" />
      </g>
      <g className="wire-node" style={{ animationDelay: "1.15s" }}>
        <circle cx="780" cy="460" r="3.5" fill="oklch(62% 0.235 25)" fillOpacity="0.6" />
        <circle cx="780" cy="460" r="8" stroke="oklch(62% 0.235 25)" strokeOpacity="0.28" strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}

/** Compact animated cable ribbon for card headers / section accents. */
export function CableRibbon({
  className = "",
  tone = "primary",
}: {
  className?: string;
  tone?: "primary" | "muted";
}) {
  const stroke =
    tone === "primary" ? "oklch(62% 0.235 25)" : "oklch(70% 0.02 250)";

  return (
    <svg
      className={`h-full w-full ${className}`}
      viewBox="0 0 320 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        className="wire-flow"
        d="M-10 40 C 40 28, 70 70, 120 55 S 180 20, 230 45 S 280 80, 340 58"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        className="wire-flow"
        d="M-10 52 C 45 42, 75 80, 125 68 S 185 35, 235 58 S 285 90, 340 70"
        stroke={stroke}
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeLinecap="round"
        style={{ animationDelay: "0.4s" }}
      />
      <path
        className="wire-flow"
        d="M-10 64 C 50 56, 80 90, 130 80 S 190 50, 240 72 S 290 100, 340 82"
        stroke="oklch(78% 0.02 250)"
        strokeWidth="1.25"
        strokeOpacity="0.28"
        strokeLinecap="round"
        style={{ animationDelay: "0.8s" }}
      />
      <rect
        x="118"
        y="42"
        width="22"
        height="14"
        rx="2"
        fill={stroke}
        fillOpacity="0.25"
        stroke={stroke}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <circle cx="230" cy="45" r="3" fill={stroke} fillOpacity="0.6" />
    </svg>
  );
}
