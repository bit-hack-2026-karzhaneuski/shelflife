import * as React from "react";

export function HeroFlowArt() {
  const id = React.useId();
  return (
    <div className="relative grid place-items-center">
      <svg className="repo-flow-art" viewBox="0 0 490 304" focusable="false" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-window`} x2="1" y2="1">
            <stop stopColor="#252a35" />
            <stop offset="1" stopColor="#0b0d12" />
          </linearGradient>
          <linearGradient id={`${id}-border`} x2="1" y2="1">
            <stop stopColor="#ffffff" stopOpacity=".78" />
            <stop offset="1" stopColor="#64748b" stopOpacity=".48" />
          </linearGradient>
          <linearGradient id={`${id}-uses`} x2="1" y2="0">
            <stop stopColor="#ffffff" stopOpacity=".88" />
            <stop offset="1" stopColor="#94a3b8" stopOpacity=".72" />
          </linearGradient>
          <linearGradient id={`${id}-pulse`} x2="1" y2="0">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#93c5fd" />
          </linearGradient>
          <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#ffffff" stopOpacity="0" />
            <stop offset=".45" stopColor="#dbeafe" stopOpacity=".44" />
            <stop offset=".55" stopColor="#ffffff" stopOpacity=".76" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${id}-halo`} cx=".5" cy=".5" r=".5">
            <stop stopColor="#ffffff" stopOpacity=".16" />
            <stop offset=".52" stopColor="#93c5fd" stopOpacity=".07" />
            <stop offset="1" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-blur`} x="-30%" y="-80%" width="160%" height="260%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
          <clipPath id={`${id}-lenses`}>
            <ellipse cx="106.9" cy="86" rx="19.2" ry="14.5" transform="rotate(-3 106.9 86)" />
            <ellipse cx="155.7" cy="85.2" rx="19.2" ry="14.5" transform="rotate(3 155.7 85.2)" />
          </clipPath>
        </defs>

        <path
          d="M36 68h186m-176 210h172M458 70v168"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1"
          opacity=".12"
          strokeDasharray="2 7"
        />

        <path
          d="M218 217h52m0 0h22c28 0 38-147 64-147h16m-102 147h22c28 0 38-63 64-63h16m-102 63h22c28 0 38 21 64 21h16"
          fill="none"
          stroke={`url(#${id}-uses)`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          className="flow-pulse"
          d="M218 217h74c28 0 38-147 64-147h16"
          fill="none"
          stroke={`url(#${id}-pulse)`}
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle cx="130" cy="94" r="88" fill={`url(#${id}-halo)`} />

        <rect
          x="42"
          y="164"
          width="176"
          height="106"
          rx="16"
          fill="#000000"
          opacity=".62"
          transform="translate(0 6)"
        />
        <rect
          x="42"
          y="164"
          width="176"
          height="106"
          rx="16"
          fill={`url(#${id}-window)`}
          stroke={`url(#${id}-border)`}
          strokeWidth="1.25"
        />
        <path
          d="M56 165.2h148"
          fill="none"
          stroke="#ffffff"
          strokeOpacity=".38"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path d="M42 188h176" fill="none" stroke="#ffffff" strokeOpacity=".16" />
        <g fill="#e2e8f0">
          <circle cx="192" cy="176" r="2" opacity=".28" />
          <circle cx="199.5" cy="176" r="2" opacity=".52" />
          <circle cx="207" cy="176" r="2" />
        </g>

        <g
          fill="none"
          stroke="#f8fafc"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m72 212-7 7 7 7m12-14 7 7-7 7m-2-17-7 20" />
          <path d="M108 207h26m8 0h28m-62 12h56m-56 12h18m8 0h24" opacity=".6" />
          <path d="M68 246h28m8 0h22" opacity=".25" />
        </g>

        <g filter={`url(#${id}-blur)`} opacity=".55">
          <ellipse cx="90" cy="173" rx="18" ry="4.5" fill="#000000" />
          <ellipse cx="171" cy="173" rx="18" ry="4.5" fill="#000000" />
        </g>

        <g className="cat-mascot">
          <image
            x="50"
            y="6.3"
            width="160"
            height="168"
            preserveAspectRatio="xMidYMid meet"
            href="/assets/cats/cat-mascot.webp"
          />
          <g clipPath={`url(#${id}-lenses)`}>
            <rect
              className="cat-lens-sheen"
              x="80"
              y="66"
              width="38"
              height="44"
              transform="skewX(-22)"
              fill={`url(#${id}-sheen)`}
            />
          </g>
        </g>

        <circle cx="218" cy="217" r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1" />
        <circle cx="270" cy="217" r="4.3" fill="#0f1218" stroke="#dbeafe" strokeWidth="1.6" />

        <g className="flow-node flow-node--1" fill="none" stroke="#bfdbfe" strokeWidth="1.25">
          <rect width="63" height="51" rx="13" fill="#131a26" strokeOpacity=".68" />
          <svg
            x="18"
            y="12"
            width="27"
            height="27"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3.3" y="5" width="17.4" height="15.7" rx="2.25" />
            <path d="M3.3 9.5h17.4" />
            <path d="M7.5 3.1v4M16.5 3.1v4" />
            <path d="m8.7 14.7 2.2 2.2 4.5-4.5" />
          </svg>
        </g>
        <g className="flow-node flow-node--2" fill="none" stroke="#ddd6fe" strokeWidth="1.25">
          <rect width="63" height="51" rx="13" fill="#181624" strokeOpacity=".68" />
          <svg
            x="18"
            y="12"
            width="27"
            height="27"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 11.6a8.3 8.3 0 1 0-3.1 7.3m.6-5.3 2.5 2.4 2.2-2.6" />
            <path d="M11.6 7.8v4.4l3.5 1.15" />
            <circle cx="11.6" cy="12.2" r=".55" fill="currentColor" stroke="none" />
          </svg>
        </g>
        <g className="flow-node flow-node--3" fill="none" stroke="#a7f3d0" strokeWidth="1.25">
          <rect width="63" height="51" rx="13" fill="#111e1b" strokeOpacity=".68" />
          <svg
            x="18"
            y="12"
            width="27"
            height="27"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="8.85" cy="8" r="3.15" />
            <path d="M2.8 19.8v-1a5.8 5.8 0 0 1 5.8-5.8h.55a5.85 5.85 0 0 1 5.85 5.8v1" />
            <path d="M15.9 5a3 3 0 0 1 0 6m2.05 2.28a5.2 5.2 0 0 1 3.2 4.8v1.7" />
          </svg>
        </g>
        <circle cx="372" cy="70" r="2.55" fill="#bfdbfe" />
        <circle cx="372" cy="154" r="2.55" fill="#ddd6fe" />
        <circle cx="372" cy="238" r="2.55" fill="#a7f3d0" />
      </svg>
    </div>
  );
}
