"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_HOLDINGS,
  readStoredList,
  SecurityHolding,
} from "@/components/portal/portalData";

export default function HoldingsInventoryPage() {
  const [holdings, setHoldings] = useState<SecurityHolding[]>(INITIAL_HOLDINGS);
  const [filter, setFilter] = useState<"ALL" | "BTA" | "OTA">("ALL");

  useEffect(() => {
    setHoldings(readStoredList("tresor_holdings_v1", INITIAL_HOLDINGS));
  }, []);

  const visible =
    filter === "ALL" ? holdings : holdings.filter((h) => h.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Owned Securities Inventory
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Click any security to inspect its position details and official SVT custody certificate.
          </p>
        </div>

        {/* Filter Chips */}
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
                {tab === "ALL" ? "All Securities" : `${tab} Only`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inventory Table Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-5 py-3.5">Security / ISIN</th>
                <th className="px-5 py-3.5">SVT Custodian</th>
                <th className="px-5 py-3.5">Face Value</th>
                <th className="px-5 py-3.5">Rate</th>
                <th className="px-5 py-3.5">Maturity</th>
                <th className="px-5 py-3.5">Rollover</th>
                <th className="px-5 py-3.5 text-right">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {visible.map((h) => (
                <tr
                  key={h.id}
                  className="hover:bg-on-surface/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          h.type === "BTA"
                            ? "bg-primary-container text-on-primary-container"
                            : "bg-tertiary-container text-on-tertiary-container"
                        }`}
                      >
                        {h.type}
                      </span>
                      <span className="font-bold text-on-surface">{h.code}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-mono text-on-surface-variant">
                      ISIN: {h.isin}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-on-surface-variant">
                    <p className="font-medium text-on-surface">{h.svtBank}</p>
                    <p className="text-[11px] font-mono">{h.depositoryAccount}</p>
                  </td>
                  <td className="px-5 py-4 font-bold text-on-surface">
                    {formatFcfa(h.nominalFcfa)}
                  </td>
                  <td className="px-5 py-4 font-bold text-primary">
                    {h.annualRatePct.toFixed(2)}%
                  </td>
                  <td className="px-5 py-4 text-on-surface-variant">
                    <p className="font-medium text-on-surface">{h.maturityDate}</p>
                    <p className="text-[11px]">{h.daysRemaining} days left</p>
                  </td>
                  <td className="px-5 py-4">
                    {h.type === "BTA" ? (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          h.autoRoll
                            ? "bg-secondary-container text-on-secondary-container"
                            : "bg-surface-container-high text-on-surface-variant"
                        }`}
                      >
                        {h.autoRoll ? "Auto-Roll ON" : "Manual"}
                      </span>
                    ) : (
                      <span className="text-xs text-on-surface-variant">
                        Semi-Annual Cpn
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/portfolio/holdings/${h.id}`}
                      className="ripple inline-flex items-center gap-1 rounded-full border border-outline px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
                    >
                      <span>View Detail</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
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
