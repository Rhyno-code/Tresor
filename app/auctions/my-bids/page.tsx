"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_MY_BIDS,
  readStoredList,
  SubmittedBid,
} from "@/components/portal/portalData";

export default function MyAuctionBidsPage() {
  const [bids, setBids] = useState<SubmittedBid[]>(INITIAL_MY_BIDS);
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "Pending Auction" | "Settled"
  >("ALL");

  useEffect(() => {
    setBids(readStoredList("tresor_my_bids_v1", INITIAL_MY_BIDS));
  }, []);

  const visible =
    statusFilter === "ALL"
      ? bids
      : bids.filter((b) => b.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Allotment Status &amp; Bid History
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Track pending BEAC primary market orders, clearing yields, and historical SVT allotments.
          </p>
        </div>

        <Link
          href="/auctions"
          className="ripple self-start inline-flex h-10 items-center rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
        >
          + New Primary Bid
        </Link>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {(["ALL", "Pending Auction", "Settled"] as const).map((tab) => {
          const active = statusFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`ripple rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-secondary-container text-on-secondary-container"
                  : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
              }`}
            >
              {tab === "ALL" ? "All Bids" : tab}
            </button>
          );
        })}
      </div>

      {/* Bids Table Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-5 py-3.5">Order Ref / Session</th>
                <th className="px-5 py-3.5">Mode</th>
                <th className="px-5 py-3.5">Requested Par</th>
                <th className="px-5 py-3.5">Allotted</th>
                <th className="px-5 py-3.5">Rate</th>
                <th className="px-5 py-3.5">SVT Dealer</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {visible.map((b) => (
                <tr
                  key={b.id}
                  className="hover:bg-on-surface/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <p className="font-mono text-xs font-bold text-primary">
                      {b.id}
                    </p>
                    <p className="font-bold text-on-surface">{b.auctionCode}</p>
                    <p className="text-[11px] text-on-surface-variant">
                      {b.submittedAt}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-surface-container-high px-2.5 py-0.5 text-xs font-medium text-on-surface">
                      {b.bidMode}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-bold text-on-surface">
                    {formatFcfa(b.requestedNominalFcfa)}
                  </td>
                  <td className="px-5 py-4 font-medium text-on-surface">
                    {b.status === "Pending Auction"
                      ? "Awaiting BEAC Cutoff"
                      : formatFcfa(b.allottedNominalFcfa)}
                  </td>
                  <td className="px-5 py-4 font-bold text-primary">
                    {b.ClearingRatePct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4 text-on-surface-variant">
                    <p className="font-medium text-on-surface">{b.svtBank}</p>
                    <p className="text-[11px]">Value: {b.settlementDate}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        b.status === "Settled"
                          ? "bg-primary-container text-on-primary-container"
                          : "bg-tertiary-container text-on-tertiary-container"
                      }`}
                    >
                      {b.status}
                    </span>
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
