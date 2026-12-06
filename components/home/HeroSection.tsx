"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

// ─── Live Yield Ticker ───────────────────────────────────────────────────────

const TICKER_ITEMS = [
  { label: "BTA 13W", yield: "5.85%", change: "+0.12%", up: true },
  { label: "BTA 26W", yield: "6.20%", change: "+0.08%", up: true },
  { label: "BTA 52W", yield: "6.75%", change: "-0.05%", up: false },
  { label: "OTA 2Y", yield: "7.40%", change: "+0.15%", up: true },
  { label: "OTA 3Y", yield: "7.80%", change: "+0.20%", up: true },
  { label: "OTA 5Y", yield: "8.25%", change: "-0.03%", up: false },
  { label: "OTA 7Y", yield: "8.60%", change: "+0.10%", up: true },
];

function LiveYieldTicker() {
  // Duplicate for seamless scroll
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="w-full overflow-hidden border-y border-emerald-200/60 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 py-2.5">
      <div className="flex gap-0 animate-[ticker_28s_linear_infinite]">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-6 shrink-0 border-r border-emerald-200/50 dark:border-emerald-800/40 last:border-r-0"
          >
            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
              {item.label}
            </span>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
              {item.yield}
            </span>
            <span
              className={`text-[10px] font-medium whitespace-nowrap ${item.up
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-500 dark:text-red-400"
                }`}
            >
              {item.up ? "▲" : "▼"} {item.change}
            </span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

// ─── Yield Calculator Widget ─────────────────────────────────────────────────

const MATURITY_OPTIONS = [
  { label: "13 Weeks (BTA)", weeks: 13, rate: 0.0585 },
  { label: "26 Weeks (BTA)", weeks: 26, rate: 0.0620 },
  { label: "52 Weeks (BTA)", weeks: 52, rate: 0.0675 },
  { label: "2 Years (OTA)", weeks: 104, rate: 0.0740 },
  { label: "3 Years (OTA)", weeks: 156, rate: 0.0780 },
  { label: "5 Years (OTA)", weeks: 260, rate: 0.0825 },
];

function YieldCalculatorWidget() {
  const [principal, setPrincipal] = useState(500000);
  const [maturityIdx, setMaturityIdx] = useState(0);

  const selected = MATURITY_OPTIONS[maturityIdx];
  const years = selected.weeks / 52;
  const interest = principal * selected.rate * years;
  const total = principal + interest;

  const fmt = (n: number) =>
    n.toLocaleString("fr-CM", { style: "currency", currency: "XAF", maximumFractionDigits: 0 });

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-800/60 md-card p-6 w-full max-w-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
          <svg className="h-4 w-4 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>
        <h3 className="text-sm font-bold text-neutral-900 dark:text-white">Yield Estimator</h3>
        <span className="ml-auto text-[10px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800/60">
          INDICATIVE
        </span>
      </div>

      <div className="space-y-4">
        {/* Principal */}
        <div>
          <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">
            Investment Amount (FCFA)
          </label>
          <input
            type="number"
            min={100000}
            step={50000}
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
            className="w-full md-input text-sm font-medium text-neutral-900 dark:text-white"
          />
          <input
            type="range"
            min={100000}
            max={10000000}
            step={50000}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full mt-2 accent-emerald-600"
          />
          <div className="flex justify-between text-[10px] text-neutral-400 mt-0.5">
            <span>100K</span><span>10M FCFA</span>
          </div>
        </div>

        {/* Maturity */}
        <div>
          <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">
            Maturity
          </label>
          <select
            value={maturityIdx}
            onChange={(e) => setMaturityIdx(Number(e.target.value))}
            className="w-full md-input text-sm font-medium text-neutral-900 dark:text-white"
          >
            {MATURITY_OPTIONS.map((opt, i) => (
              <option key={i} value={i}>
                {opt.label} — {(opt.rate * 100).toFixed(2)}%
              </option>
            ))}
          </select>
        </div>

        {/* Result */}
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 p-4 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-neutral-500 dark:text-neutral-400">Interest earned</span>
            <span className="font-medium text-emerald-700 dark:text-emerald-400">{fmt(interest)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-neutral-500 dark:text-neutral-400">Rate</span>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">{(selected.rate * 100).toFixed(2)}% p.a.</span>
          </div>
          <div className="pt-2 border-t border-emerald-200/60 dark:border-emerald-800/60 flex justify-between">
            <span className="text-sm font-bold text-neutral-900 dark:text-white">Total at maturity</span>
            <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{fmt(total)}</span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[10px] text-neutral-400 dark:text-neutral-500 leading-snug">
        Estimates are illustrative only. Actual yields are set at auction by the BEAC/Ministry of Finance.
      </p>
    </div>
  );
}

// ─── SVT Partner Badges ───────────────────────────────────────────────────────

const SVT_PARTNERS = [
  { abbr: "SCB", name: "Société Commerciale de Banque", color: "bg-blue-600" },
  { abbr: "SG", name: "Société Générale Cameroun", color: "bg-red-600" },
  { abbr: "ECO", name: "Ecobank Cameroun", color: "bg-teal-600" },
  { abbr: "UBC", name: "United Bank for Africa", color: "bg-orange-600" },
  { abbr: "CCA", name: "Crédit Communautaire d'Afrique", color: "bg-indigo-600" },
];

function SVTPartnerBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2 mt-4">
      <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium shrink-0">Custody by:</span>
      {SVT_PARTNERS.map((p) => (
        <div
          key={p.abbr}
          title={p.name}
          className={`${p.color} text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm`}
        >
          {p.abbr}
        </div>
      ))}
    </div>
  );
}

// ─── Platform Value Propositions ──────────────────────────────────────────────

const VALUE_PROPS = [
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Sovereign-Backed Security",
    desc: "Every security is issued by the Republic of Cameroon and guaranteed by the state — the safest issuer in the CEMAC zone.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: "SVT Bank Custody",
    desc: "Your securities are held in custody by accredited primary dealer (SVT) banks — regulated, insured, and audited.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Predictable Payouts",
    desc: "Fixed coupon schedules and defined maturities mean you always know exactly when and how much you'll receive.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Retail Access",
    desc: "Historically reserved for institutions, Cameroonian treasury securities are now accessible to individual investors through Tresor.",
  },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading">
      {/* Live Yield Ticker */}
      <LiveYieldTicker />

      {/* Main Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium uppercase tracking-wider mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Now accepting interest expressions
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.1]"
            >
              Invest in{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                Cameroon&rsquo;s
              </span>{" "}
              sovereign treasury securities
            </h1>

            <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-lg">
              Access <strong>Bons du Trésor (BTA)</strong> and{" "}
              <strong>Obligations du Trésor (OTA)</strong> — government-issued,
              SVT-bank-custodied, and fully BEAC-regulated fixed-income
              instruments. Yields from{" "}
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                5.85% to 8.60% p.a.
              </span>
            </p>

            <SVTPartnerBadges />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/waitlist"
                className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-all active:scale-95 ripple hover:shadow-md-1"
              >
                Join the Waitlist
                <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/academy#securities"
                className="inline-flex items-center justify-center rounded-full border border-outline bg-transparent px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/8 transition-all ripple"
              >
                Explore Securities
              </Link>
            </div>

            {/* Trust signals */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {[
                { icon: "🏛️", label: "Ministry of Finance issued" },
                { icon: "🔒", label: "BEAC regulated" },
                { icon: "✅", label: "SVT bank custody" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Yield Calculator Widget */}
          <div className="flex justify-center lg:justify-end">
            <YieldCalculatorWidget />
          </div>
        </div>
      </div>

      {/* Platform Value Propositions */}
      <div className="bg-surface-container-low/50 border-t border-outline-variant/50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-10">
            Why Tresor
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PROPS.map((vp) => (
              <div
                key={vp.title}
                className="flex flex-col gap-3 p-5 rounded-2xl md-card border border-outline-variant/50 hover:border-emerald-300/60 dark:hover:border-emerald-700/60 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  {vp.icon}
                </div>
                <h3 className="text-sm font-medium text-neutral-900 dark:text-white">
                  {vp.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {vp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
