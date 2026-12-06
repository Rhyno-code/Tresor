"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CASHFLOWS_12M,
  formatFcfa,
  INITIAL_HOLDINGS,
  readStoredList,
  SecurityHolding,
} from "@/components/portal/portalData";

export default function PortfolioOverviewPage() {
  const [holdings, setHoldings] = useState<SecurityHolding[]>(INITIAL_HOLDINGS);

  useEffect(() => {
    setHoldings(readStoredList("tresor_holdings_v1", INITIAL_HOLDINGS));
  }, []);

  const totalNominal = holdings.reduce((sum, h) => sum + h.nominalFcfa, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.purchaseCostFcfa, 0);
  const totalAccrued = holdings.reduce((sum, h) => sum + h.accruedInterestFcfa, 0);

  const btaNominal = holdings
    .filter((h) => h.type === "BTA")
    .reduce((sum, h) => sum + h.nominalFcfa, 0);
  const otaNominal = totalNominal - btaNominal;
  const btaPct = totalNominal ? Math.round((btaNominal / totalNominal) * 100) : 0;
  const otaPct = 100 - btaPct;

  const weightedYield = totalNominal
    ? holdings.reduce((sum, h) => sum + h.annualRatePct * h.nominalFcfa, 0) /
      totalNominal
    : 0;

  const weightedDurationYears = totalNominal
    ? holdings.reduce(
        (sum, h) => sum + (h.daysRemaining / 365) * h.nominalFcfa,
        0
      ) / totalNominal
    : 0;

  const total12mInflows = CASHFLOWS_12M.reduce((s, c) => s + c.amountFcfa, 0);

  // Group by SVT custodian
  const svtTotals = holdings.reduce<Record<string, number>>((acc, h) => {
    acc[h.svtBank] = (acc[h.svtBank] || 0) + h.nominalFcfa;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-0.5 text-xs font-medium text-on-primary-container">
            BEAC CRCT Depository Verified
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Portfolio Analytics &amp; Allocations
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Consolidated view of your sovereign BTA bills and OTA bonds held across accredited SVT banks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/portfolio/auto-roll"
            className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            BTA Auto-Roll
          </Link>
          <Link
            href="/auctions"
            className="ripple inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
          >
            <span>+ Bid in BEAC Auction</span>
          </Link>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Total Face Value (Par)
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            {formatFcfa(totalNominal)}
          </p>
          <p className="mt-1 text-xs text-primary font-medium">
            Cost basis: {formatFcfa(totalCost)}
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Weighted Portfolio Yield
          </span>
          <p className="mt-1.5 text-2xl font-bold text-primary">
            {weightedYield.toFixed(2)}% p.a.
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Avg. duration: {weightedDurationYears.toFixed(2)} yrs
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Accrued Interest to Date
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            +{formatFcfa(totalAccrued)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Across {holdings.length} active positions
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            12M Scheduled Inflows
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            {formatFcfa(total12mInflows)}
          </p>
          <Link
            href="/portfolio/cashflows"
            className="mt-1 inline-block text-xs font-medium text-primary hover:underline"
          >
            View 12M coupon calendar &rarr;
          </Link>
        </div>
      </div>

      {/* Allocation & Custody Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Instrument Mix & Maturity Ladder */}
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-on-surface">
              Instrument Allocation (BTA vs. OTA)
            </h2>
            <Link
              href="/portfolio/holdings"
              className="text-xs font-medium text-primary hover:underline"
            >
              Full inventory &rarr;
            </Link>
          </div>

          {/* Stacked Bar */}
          <div>
            <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
              <div
                className="bg-primary transition-all"
                style={{ width: `${btaPct}%` }}
                title={`BTA ${btaPct}%`}
              />
              <div
                className="bg-tertiary transition-all"
                style={{ width: `${otaPct}%` }}
                title={`OTA ${otaPct}%`}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="font-bold text-on-surface">
                    BTA Bills ({btaPct}%)
                  </span>
                </div>
                <p className="mt-1 text-on-surface-variant">
                  {formatFcfa(btaNominal)} · Zero-coupon short term
                </p>
              </div>

              <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-tertiary" />
                  <span className="font-bold text-on-surface">
                    OTA Bonds ({otaPct}%)
                  </span>
                </div>
                <p className="mt-1 text-on-surface-variant">
                  {formatFcfa(otaNominal)} · Semi-annual coupons
                </p>
              </div>
            </div>
          </div>

          {/* Maturity Buckets */}
          <div className="pt-3 border-t border-outline-variant/40 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
              Maturity Ladder
            </h3>
            {[
              { label: "0 – 6 Months (BTA 26W)", amount: 3000000, pct: 20 },
              { label: "6 – 12 Months (BTA 52W)", amount: 4000000, pct: 27 },
              { label: "1 – 3 Years (OTA 3Y)", amount: 5000000, pct: 33 },
              { label: "3 – 5 Years (OTA 5Y)", amount: 3000000, pct: 20 },
            ].map((bucket) => (
              <div key={bucket.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-on-surface-variant">{bucket.label}</span>
                  <span className="font-medium text-on-surface">
                    {formatFcfa(bucket.amount)} ({bucket.pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary/80"
                    style={{ width: `${bucket.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SVT Custody Distribution & Top Positions */}
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-on-surface">
              SVT Custodian Bank Exposure
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your sovereign titles are held in segregated client accounts at BEAC CRCT through licensed primary dealers:
            </p>

            <div className="space-y-3">
              {Object.entries(svtTotals).map(([bank, amt]) => {
                const share = totalNominal
                  ? Math.round((amt / totalNominal) * 100)
                  : 0;
                return (
                  <div
                    key={bank}
                    className="flex items-center justify-between rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/65 p-3.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-on-surface">{bank}</p>
                      <p className="text-xs text-on-surface-variant">
                        COBAC Regulated Primary Dealer
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">
                        {formatFcfa(amt)}
                      </p>
                      <p className="text-[11px] text-on-surface-variant">
                        {share}% of portfolio
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/40 flex flex-wrap gap-2.5">
            <Link
              href="/portfolio/holdings"
              className="ripple inline-flex h-10 items-center rounded-full bg-secondary-container px-5 text-xs font-medium text-on-secondary-container hover:shadow-md-1 transition-all"
            >
              Inspect SVT Certificates
            </Link>
            <Link
              href="/marketplace/sell"
              className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
            >
              Sell Position on Secondary Market
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
