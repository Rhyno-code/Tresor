import React from "react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

type Instrument = {
  id: string;
  abbr: string;
  fullName: string;
  fullNameFr: string;
  type: "Short-term" | "Long-term";
  accentColor: string;
  bgColor: string;
  borderColor: string;
  tagColor: string;
  maturities: string;
  typicalYield: string;
  coupon: string;
  minimumFace: string;
  settlement: string;
  liquidity: string;
  riskProfile: string;
  features: string[];
  bestFor: string;
};

const INSTRUMENTS: Instrument[] = [
  {
    id: "bta",
    abbr: "BTA",
    fullName: "Assimilable Treasury Bills",
    fullNameFr: "Bons du Trésor Assimilables",
    type: "Short-term",
    accentColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    tagColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300",
    maturities: "13 weeks · 26 weeks · 52 weeks",
    typicalYield: "5.85% – 6.75% p.a.",
    coupon: "Discount (zero-coupon)",
    minimumFace: "1,000,000 FCFA",
    settlement: "T+2 via BEAC",
    liquidity: "Moderate (secondary OTC)",
    riskProfile: "Very Low",
    features: [
      "Issued at a discount to face value",
      "No periodic coupon — full face value at maturity",
      "Shorter duration = lower interest-rate sensitivity",
      "Ideal for liquidity management",
      "Auctioned bi-weekly by BEAC",
    ],
    bestFor: "Capital preservation, short-term cash deployment",
  },
  {
    id: "ota",
    abbr: "OTA",
    fullName: "Assimilable Treasury Bonds",
    fullNameFr: "Obligations du Trésor Assimilables",
    type: "Long-term",
    accentColor: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-200 dark:border-blue-800",
    tagColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300",
    maturities: "2 years · 3 years · 5 years · 7 years",
    typicalYield: "7.40% – 8.60% p.a.",
    coupon: "Fixed semi-annual coupon",
    minimumFace: "1,000,000 FCFA",
    settlement: "T+2 via BEAC",
    liquidity: "Low-to-Moderate (OTC market)",
    riskProfile: "Low",
    features: [
      "Fixed periodic coupon paid every 6 months",
      "Principal repaid in full at maturity",
      "Higher yields vs. BTA due to duration",
      "Sovereign issuer = no default risk premium",
      "Auctioned monthly by BEAC",
    ],
    bestFor: "Income generation, long-term wealth preservation",
  },
];

// ─── Comparison Table Row ─────────────────────────────────────────────────────

const COMPARE_ROWS: { label: string; bta: string; ota: string }[] = [
  { label: "Instrument type",    bta: "Bill (discount)",       ota: "Bond (coupon)" },
  { label: "Typical maturities", bta: "13W / 26W / 52W",      ota: "2Y / 3Y / 5Y / 7Y" },
  { label: "Yield range",        bta: "5.85% – 6.75% p.a.",   ota: "7.40% – 8.60% p.a." },
  { label: "Coupon structure",   bta: "Zero-coupon (discount)",ota: "Fixed semi-annual" },
  { label: "Principal return",   bta: "At maturity",          ota: "At maturity" },
  { label: "Interest-rate risk", bta: "Low (short duration)",  ota: "Moderate (longer duration)" },
  { label: "Auction frequency",  bta: "Bi-weekly",            ota: "Monthly" },
  { label: "Minimum face",       bta: "1,000,000 FCFA",       ota: "1,000,000 FCFA" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function SecuritiesOverview() {
  return (
    <section
      id="securities"
      aria-labelledby="securities-heading"
      className="py-20 bg-surface-container-low/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 mb-4">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            Securities Overview
          </span>
          <h2
            id="securities-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
          >
            BTA vs. OTA — Know Your Instrument
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Cameroon's Ministry of Finance issues two classes of sovereign
            securities through BEAC-managed auctions. Each is designed for a
            different investment horizon and income need.
          </p>
        </div>

        {/* Instrument Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {INSTRUMENTS.map((inst) => (
            <div
              key={inst.id}
              className={`rounded-2xl border-2 ${inst.borderColor} ${inst.bgColor} p-7 flex flex-col gap-5`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-3xl font-bold tracking-tight ${inst.accentColor}`}>
                      {inst.abbr}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${inst.tagColor}`}>
                      {inst.type}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                    {inst.fullNameFr}
                  </p>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500">
                    ({inst.fullName})
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-lg font-bold ${inst.accentColor}`}>
                    {inst.typicalYield}
                  </p>
                  <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-medium">
                    indicative yield
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Maturities", value: inst.maturities },
                  { label: "Coupon", value: inst.coupon },
                  { label: "Min. face value", value: inst.minimumFace },
                  { label: "Risk profile", value: inst.riskProfile },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/60 dark:bg-neutral-900/50 rounded-xl px-3 py-2.5">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500 mb-0.5">
                      {stat.label}
                    </p>
                    <p className="text-xs font-medium text-neutral-900 dark:text-white leading-snug">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Features List */}
              <ul className="space-y-1.5">
                {inst.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                    <svg className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${inst.accentColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Best For */}
              <div className="mt-auto pt-4 border-t border-neutral-200/60 dark:border-neutral-700/40">
                <p className="text-[10px] font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500 mb-1">
                  Best for
                </p>
                <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  {inst.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Side-by-Side Comparison Table */}
        <div className="rounded-2xl border border-outline-variant/50 overflow-hidden shadow-sm">
          <div className="grid grid-cols-[1fr_1fr_1fr] bg-neutral-50 dark:bg-neutral-900 border-b border-outline-variant/50">
            <div className="px-5 py-3.5">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                Feature
              </span>
            </div>
            <div className="px-5 py-3.5 border-l border-outline-variant/50">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                BTA
              </span>
            </div>
            <div className="px-5 py-3.5 border-l border-outline-variant/50">
              <span className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest">
                OTA
              </span>
            </div>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {COMPARE_ROWS.map((row, idx) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1fr_1fr_1fr] ${
                  idx % 2 === 0
                    ? "bg-white dark:bg-neutral-950"
                    : "bg-neutral-50/50 dark:bg-neutral-900/40"
                }`}
              >
                <div className="px-5 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {row.label}
                </div>
                <div className="px-5 py-3 text-xs font-medium text-neutral-900 dark:text-white border-l border-neutral-100 dark:border-neutral-800">
                  {row.bta}
                </div>
                <div className="px-5 py-3 text-xs font-medium text-neutral-900 dark:text-white border-l border-neutral-100 dark:border-neutral-800">
                  {row.ota}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/academy#securities"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Explore the full Securities breakdown
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
