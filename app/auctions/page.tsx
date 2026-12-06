"use client";

import { useState } from "react";
import Link from "next/link";
import { AUCTIONS, formatFcfa } from "@/components/portal/portalData";

export default function AuctionsPortalPage() {
  const [filter, setFilter] = useState<"ALL" | "BTA" | "OTA">("ALL");

  const visible =
    filter === "ALL" ? AUCTIONS : AUCTIONS.filter((a) => a.type === filter);

  return (
    <div className="space-y-6">
      {/* Header & Escrow Cash Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-0.5 text-xs font-medium text-on-primary-container">
            BEAC Weekly Primary Issuance Calendar
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            BEAC Primary Market Portal
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant max-w-2xl">
            Submit Non-Competitive (NCB) or Competitive (CB) subscription orders routed directly through your COBAC-regulated SVT custodian bank.
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 px-5 py-3.5 flex items-center justify-between gap-5 shrink-0">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-on-surface-variant">
              Available Bidding Cash
            </span>
            <p className="text-lg font-bold text-primary">3,450,000 FCFA</p>
          </div>
          <Link
            href="/wallet/deposit"
            className="ripple rounded-full bg-secondary-container px-4 py-1.5 text-xs font-medium text-on-secondary-container hover:shadow-md-1 transition-all"
          >
            + Top Up
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(["ALL", "BTA", "OTA"] as const).map((tab) => {
            const selected = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`ripple rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-secondary-container text-on-secondary-container"
                    : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                }`}
              >
                {tab === "ALL" ? "All Sessions" : `${tab} Issuances`}
              </button>
            );
          })}
        </div>

        <Link
          href="/auctions/my-bids"
          className="text-xs font-medium text-primary hover:underline"
        >
          View my submitted bids &amp; allotments &rarr;
        </Link>
      </div>

      {/* Auction Session Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visible.map((auc) => (
          <article
            key={auc.id}
            className="md-card md-card-interactive rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      auc.type === "BTA"
                        ? "bg-primary-container text-on-primary-container"
                        : "bg-tertiary-container text-on-tertiary-container"
                    }`}
                  >
                    {auc.type}
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    {auc.code}
                  </span>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    auc.status === "Closing Soon"
                      ? "bg-error-container text-on-error-container"
                      : auc.status === "Open for Bidding"
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  {auc.status}
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-on-surface">{auc.title}</h2>
                <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">
                  {auc.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                  <span className="text-on-surface-variant">Indicative Yield</span>
                  <p className="mt-0.5 text-base font-bold text-primary">
                    {auc.indicativeRatePct.toFixed(2)}% p.a.
                  </p>
                </div>
                <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                  <span className="text-on-surface-variant">Auction Date</span>
                  <p className="mt-0.5 text-sm font-bold text-on-surface">
                    {auc.auctionDate}
                  </p>
                </div>
                <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                  <span className="text-on-surface-variant">Total Volume</span>
                  <p className="mt-0.5 font-medium text-on-surface">
                    {(auc.offeredVolumeFcfa / 1_000_000_000).toFixed(0)}B FCFA
                  </p>
                </div>
                <div className="rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 p-3">
                  <span className="text-on-surface-variant">Min. Retail Pool</span>
                  <p className="mt-0.5 font-medium text-on-surface">
                    {formatFcfa(auc.minRetailFcfa)}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant/40 flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/auctions/${auc.id}`}
                className="ripple inline-flex h-10 items-center rounded-full border border-outline px-4 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
              >
                Session Prospectus
              </Link>

              <Link
                href={`/auctions/${auc.id}/bid`}
                className="ripple inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
              >
                <span>Configure Bid</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
