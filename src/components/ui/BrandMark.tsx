import * as React from "react";
import { cn } from "./utils";

export function BrandMark({ className }: { className?: string }) {
  const id = React.useId();
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("brand-mark-svg h-9 w-9 shrink-0 overflow-visible", className)}
    >
      <defs>
        <linearGradient
          id={`${id}-bg`}
          x1="0"
          x2="1"
          y1="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#ffffff" stopOpacity=".42" />
          <stop offset=".34" stopColor="#2a2f3a" stopOpacity=".88" />
          <stop offset=".75" stopColor="#0b0c10" stopOpacity=".96" />
          <stop offset="1" stopColor="#7c879b" stopOpacity=".68" />
        </linearGradient>
        <linearGradient
          id={`${id}-rim`}
          x1="0"
          x2="1"
          y1="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#ffffff" />
          <stop offset=".29" stopColor="#cbd5e1" stopOpacity=".72" />
          <stop offset=".62" stopColor="#475569" stopOpacity=".46" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient
          id={`${id}-rib`}
          x1="0"
          x2="1"
          y1="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#ffffff" />
          <stop offset=".24" stopColor="#e5eaf2" />
          <stop offset=".5" stopColor="#a8b3c4" />
          <stop offset=".66" stopColor="#6b7280" />
          <stop offset="1" stopColor="#f1f5f9" />
        </linearGradient>
        <radialGradient id={`${id}-node`} cx=".35" cy=".29" r=".76">
          <stop stopColor="#ffffff" />
          <stop offset=".48" stopColor="#dbeafe" />
          <stop offset="1" stopColor="#60a5fa" />
        </radialGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="18"
        fill={`url(#${id}-bg)`}
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.25"
      />
      <path
        d="M7.1 22c0-8.5 6-14.9 14.7-14.9h20.5c5.8 0 10 2.4 12.7 6.3"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".48"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M56.5 43.4c0 8.2-5.8 13.2-14 13.2H23.3"
        fill="none"
        stroke="#93c5fd"
        strokeOpacity=".38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M41.4 21H25.1a6.05 6.05 0 0 0 0 12.1h13.3a6.1 6.1 0 0 1 0 12.2H22.6M33 33.3l7.8-7.8"
        fill="none"
        stroke="#050608"
        strokeOpacity=".82"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(0 1.4)"
      />
      <path
        d="M41.4 21H25.1a6.05 6.05 0 0 0 0 12.1h13.3a6.1 6.1 0 0 1 0 12.2H22.6M33 33.3l7.8-7.8"
        fill="none"
        stroke={`url(#${id}-rib)`}
        strokeWidth="5.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36.9 19.5H25.4a7 7 0 0 0-5.6 2.7m9.5 9.4h9a7.5 7.5 0 0 1 5.3 2"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".8"
        strokeWidth=".92"
        strokeLinecap="round"
      />
      <g fill={`url(#${id}-node)`} stroke="#e0f2fe" strokeWidth=".68">
        <circle cx="43" cy="21" r="3.3" />
        <circle cx="21.4" cy="45.3" r="3.15" />
      </g>
    </svg>
  );
}

export function SleepingCatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-5 w-5 shrink-0", className)}
    >
      <path d="M3.5 18.5h17" />
      <path d="M6.2 18.5c-.5-3.2 1.3-6 4.7-6h3.2c2.5 0 4.2 1.4 4.2 3.8 0 1.2-.5 2.2-1.4 2.2" />
      <path d="M7.5 13.4 6.6 9.8l3.1 1.7m2.8-.2 2.9-1.5-.8 3.3" />
      <path d="M8.8 14.5c.6.4 1.2.4 1.8 0m2.4 0c.6.4 1.2.4 1.8 0" strokeWidth="1.35" />
      <path d="M16.6 7.5h2.4l-2.4 2.6h2.4" strokeWidth="1.25" opacity=".7" />
    </svg>
  );
}
