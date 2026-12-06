"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_LEDGER,
  LedgerEntry,
  readStoredList,
} from "@/components/portal/portalData";

export default function WalletHubPage() {
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);

  useEffect(() => {
    setLedger(readStoredList("tresor_wallet_ledger_v1", INITIAL_LEDGER));
  }, []);

  const availableBalance = ledger[0]?.balanceAfterFcfa ?? 3450000;
  const reservedEscrow = 492812;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-0.5 text-xs font-medium text-on-primary-container">
            Non-Custodial · Segregated at SCB Cameroun (COBAC Regulated)
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Wallet &amp; Settlement Hub
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant max-w-2xl">
            Fund sovereign auction bids and receive coupon and maturity credits through your segregated SVT settlement sub-account.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/wallet/withdraw"
            className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            Withdraw
          </Link>
          <Link
            href="/wallet/deposit"
            className="ripple inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
          >
            <span>+ Deposit Funds</span>
          </Link>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md-card rounded-2xl border border-primary/35 p-6">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Available Settlement Balance
          </span>
          <p className="mt-1.5 text-3xl font-bold text-primary">
            {formatFcfa(availableBalance)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Ready for primary bids &amp; T+2 secondary trades
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-6">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Reserved in Pending Orders
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            {formatFcfa(reservedEscrow)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            1 active BEAC primary bid (CM-BTA-13W-DEC26)
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-6">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Linked Payout Rails
          </span>
          <p className="mt-1.5 text-base font-bold text-on-surface">
            SCB Cameroun RIB ••••8901
          </p>
          <p className="mt-0.5 text-xs text-on-surface-variant">
            MTN MoMo +237 677 •• •• 41 ·{" "}
            <Link
              href="/onboarding/kyc/step-3"
              className="text-primary font-medium hover:underline"
            >
              Manage rails
            </Link>
          </p>
        </div>
      </div>

      {/* Quick Funding & Recent Ledger */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-on-surface">
            Recent Settlement Activity
          </h2>
          <Link
            href="/wallet/history"
            className="text-xs font-medium text-primary hover:underline"
          >
            Full ledger &amp; PDF statements &rarr;
          </Link>
        </div>

        <div className="divide-y divide-outline-variant/40">
          {ledger.slice(0, 5).map((entry) => (
            <div
              key={entry.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-surface-container-high px-2.5 py-0.5 text-[10px] font-medium text-on-surface-variant">
                    {entry.category}
                  </span>
                  <span className="text-sm font-bold text-on-surface">
                    {entry.description}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-on-surface-variant">
                  {entry.date} · {entry.channel} · Ref:{" "}
                  <span className="font-mono">{entry.reference}</span>
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p
                  className={`text-sm font-bold ${
                    entry.direction === "credit"
                      ? "text-primary"
                      : "text-on-surface"
                  }`}
                >
                  {entry.direction === "credit" ? "+" : "-"}
                  {formatFcfa(entry.amountFcfa)}
                </p>
                <p className="text-[11px] text-on-surface-variant">
                  {entry.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
