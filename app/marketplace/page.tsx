"use client";

import { useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  MARKETPLACE_LISTINGS,
} from "@/components/portal/portalData";

export default function MarketplaceOrderBookPage() {
  const [filter, setFilter] = useState<"ALL" | "BTA" | "OTA">("ALL");

  const listings =
    filter === "ALL"
      ? MARKETPLACE_LISTINGS
      : MARKETPLACE_LISTINGS.filter((l) => l.type === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary-container px-3 py-0.5 text-xs font-medium text-on-tertiary-container">
            T+2 BEAC CRCT Delivery-vs-Payment (DvP)
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Secondary Market (P2P Order Book)
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant max-w-2xl">
            Acquire seasoned BTA bills and OTA coupon bonds before maturity or exit existing holdings through SVT-intermediated secondary settlement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/marketplace/my-orders"
            className="ripple inline-flex h-10 items-center rounded-full border border-outline px-4 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            My Orders
          </Link>
          <Link
            href="/marketplace/sell"
            className="ripple inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
          >
            <span>+ Create Sell Listing</span>
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2">
        {(["ALL", "BTA", "OTA"] as const).map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`ripple rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-secondary-container text-on-secondary-container"
                  : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
              }`}
            >
              {tab === "ALL" ? "All Listings" : `${tab} Offers`}
            </button>
          );
        })}
      </div>

      {/* Order Book Table Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-5 py-3.5">Security / ISIN</th>
                <th className="px-5 py-3.5">Available Par</th>
                <th className="px-5 py-3.5">Clean Price</th>
                <th className="px-5 py-3.5">Dirty Price</th>
                <th className="px-5 py-3.5">Implied YTM</th>
                <th className="px-5 py-3.5">Maturity</th>
                <th className="px-5 py-3.5 text-right">Trade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {listings.map((lst) => (
                <tr
                  key={lst.id}
                  className="hover:bg-on-surface/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          lst.type === "BTA"
                            ? "bg-primary-container text-on-primary-container"
                            : "bg-tertiary-container text-on-tertiary-container"
                        }`}
                      >
                        {lst.type}
                      </span>
                      <Link
                        href={`/marketplace/${lst.id}`}
                        className="font-bold text-on-surface hover:text-primary transition-colors"
                      >
                        {lst.securityCode}
                      </Link>
                    </div>
                    <p className="mt-0.5 text-[11px] text-on-surface-variant">
                      ISIN: {lst.isin} · Counterparty SVT: {lst.sellerSvtBank}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-on-surface">
                      {formatFcfa(lst.availableNominalFcfa)}
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      Min lot: {formatFcfa(lst.minLotFcfa)}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-mono font-medium text-on-surface">
                    {lst.cleanPricePct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4 font-mono text-on-surface-variant">
                    {lst.dirtyPricePct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4 font-bold text-primary">
                    {lst.impliedYtmPct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4 text-on-surface-variant">
                    <p className="font-medium text-on-surface">{lst.maturityDate}</p>
                    <p className="text-[11px]">{lst.daysToMaturity}d remaining</p>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/marketplace/${lst.id}`}
                        className="ripple rounded-full border border-outline px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
                      >
                        YTM Sim
                      </Link>
                      <Link
                        href={`/marketplace/buy/${lst.id}`}
                        className="ripple rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-on-primary hover:bg-emerald-700 transition-colors"
                      >
                        Buy
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
