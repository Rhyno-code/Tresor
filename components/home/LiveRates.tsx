"use client";

import React, { useState } from "react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

type RateEntry = {
  instrument: string;
  type: "BTA" | "OTA";
  maturity: string;
  yield: number;
  prevYield: number;
  volume: string;
  auctionDate: string;
  status: "Active" | "Upcoming" | "Closed";
};

const RATES: RateEntry[] = [
  { instrument: "BTA 13W", type: "BTA", maturity: "13 Weeks", yield: 5.85, prevYield: 5.73, volume: "12.4B FCFA", auctionDate: "2026-11-18", status: "Active" },
  { instrument: "BTA 26W", type: "BTA", maturity: "26 Weeks", yield: 6.20, prevYield: 6.12, volume: "8.1B FCFA",  auctionDate: "2026-11-18", status: "Active" },
  { instrument: "BTA 52W", type: "BTA", maturity: "52 Weeks", yield: 6.75, prevYield: 6.80, volume: "5.6B FCFA",  auctionDate: "2026-11-11", status: "Active" },
  { instrument: "OTA 2Y",  type: "OTA", maturity: "2 Years",  yield: 7.40, prevYield: 7.25, volume: "22.0B FCFA", auctionDate: "2026-11-05", status: "Active" },
  { instrument: "OTA 3Y",  type: "OTA", maturity: "3 Years",  yield: 7.80, prevYield: 7.80, volume: "18.5B FCFA", auctionDate: "2026-11-05", status: "Active" },
  { instrument: "OTA 5Y",  type: "OTA", maturity: "5 Years",  yield: 8.25, prevYield: 8.28, volume: "15.2B FCFA", auctionDate: "2026-10-29", status: "Active" },
  { instrument: "OTA 7Y",  type: "OTA", maturity: "7 Years",  yield: 8.60, prevYield: 8.50, volume: "10.8B FCFA", auctionDate: "2026-10-29", status: "Active" },
];

// Historical auction averages (last 6 months)
const HISTORICAL = [
  { month: "Jun", bta: 5.70, ota: 7.20 },
  { month: "Jul", bta: 5.75, ota: 7.30 },
  { month: "Aug", bta: 5.80, ota: 7.35 },
  { month: "Sep", bta: 5.78, ota: 7.38 },
  { month: "Oct", bta: 5.82, ota: 7.42 },
  { month: "Nov", bta: 5.93, ota: 7.60 },
];

// ─── Sparkline Chart (pure SVG) ───────────────────────────────────────────────

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const W = 80, H = 28, pad = 2;

  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (W - pad * 2);
    const y = H - pad - ((v - min) / range) * (H - pad * 2);
    return `${x},${y}`;
  });

  const pathD = `M ${pts.join(" L ")}`;
  const areaD = `M ${pts[0]} L ${pts.join(" L ")} L ${80 - pad},${H - pad} L ${pad},${H - pad} Z`;

  return (
    <svg width={W} height={H} className="shrink-0">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#grad-${color})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Historical Chart (SVG bar chart) ────────────────────────────────────────

function HistoricalChart() {
  const maxVal = 9;
  const W = 100, H = 80;

  return (
    <div>
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
          <span className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400">BTA avg.</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
          <span className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400">OTA avg.</span>
        </div>
      </div>
      <div className="flex items-end gap-2">
        {HISTORICAL.map((m) => (
          <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex items-end justify-center gap-0.5" style={{ height: 60 }}>
              {/* BTA bar */}
              <div
                className="flex-1 rounded-t-sm bg-emerald-400 dark:bg-emerald-600 opacity-80"
                style={{ height: `${(m.bta / maxVal) * 60}px` }}
                title={`BTA ${m.bta}%`}
              />
              {/* OTA bar */}
              <div
                className="flex-1 rounded-t-sm bg-blue-400 dark:bg-blue-600 opacity-80"
                style={{ height: `${(m.ota / maxVal) * 60}px` }}
                title={`OTA ${m.ota}%`}
              />
            </div>
            <span className="text-[9px] font-medium text-neutral-400 dark:text-neutral-500 uppercase">
              {m.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

type FilterType = "All" | "BTA" | "OTA";

export default function LiveRates() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered = filter === "All" ? RATES : RATES.filter((r) => r.type === filter);

  return (
    <section
      id="rates"
      aria-labelledby="rates-heading"
      className="py-20 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border border-amber-200/60 dark:border-amber-800/60 mb-3">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              Live Rates &amp; Yields
            </span>
            <h2
              id="rates-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
            >
              Active Treasury Auction Results
            </h2>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              Sourced from BEAC auction results. Last updated{" "}
              <span className="font-medium text-neutral-700 dark:text-neutral-300">
                Nov 18, 2026
              </span>
              . For illustration — not financial advice.
            </p>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-800 self-start sm:self-auto">
            {(["All", "BTA", "OTA"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  filter === f
                    ? "bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          {/* Rate Board Table */}
          <div className="rounded-2xl border border-outline-variant/50 overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-0 bg-neutral-50 dark:bg-neutral-900 border-b border-outline-variant/50 px-4 py-3">
              {["Instrument", "Yield", "Change", "Volume", "Trend"].map((h) => (
                <div key={h} className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                  {h}
                </div>
              ))}
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
              {filtered.map((r, idx) => {
                const delta = r.yield - r.prevYield;
                const up = delta >= 0;
                return (
                  <div
                    key={r.instrument}
                    className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-0 items-center px-4 py-3.5 ${
                      idx % 2 === 0
                        ? "bg-white dark:bg-neutral-950"
                        : "bg-neutral-50/40 dark:bg-neutral-900/30"
                    }`}
                  >
                    {/* Instrument */}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">
                        {r.instrument}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            r.type === "BTA"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
                          }`}
                        >
                          {r.type}
                        </span>
                        <span className="text-[10px] text-neutral-400 dark:text-neutral-500">
                          {r.maturity}
                        </span>
                      </div>
                    </div>

                    {/* Yield */}
                    <div>
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">
                        {r.yield.toFixed(2)}%
                      </span>
                    </div>

                    {/* Change */}
                    <div>
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                          up
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-500 dark:text-red-400"
                        }`}
                      >
                        {up ? "▲" : "▼"}{" "}
                        {Math.abs(delta).toFixed(2)}%
                      </span>
                    </div>

                    {/* Volume */}
                    <div>
                      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {r.volume}
                      </span>
                    </div>

                    {/* Sparkline Trend */}
                    <div>
                      <MiniSparkline
                        data={[r.prevYield * 0.98, r.prevYield, (r.prevYield + r.yield) / 2, r.yield]}
                        color={up ? "#10b981" : "#ef4444"}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Stats + Historical */}
          <div className="flex flex-col gap-5">
            {/* Summary Stats */}
            <div className="rounded-2xl border border-outline-variant/50 p-5 md-card">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">
                Market Summary
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Avg. BTA yield", value: "6.27%", sub: "13W–52W" },
                  { label: "Avg. OTA yield", value: "7.96%", sub: "2Y–7Y" },
                  { label: "Total vol. (Nov)", value: "92.6B FCFA", sub: "All instruments" },
                  { label: "Next BTA auction", value: "Dec 2, 2026", sub: "BEAC calendar" },
                  { label: "Next OTA auction", value: "Dec 10, 2026", sub: "BEAC calendar" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
                        {s.label}
                      </p>
                      <p className="text-[9px] text-neutral-400 dark:text-neutral-500">{s.sub}</p>
                    </div>
                    <span className="text-sm font-bold text-neutral-900 dark:text-white shrink-0">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Historical Chart */}
            <div className="rounded-2xl border border-outline-variant/50 p-5 md-card">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">
                6-Month Auction Averages
              </h3>
              <HistoricalChart />
            </div>
          </div>
        </div>

        {/* Footer disclaimer + link */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-neutral-400 dark:text-neutral-500 max-w-lg">
            ⚠️ Rates shown are indicative and sourced from publicly available BEAC auction summaries.
            They are not real-time and should not be relied upon for investment decisions without independent verification.
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
          >
            Use the Yield Calculator
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
