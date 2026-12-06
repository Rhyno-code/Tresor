"use client";

import { useState } from "react";

// Precomputed spherical grid paths inside viewBox="0 0 1440 900"
// Sphere limb: circle centered at (720, 1425) with radius R = 1405 (apex at y = 20)
const GLOBE_CX = 720;
const GLOBE_CY = 1425;
const GLOBE_R = 1405;

// Foreshortened latitude arcs (closer together near the horizon limb, wider below)
const LATITUDE_OFFSETS = [38, 88, 152, 232, 328, 442, 574, 724];

// Longitude fan angles (degrees from central meridian)
const LONGITUDE_ANGLES = [-48, -36, -25, -15, -7, 0, 7, 15, 25, 36, 48];

function buildMeridianPath(angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  // Start right on the sphere's upper limb at angle `rad`
  const x0 = GLOBE_CX + GLOBE_R * Math.sin(rad);
  const y0 = GLOBE_CY - GLOBE_R * Math.cos(rad);

  // Curve outward with spherical perspective as it descends
  const xMid = GLOBE_CX + GLOBE_R * 1.18 * Math.sin(rad);
  const yMid = y0 + 430;

  const xEnd = GLOBE_CX + GLOBE_R * 1.42 * Math.sin(rad);
  const yEnd = 960;

  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${xMid.toFixed(1)} ${yMid.toFixed(1)} ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}`;
}

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="relative flex-1 w-full flex flex-col items-center justify-center overflow-hidden px-4 py-16 sm:py-24 select-none">
      {/* ── Background Horizon Sky + Curved Wireframe Globe (M3 Light & Dark) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Contrasting upper sky behind the planet limb (switches via --wl-sky-gradient) */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{ background: "var(--wl-sky-gradient)" }}
        />

        {/* SVG Globe + Emerald Horizon Corona + Spherical Grid */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          <defs>
            {/* Emerald atmospheric glow radiating along the curved horizon */}
            <radialGradient
              id="horizon-corona"
              cx="720"
              cy="1425"
              r="1465"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0.935"
                style={{ stopColor: "var(--wl-corona-1)", stopOpacity: 0 }}
              />
              <stop
                offset="0.955"
                style={{ stopColor: "var(--wl-corona-2)", stopOpacity: 0.38 }}
              />
              <stop
                offset="0.962"
                style={{ stopColor: "var(--wl-corona-3)", stopOpacity: 0.7 }}
              />
              <stop
                offset="0.972"
                style={{ stopColor: "var(--wl-corona-4)", stopOpacity: 0.6 }}
              />
              <stop
                offset="1"
                style={{ stopColor: "var(--wl-corona-5)", stopOpacity: 0 }}
              />
            </radialGradient>

            {/* Tonal M3 surface fill for the globe interior (switches Light <-> Dark) */}
            <radialGradient
              id="globe-surface"
              cx="720"
              cy="120"
              r="920"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" style={{ stopColor: "var(--wl-globe-top)" }} />
              <stop offset="40%" style={{ stopColor: "var(--wl-globe-mid)" }} />
              <stop offset="100%" style={{ stopColor: "var(--wl-globe-bot)" }} />
            </radialGradient>

            {/* Fade the grid gently toward the bottom so the social proof breathes */}
            <linearGradient
              id="grid-fade"
              x1="720"
              y1="20"
              x2="720"
              y2="860"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                style={{ stopColor: "var(--wl-grid-top)", stopOpacity: 0.25 }}
              />
              <stop
                offset="55%"
                style={{ stopColor: "var(--wl-grid-mid)", stopOpacity: 0.15 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "var(--wl-grid-mid)", stopOpacity: 0.03 }}
              />
            </linearGradient>

            <clipPath id="globe-clip">
              <circle cx={GLOBE_CX} cy={GLOBE_CY} r={GLOBE_R} />
            </clipPath>
          </defs>

          {/* Atmospheric emerald rim glow */}
          <circle cx={GLOBE_CX} cy={GLOBE_CY} r={1465} fill="url(#horizon-corona)" />

          {/* Main planet body */}
          <circle cx={GLOBE_CX} cy={GLOBE_CY} r={GLOBE_R} fill="url(#globe-surface)" />

          {/* Clipped spherical latitude & longitude wireframe */}
          <g clipPath="url(#globe-clip)" stroke="url(#grid-fade)" strokeWidth="1">
            {/* Latitude circles concentric with the curved horizon */}
            {LATITUDE_OFFSETS.map((offset) => (
              <circle
                key={`lat-${offset}`}
                cx={GLOBE_CX}
                cy={GLOBE_CY + offset * 0.35}
                r={GLOBE_R - offset}
              />
            ))}

            {/* Longitude meridians fanning across the dome */}
            {LONGITUDE_ANGLES.map((deg) => (
              <path key={`lon-${deg}`} d={buildMeridianPath(deg)} />
            ))}
          </g>

          {/* Crisp luminous rim highlight on the planet limb */}
          <circle
            cx={GLOBE_CX}
            cy={GLOBE_CY}
            r={GLOBE_R}
            style={{ stroke: "var(--wl-rim)" }}
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* ── Centered Foreground Content ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center select-text">
        {/* Top Sparkle Eyebrow Pill */}
        <div className="md-card inline-flex items-center gap-2 rounded-full border border-primary/25 px-4 py-1.5 shadow-[0_0_24px_rgba(0,108,76,0.12)] dark:shadow-[0_0_28px_rgba(108,219,172,0.16)]">
          <svg
            className="h-3.5 w-3.5 text-primary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4" />
            <path d="M22 5h-4" />
          </svg>
          <span className="text-xs font-medium tracking-wide text-on-surface">
            Priority BEAC Treasury Access
          </span>
        </div>

        {/* Two-Line Display Headline */}
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-on-surface leading-[1.12]">
          Fortune favors those who
          <br className="hidden sm:inline" /> are patient.
        </h1>

        {/* Centered Subtitle */}
        <p className="mt-5 max-w-xl text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Get early access to Cameroonian BTA &amp; OTA sovereign allocations through
          accredited SVT dealer banks — no institutional hurdles required.
        </p>

        {/* Single-Pill Frosted Email Bar (or Confirmation Pill) */}
        <div className="mt-10 w-full max-w-lg">
          {submitted ? (
            <div
              role="status"
              className="md-card flex flex-col sm:flex-row items-center justify-between gap-3 rounded-3xl sm:rounded-full border border-primary/30 px-5 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-on-surface">
                    You&apos;re on the priority list!
                  </p>
                  <p className="text-xs text-on-surface-variant truncate max-w-[240px] sm:max-w-[260px]">
                    We&apos;ll notify {email} before the next auction opens.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail("");
                }}
                className="ripple shrink-0 rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
              >
                Change email
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubmitted(true);
              }}
              className="md-card flex items-center gap-2 rounded-full border border-outline-variant/80 p-1.5 pl-4 transition-all focus-within:border-primary focus-within:shadow-[0_0_0_3px_rgba(0,108,76,0.14)] dark:focus-within:shadow-[0_0_0_3px_rgba(108,219,172,0.2)]"
            >
              {/* Starburst / Ray Icon */}
              <svg
                className="h-5 w-5 shrink-0 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="12" y1="2" x2="12" y2="6.5" />
                <line x1="12" y1="17.5" x2="12" y2="22" />
                <line x1="2" y1="12" x2="6.5" y2="12" />
                <line x1="17.5" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="8.11" y2="8.11" />
                <line x1="15.89" y1="15.89" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="15.89" y2="8.11" />
                <line x1="8.11" y1="15.89" x2="4.93" y2="19.07" />
              </svg>

              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Drop your email for launch updates!"
                className="min-w-0 flex-1 bg-transparent px-1.5 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none"
              />

              <button
                type="submit"
                className="ripple inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
              >
                <span>Get Notified</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </form>
          )}
        </div>

        {/* Overlapping Silhouette Avatars + "Trusted by 1,000+ early investors" */}
        <div className="mt-10 flex items-center gap-3.5">
          <div className="flex -space-x-2.5" aria-hidden="true">
            {/* Avatar 1: Emerald primary container */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container ring-2 ring-primary/40 shadow-sm overflow-hidden">
              <svg className="h-8 w-8 translate-y-1 text-on-primary-container" viewBox="0 0 32 32" fill="currentColor">
                <circle cx="16" cy="11" r="5.5" />
                <path d="M6 29c0-5.5 4.5-9.5 10-9.5s10 4 10 9.5H6z" />
              </svg>
            </div>
            {/* Avatar 2: Secondary tonal container */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container ring-2 ring-primary/40 shadow-sm overflow-hidden">
              <svg className="h-8 w-8 translate-y-1 text-on-secondary-container" viewBox="0 0 32 32" fill="currentColor">
                <circle cx="16" cy="10.5" r="5" />
                <path d="M6.5 29c0-5.2 4.3-9 9.5-9s9.5 3.8 9.5 9h-19z" />
              </svg>
            </div>
            {/* Avatar 3: Tertiary tonal container */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container ring-2 ring-primary/40 shadow-sm overflow-hidden">
              <svg className="h-8 w-8 translate-y-1 text-on-tertiary-container" viewBox="0 0 32 32" fill="currentColor">
                <circle cx="16" cy="11" r="5.3" />
                <path d="M6 29c0-5.4 4.5-9.2 10-9.2s10 3.8 10 9.2H6z" />
              </svg>
            </div>
          </div>

          <div className="text-left leading-tight">
            <p className="text-xs sm:text-sm font-bold text-on-surface">
              Trusted by 1,000+
            </p>
            <p className="text-xs text-on-surface-variant">
              early investors
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
