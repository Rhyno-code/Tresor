"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_LEDGER,
  LedgerEntry,
  readStoredList,
  writeStoredList,
} from "@/components/portal/portalData";

export default function WalletWithdrawPage() {
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [rail, setRail] = useState<"rib" | "momo">("rib");
  const [amount, setAmount] = useState<number>(500000);
  const [otp, setOtp] = useState("");
  const [completedRef, setCompletedRef] = useState<string | null>(null);

  useEffect(() => {
    setLedger(readStoredList("tresor_wallet_ledger_v1", INITIAL_LEDGER));
  }, []);

  const available = ledger[0]?.balanceAfterFcfa ?? 3450000;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0 || amount > available || otp.length < 6) return;

    const ref =
      rail === "rib"
        ? `WD-RIB-${Math.floor(5100 + Math.random() * 899)}`
        : `WD-MOMO-${Math.floor(5100 + Math.random() * 899)}`;

    const entry: LedgerEntry = {
      id: `TX-${Math.floor(9950 + Math.random() * 45)}`,
      date: "2026-12-02",
      reference: ref,
      category: "Withdrawal",
      description:
        rail === "rib"
          ? "Payout to Linked CEMAC RIB (SCB ••••8901)"
          : "Payout to Linked MTN Mobile Money (+237 677 •• •• 41)",
      channel: rail === "rib" ? "SYSTAC Bank Transfer" : "MTN Mobile Money",
      direction: "debit",
      amountFcfa: amount,
      balanceAfterFcfa: available - amount,
      status: "Completed",
    };

    const next = [entry, ...ledger];
    setLedger(next);
    writeStoredList("tresor_wallet_ledger_v1", next);
    setCompletedRef(ref);
  };

  if (completedRef) {
    return (
      <div className="max-w-xl mx-auto md-card rounded-2xl border border-primary/35 p-8 text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-md-2">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div>
          <span className="rounded-full bg-primary-container px-3 py-0.5 font-mono text-xs font-medium text-on-primary-container">
            Ref #{completedRef}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-on-surface">
            Withdrawal Dispatched ({formatFcfa(amount)})
          </h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">
            Sent to your verified{" "}
            {rail === "rib"
              ? "SCB Cameroun RIB (••••8901)"
              : "MTN Mobile Money line (+237 677 •• •• 41)"}
            .
          </p>
        </div>

        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/wallet"
            className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
          >
            Back to Wallet Hub
          </Link>
          <Link
            href="/wallet/history"
            className="ripple inline-flex h-11 items-center rounded-full border border-outline px-6 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            View Ledger
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        href="/wallet"
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to Wallet Hub
      </Link>

      <form
        onSubmit={handleWithdraw}
        className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
      >
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Verified First-Party Payout Only
          </span>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            Bank RIB &amp; Mobile Money Withdrawal
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Available unencumbered balance:{" "}
            <strong className="text-primary">{formatFcfa(available)}</strong>
          </p>
        </div>

        {/* Destination Selector */}
        <div>
          <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-2">
            Destination Payout Rail
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRail("rib")}
              className={`ripple rounded-2xl border p-4 text-left cursor-pointer transition-all ${
                rail === "rib"
                  ? "bg-secondary-container text-on-secondary-container border-primary/50"
                  : "bg-surface-container-lowest/70 border-outline-variant/60 hover:bg-on-surface/5"
              }`}
            >
              <p className="text-sm font-bold text-on-surface">
                CEMAC Bank RIB (SYSTAC)
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                SCB Cameroun ••••8901 · No amount cap
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRail("momo")}
              className={`ripple rounded-2xl border p-4 text-left cursor-pointer transition-all ${
                rail === "momo"
                  ? "bg-secondary-container text-on-secondary-container border-primary/50"
                  : "bg-surface-container-lowest/70 border-outline-variant/60 hover:bg-on-surface/5"
              }`}
            >
              <p className="text-sm font-bold text-on-surface">
                MTN Mobile Money
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                +237 677 •• •• 41 · Instant up to 2M FCFA
              </p>
            </button>
          </div>
        </div>

        {/* Amount Input + Quick % Chips */}
        <div className="space-y-2.5">
          <label
            htmlFor="wd-amount"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide"
          >
            Withdrawal Amount (FCFA)
          </label>
          <input
            id="wd-amount"
            type="number"
            min={10000}
            max={available}
            step={10000}
            required
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="md-input text-base font-bold"
          />

          <div className="flex flex-wrap gap-2">
            {[0.25, 0.5, 1].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() =>
                  setAmount(Math.floor((available * pct) / 1000) * 1000)
                }
                className="ripple rounded-full border border-outline px-3.5 py-1 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 cursor-pointer"
              >
                {pct === 1 ? "Max Available" : `${pct * 100}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Security OTP */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="wd-otp"
              className="text-xs font-medium text-on-surface-variant uppercase tracking-wide"
            >
              Security 2FA OTP
            </label>
            <button
              type="button"
              onClick={() => setOtp("739204")}
              className="text-xs font-medium text-primary hover:underline cursor-pointer"
            >
              Autofill demo OTP (739204)
            </button>
          </div>
          <input
            id="wd-otp"
            type="text"
            inputMode="numeric"
            maxLength={6}
            minLength={6}
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="••••••"
            className="md-input text-center text-lg font-mono tracking-[0.4em]"
          />
        </div>

        <button
          type="submit"
          disabled={amount <= 0 || amount > available || otp.length < 6}
          className="ripple flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-45 disabled:pointer-events-none transition-all cursor-pointer"
        >
          Confirm Withdrawal ({formatFcfa(amount)})
        </button>
      </form>
    </div>
  );
}
