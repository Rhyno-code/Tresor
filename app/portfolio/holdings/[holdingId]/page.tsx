"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_HOLDINGS,
  readStoredList,
  SecurityHolding,
} from "@/components/portal/portalData";

export default function HoldingDetailPage({
  params,
}: {
  params: Promise<{ holdingId: string }>;
}) {
  const { holdingId } = use(params);
  const [holdings, setHoldings] = useState<SecurityHolding[]>(INITIAL_HOLDINGS);

  useEffect(() => {
    setHoldings(readStoredList("tresor_holdings_v1", INITIAL_HOLDINGS));
  }, []);

  const holding =
    holdings.find((h) => h.id === holdingId) ?? INITIAL_HOLDINGS[0];
  const expectedDiscountOrGain =
    holding.nominalFcfa - holding.purchaseCostFcfa + holding.accruedInterestFcfa;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/portfolio/holdings"
          className="text-sm font-medium text-primary hover:underline"
        >
          &larr; Back to Holdings Inventory
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="ripple inline-flex h-9 items-center rounded-full border border-outline px-4 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
          >
            Print / Save SVT Certificate (PDF)
          </button>
          <Link
            href={`/marketplace/sell?holding=${holding.id}`}
            className="ripple inline-flex h-9 items-center rounded-full bg-primary px-4 text-xs font-medium text-on-primary hover:bg-emerald-700 transition-colors"
          >
            Sell on Secondary Market
          </Link>
        </div>
      </div>

      {/* Position Summary Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-0.5 text-xs font-bold ${
              holding.type === "BTA"
                ? "bg-primary-container text-on-primary-container"
                : "bg-tertiary-container text-on-tertiary-container"
            }`}
          >
            {holding.type}
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            ISIN: {holding.isin}
          </span>
        </div>

        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
          {holding.name}
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Series Code: <strong className="text-on-surface">{holding.code}</strong> ·
          Custodied at <strong className="text-on-surface">{holding.svtBank}</strong>
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-outline-variant/40">
          <div>
            <span className="text-xs text-on-surface-variant">Face Value (Par)</span>
            <p className="mt-1 text-lg font-bold text-on-surface">
              {formatFcfa(holding.nominalFcfa)}
            </p>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant">Acquisition Cost</span>
            <p className="mt-1 text-lg font-bold text-on-surface">
              {formatFcfa(holding.purchaseCostFcfa)}
            </p>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant">Yield / Coupon</span>
            <p className="mt-1 text-lg font-bold text-primary">
              {holding.annualRatePct.toFixed(2)}% p.a.
            </p>
          </div>
          <div>
            <span className="text-xs text-on-surface-variant">Accrued + Discount</span>
            <p className="mt-1 text-lg font-bold text-primary">
              +{formatFcfa(expectedDiscountOrGain)}
            </p>
          </div>
        </div>
      </div>

      {/* Official SVT Custody Certificate */}
      <div className="md-card rounded-2xl border-2 border-primary/35 p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-outline-variant/50">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Attestation d&apos;Inscription en Compte Titres (BEAC / CRCT)
            </p>
            <h2 className="mt-1 text-xl font-bold text-on-surface">
              SVT Sovereign Custody Certificate
            </h2>
            <p className="mt-0.5 text-xs text-on-surface-variant">
              Issued via accredited primary dealer: {holding.svtBank}
            </p>
          </div>

          <div className="rounded-xl bg-primary-container/60 px-3.5 py-2 text-right self-start">
            <span className="block text-[10px] uppercase tracking-wider text-on-primary-container">
              Depository Sub-Account
            </span>
            <span className="font-mono text-xs font-bold text-on-primary-container">
              {holding.depositoryAccount}
            </span>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-xs sm:text-sm">
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Sovereign Issuer</dt>
            <dd className="font-medium text-on-surface">Republic of Cameroon (MINFI)</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Central Depository</dt>
            <dd className="font-medium text-on-surface">BEAC — Cellule de Règlement (CRCT)</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">ISIN / Series</dt>
            <dd className="font-mono font-medium text-on-surface">
              {holding.isin} ({holding.code})
            </dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Interest Structure</dt>
            <dd className="font-medium text-on-surface">{holding.couponFrequency}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Issue Date</dt>
            <dd className="font-medium text-on-surface">{holding.issueDate}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Maturity Redemption Date</dt>
            <dd className="font-bold text-on-surface">
              {holding.maturityDate} ({holding.daysRemaining}d remaining)
            </dd>
          </div>
        </dl>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p className="max-w-xl leading-relaxed">
            This electronic custody extract reflects book-entry securities recorded in your segregated client sub-account at{" "}
            <strong className="text-on-surface">{holding.svtBank}</strong>. Official stamped certificates can also be requested directly at your SVT branch.
          </p>
          <span className="font-mono text-[11px] text-primary shrink-0">
            SHA-256: 9F4C·81EA·CRCT·{holding.id.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
