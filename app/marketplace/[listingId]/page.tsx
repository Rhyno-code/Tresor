"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  MARKETPLACE_LISTINGS,
} from "@/components/portal/portalData";

export default function MarketplaceListingDetailPage({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = use(params);
  const listing =
    MARKETPLACE_LISTINGS.find((l) => l.id === listingId) ??
    MARKETPLACE_LISTINGS[0];

  const [lotNominal, setLotNominal] = useState<number>(
    Math.min(1000000, listing.availableNominalFcfa)
  );

  const cleanCost = Math.round(lotNominal * (listing.cleanPricePct / 100));
  const accruedCost = Math.round(lotNominal * (listing.accruedPct / 100));
  const svtFee = Math.round(lotNominal * 0.0015);
  const totalDirtySettlement = cleanCost + accruedCost + svtFee;

  const remainingYears = listing.daysToMaturity / 365;
  const futureCoupons =
    listing.type === "OTA"
      ? Math.round(lotNominal * (listing.couponPct / 100) * remainingYears)
      : 0;
  const totalPayoutAtMaturity = lotNominal + futureCoupons;
  const netGain = totalPayoutAtMaturity - totalDirtySettlement;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/marketplace"
          className="text-sm font-medium text-primary hover:underline"
        >
          &larr; Back to P2P Order Book
        </Link>

        <Link
          href={`/marketplace/buy/${listing.id}`}
          className="ripple inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
        >
          <span>Proceed to T+2 Buy Checkout</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quote Specification (2 cols) */}
        <div className="lg:col-span-2 md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                  listing.type === "BTA"
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-tertiary-container text-on-tertiary-container"
                }`}
              >
                {listing.type} Secondary Offer
              </span>
              <span className="font-mono text-xs text-on-surface-variant">
                ISIN: {listing.isin}
              </span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
              {listing.securityName}
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Seller Counterparty Dealer:{" "}
              <strong className="text-on-surface">{listing.sellerSvtBank}</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3.5">
              <span className="text-on-surface-variant">Implied YTM</span>
              <p className="mt-1 text-lg font-bold text-primary">
                {listing.impliedYtmPct.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3.5">
              <span className="text-on-surface-variant">Clean Price</span>
              <p className="mt-1 text-lg font-mono font-bold text-on-surface">
                {listing.cleanPricePct.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3.5">
              <span className="text-on-surface-variant">Accrued Interest</span>
              <p className="mt-1 text-lg font-mono font-bold text-on-surface">
                {listing.accruedPct.toFixed(2)}%
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3.5">
              <span className="text-on-surface-variant">Dirty Price</span>
              <p className="mt-1 text-lg font-mono font-bold text-on-surface">
                {listing.dirtyPricePct.toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Interactive Lot & YTM Cashflow Simulator */}
          <div className="pt-4 border-t border-outline-variant/40 space-y-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="sim-lot"
                className="text-sm font-bold text-on-surface"
              >
                Interactive YTM &amp; Settlement Simulator
              </label>
              <span className="text-xs text-on-surface-variant">
                Max available: {formatFcfa(listing.availableNominalFcfa)}
              </span>
            </div>

            <input
              id="sim-lot"
              type="range"
              min={listing.minLotFcfa}
              max={listing.availableNominalFcfa}
              step={100000}
              value={lotNominal}
              onChange={(e) => setLotNominal(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />

            <div className="flex items-center justify-between text-xs text-on-surface-variant">
              <span>Min lot: {formatFcfa(listing.minLotFcfa)}</span>
              <span className="font-bold text-on-surface">
                Selected Par: {formatFcfa(lotNominal)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Simulated Trade Math Card */}
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-on-surface">
              Settlement Breakdown
            </h2>

            <dl className="divide-y divide-outline-variant/40 text-xs">
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Clean Principal Cost</dt>
                <dd className="font-medium text-on-surface">
                  {formatFcfa(cleanCost)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Accrued Coupon Paid</dt>
                <dd className="font-medium text-on-surface">
                  {formatFcfa(accruedCost)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">SVT Clearing Fee (0.15%)</dt>
                <dd className="font-medium text-on-surface">
                  {formatFcfa(svtFee)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="font-bold text-on-surface">Total T+2 Cash Required</dt>
                <dd className="font-bold text-on-surface">
                  {formatFcfa(totalDirtySettlement)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Projected Total Return</dt>
                <dd className="font-bold text-on-surface">
                  {formatFcfa(totalPayoutAtMaturity)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Est. Net Yield Gain</dt>
                <dd className="font-bold text-primary">
                  +{formatFcfa(Math.max(0, netGain))}
                </dd>
              </div>
            </dl>
          </div>

          <Link
            href={`/marketplace/buy/${listing.id}`}
            className="ripple flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
          >
            <span>Buy This Lot (T+2)</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
