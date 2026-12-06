"use client";

import { useEffect, useState } from "react";
import {
  formatFcfa,
  INITIAL_LEDGER,
  LedgerEntry,
  readStoredList,
} from "@/components/portal/portalData";

const STATEMENTS = [
  {
    period: "November 2026",
    title: "Monthly SVT Settlement & Custody Statement",
    code: "STMT-2026-11",
  },
  {
    period: "October 2026",
    title: "Monthly SVT Settlement & Custody Statement",
    code: "STMT-2026-10",
  },
  {
    period: "FY 2026 YTD",
    title: "CEMAC Tax-Exempt Sovereign Coupon Certificate",
    code: "TAX-CPN-2026",
  },
];

export default function WalletHistoryStatementsPage() {
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [filter, setFilter] = useState<
    "ALL" | "Deposit" | "Auction" | "Marketplace" | "Coupon" | "Withdrawal"
  >("ALL");

  useEffect(() => {
    setLedger(readStoredList("tresor_wallet_ledger_v1", INITIAL_LEDGER));
  }, []);

  const visible =
    filter === "ALL" ? ledger : ledger.filter((e) => e.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Account Ledger &amp; PDF Statements
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Complete audit trail of deposits, primary auction settlements, secondary DvP trades, coupons, and withdrawals.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="ripple self-start inline-flex h-10 items-center rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all cursor-pointer"
        >
          Export Current View (PDF)
        </button>
      </div>

      {/* Official Monthly & Tax Statements Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STATEMENTS.map((stmt) => (
          <div
            key={stmt.code}
            className="md-card rounded-2xl border border-outline-variant/50 p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <span className="font-mono text-[11px] font-medium text-primary">
                {stmt.code}
              </span>
              <h2 className="mt-1 text-base font-bold text-on-surface">
                {stmt.period}
              </h2>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                {stmt.title}
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="ripple self-start rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
            >
              Download / Print PDF
            </button>
          </div>
        ))}
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            "ALL",
            "Deposit",
            "Auction",
            "Marketplace",
            "Coupon",
            "Withdrawal",
          ] as const
        ).map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`ripple rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-secondary-container text-on-secondary-container"
                  : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
              }`}
            >
              {cat === "ALL" ? "All Entries" : `${cat}s`}
            </button>
          );
        })}
      </div>

      {/* Ledger Table Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-5 py-3.5">Date / Ref</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Description</th>
                <th className="px-5 py-3.5 text-right">Amount</th>
                <th className="px-5 py-3.5 text-right">Running Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {visible.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-on-surface/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-on-surface">{tx.date}</p>
                    <p className="font-mono text-[11px] text-on-surface-variant">
                      {tx.reference}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-surface-container-high px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-on-surface">{tx.description}</p>
                    <p className="text-[11px] text-on-surface-variant">
                      {tx.channel} · {tx.status}
                    </p>
                  </td>
                  <td
                    className={`px-5 py-4 text-right font-bold ${
                      tx.direction === "credit"
                        ? "text-primary"
                        : "text-on-surface"
                    }`}
                  >
                    {tx.direction === "credit" ? "+" : "-"}
                    {formatFcfa(tx.amountFcfa)}
                  </td>
                  <td className="px-5 py-4 text-right font-mono font-medium text-on-surface-variant">
                    {formatFcfa(tx.balanceAfterFcfa)}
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
