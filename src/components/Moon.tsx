"use client";

import { useId } from "react";

type MoonProps = {
  size: number | "fluid";
  className?: string;
  decorative?: boolean;
};

export default function Moon({
  size,
  className = "",
  decorative = true,
}: MoonProps) {
  const id = useId().replace(/:/g, "");
  const maskId = `moon-mask-${id}`;
  const gradientId = `moon-gradient-${id}`;
  const glowId = `moon-glow-${id}`;

  return (
    <span
      className={`moon ${className}`.trim()}
      style={
        size === "fluid"
          ? { width: "100%", height: "100%" }
          : { width: size, height: size }
      }
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Glowing crescent moon"}
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff6a2b" />
            <stop offset="42%" stopColor="#ffb08a" />
            <stop offset="100%" stopColor="#fff8f0" />
          </linearGradient>

          <filter
            id={glowId}
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="wide" />
            <feComponentTransfer in="wide" result="softGlow">
              <feFuncA type="linear" slope="0.4" />
            </feComponentTransfer>
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="tight" />
            <feMerge>
              <feMergeNode in="softGlow" />
              <feMergeNode in="tight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="200"
            height="200"
          >
            <rect width="200" height="200" fill="white" />
            <circle cx="126" cy="76" r="88" fill="black" />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`} filter={`url(#${glowId})`}>
          <circle cx="100" cy="100" r="88" fill={`url(#${gradientId})`} />
        </g>
        <g mask={`url(#${maskId})`}>
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1"
          />
        </g>
      </svg>
    </span>
  );
}
