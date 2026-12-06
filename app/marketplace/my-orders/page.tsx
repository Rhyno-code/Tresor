"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_MY_ORDERS,
  readStoredList,
  SecondaryOrder,
  writeStoredList,
} from "@/components/portal/portalData";

export default function MyMarketplaceOrdersPage() {
  const [orders, setOrders] = useState<SecondaryOrder[]>(INITIAL_MY_ORDERS);

  useEffect(() => {
    setOrders(readStoredList("tresor_my_orders_v1", INITIAL_MY_ORDERS));
  }, []);

  const handleCancel = (id: string) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "Cancelled" as const } : o
    );
    setOrders(updated);
    writeStoredList("tresor_my_orders_v1", updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Active &amp; Historical Trade Orders
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Manage open sell offers and monitor T+2 BEAC CRCT clearing for secondary purchases.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/marketplace"
            className="ripple inline-flex h-10 items-center rounded-full border border-outline px-4 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            Browse Order Book
          </Link>
          <Link
            href="/marketplace/sell"
            className="ripple inline-flex h-10 items-center rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
          >
            + New Sell Listing
          </Link>
        </div>
      </div>

      <div className="md-card rounded-2xl border border-outline-variant/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
              <tr>
                <th className="px-5 py-3.5">Order ID / Date</th>
                <th className="px-5 py-3.5">Side</th>
                <th className="px-5 py-3.5">Security</th>
                <th className="px-5 py-3.5">Nominal</th>
                <th className="px-5 py-3.5">Clean / YTM</th>
                <th className="px-5 py-3.5">Settlement FCFA</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {orders.map((ord) => (
                <tr
                  key={ord.id}
                  className="hover:bg-on-surface/[0.03] transition-colors"
                >
                  <td className="px-5 py-4">
                    <p className="font-mono text-xs font-bold text-primary">
                      {ord.id}
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      {ord.createdAt}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        ord.side === "BUY"
                          ? "bg-primary-container text-on-primary-container"
                          : "bg-tertiary-container text-on-tertiary-container"
                      }`}
                    >
                      {ord.side}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-on-surface">
                      {ord.securityCode}
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      {ord.svtBank}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-medium text-on-surface">
                    {formatFcfa(ord.nominalFcfa)}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs text-on-surface">
                    {ord.cleanPricePct.toFixed(2)}% ({ord.impliedYtmPct.toFixed(2)}%)
                  </td>
                  <td className="px-5 py-4 font-bold text-on-surface">
                    {formatFcfa(ord.totalSettlementFcfa)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        ord.status === "Settled"
                          ? "bg-primary-container text-on-primary-container"
                          : ord.status === "Cancelled"
                          ? "bg-error-container text-on-error-container"
                          : "bg-secondary-container text-on-secondary-container"
                      }`}
                    >
                      {ord.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {ord.status === "Open on Book" ? (
                      <button
                        type="button"
                        onClick={() => handleCancel(ord.id)}
                        className="ripple rounded-full border border-outline px-3 py-1 text-xs font-medium text-error hover:bg-error/8 cursor-pointer"
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="text-xs text-on-surface-variant">
                        {ord.clearingCycle}
                      </span>
                    )}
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
