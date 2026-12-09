import React from "react";

interface OceanWaveDividerProps {
  /** Color of the section directly beneath/outside the wave */
  targetFill?: "#ffffff" | "#f4f6f8" | "#f8fafc" | "#0b1f3a";
  /** Wave visual tone */
  tone?: "hero-to-light" | "light-to-dark" | "soft-bridge" | "hero-gentle-fade";
  /** Anchor position for dual-sided section bleed waves */
  edge?: "bottom" | "top";
  className?: string;
}

/**
 * Dual-layer phase-shifted intersecting ocean wave transition separating
 * Hero/Navy gradient stages from bright Paper/Mineral sections smoothly.
 */
export function OceanWaveDivider({
  targetFill = "#ffffff",
  tone = "hero-to-light",
  edge = "bottom",
  className = "",
}: OceanWaveDividerProps) {
  const uid = React.useId().replace(/:/g, "");
  const gradRearId = `ocean-rear-${uid}`;
  const gradFrontId = `ocean-front-${uid}`;

  if (tone === "soft-bridge") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 ${
          edge === "top" ? "top-0 rotate-180" : "bottom-0"
        } z-10 overflow-hidden leading-none ${className}`}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-16 sm:h-24"
        >
          <defs>
            <linearGradient id={gradRearId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#005B9E" stopOpacity="0.22" />
              <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#D95B00" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <path
            d="M0,56 C280,104 560,12 880,54 C1140,88 1310,34 1440,22 L1440,120 L0,120 Z"
            fill={`url(#${gradRearId})`}
          />
          <path
            d="M0,74 C310,112 590,28 910,66 C1160,96 1320,48 1440,38 L1440,120 L0,120 Z"
            fill={targetFill}
          />
        </svg>
      </div>
    );
  }

  if (tone === "hero-gentle-fade") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 ${
          edge === "top" ? "top-0 rotate-180" : "bottom-0"
        } z-10 overflow-hidden leading-none ${className}`}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-36 sm:h-48"
          style={{
            background:
              "linear-gradient(180deg, rgba(26,92,158,0) 0%, rgba(71,136,199,0.28) 38%, rgba(186,230,253,0.44) 72%, rgba(255,255,255,0.92) 96%, #ffffff 100%)",
          }}
        />
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="relative block w-full h-28 sm:h-36 md:h-44"
        >
          <defs>
            <linearGradient id={gradRearId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#124E8D" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#7DD3FC" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.90" />
            </linearGradient>
            <linearGradient id={gradFrontId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.34" />
              <stop offset="48%" stopColor="#E0F2FE" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.98" />
            </linearGradient>
          </defs>
          <path
            d="M0,92 C230,22 460,152 720,122 C960,94 1140,26 1440,86 L1440,200 L0,200 Z"
            fill={`url(#${gradRearId})`}
          />
          <path
            d="M0,124 C250,156 490,46 740,76 C980,104 1170,152 1440,82 L1440,200 L0,200 Z"
            fill={`url(#${gradFrontId})`}
          />
          <path
            d="M0,156 C320,168 640,136 920,148 C1180,160 1310,142 1440,130 L1440,200 L0,200 Z"
            fill={targetFill}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 ${
        edge === "top" ? "top-0 rotate-180" : "bottom-0"
      } z-10 overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="relative block w-full h-24 sm:h-32 md:h-40"
      >
        <defs>
          <linearGradient id={gradRearId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#005B9E" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id={gradFrontId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.90" />
          </linearGradient>
        </defs>

        {/* Layer 1: Rear translucent sea-blue swell + crisp horizon crest */}
        <path
          d="M0,96 C200,14 420,142 680,120 C920,100 1080,18 1440,84 L1440,180 L0,180 Z"
          fill={`url(#${gradRearId})`}
        />
        <path
          d="M0,96 C200,14 420,142 680,120 C920,100 1080,18 1440,84"
          fill="none"
          stroke="#7DD3FC"
          strokeWidth="1.75"
          strokeOpacity="0.78"
        />

        {/* Layer 2: Phase-shifted tide crest intersecting Layer 1 */}
        <path
          d="M0,128 C220,152 440,38 680,62 C920,86 1120,144 1440,72 L1440,180 L0,180 Z"
          fill={tone === "light-to-dark" ? "rgba(11,31,58,0.45)" : `url(#${gradFrontId})`}
        />
        <path
          d="M0,128 C220,152 440,38 680,62 C920,86 1120,144 1440,72"
          fill="none"
          stroke={tone === "light-to-dark" ? "#38BDF8" : "#FFFFFF"}
          strokeWidth="2"
          strokeOpacity={tone === "light-to-dark" ? "0.42" : "0.92"}
        />

        {/* Layer 3: Seamless anchor skirt into neighboring surface fill */}
        <path
          d="M0,154 C300,164 620,136 900,146 C1160,156 1300,140 1440,126 L1440,180 L0,180 Z"
          fill={targetFill}
        />
      </svg>
    </div>
  );
}

/**
 * Subtle ambient silk wave curve layered behind content sections for gentle depth.
 */
export function SilkRibbonBackdrop({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 w-full h-full z-0 ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <defs>
        <linearGradient id={`silk-a-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#005B9E" stopOpacity="0.14" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#D95B00" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`silk-stroke-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#005B9E" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#D95B00" stopOpacity="0.24" />
        </linearGradient>
      </defs>
      <path
        d="M-80,180 C280,55 580,340 980,210 C1230,128 1390,235 1520,295 L1520,390 C1240,285 940,260 560,360 C230,445 30,275 -80,245 Z"
        fill={`url(#silk-a-${uid})`}
      />
      <path
        d="M-80,180 C280,55 580,340 980,210 C1230,128 1390,235 1520,295"
        fill="none"
        stroke={`url(#silk-stroke-${uid})`}
        strokeWidth="1.5"
      />
    </svg>
  );
}
