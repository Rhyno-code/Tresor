"use client";

import { useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_LEDGER,
  LedgerEntry,
  readStoredList,
  writeStoredList,
} from "@/components/portal/portalData";

export default function DepositMomoUssdPage() {
  const [operator, setOperator] = useState<"MTN Mobile Money" | "Orange Money">(
    "MTN Mobile Money"
  );
  const [phone, setPhone] = useState("+237 677 42 18 41");
  const [amount, setAmount] = useState<number>(250000);
  const [stage, setStage] = useState<"form" | "ussd_pending" | "completed">(
    "form"
  );

  const ussdShortcode = operator === "MTN Mobile Money" ? "*126#" : "#150#";

  const handleSendPush = (e: React.FormEvent) => {
    e.preventDefault();
    setStage("ussd_pending");
  };

  const handleConfirmPinApproval = () => {
    const existing = readStoredList("tresor_wallet_ledger_v1", INITIAL_LEDGER);
    const prevBalance = existing[0]?.balanceAfterFcfa ?? 3450000;
    const newEntry: LedgerEntry = {
      id: `TX-${Math.floor(9930 + Math.random() * 65)}`,
      date: "2026-12-02",
      reference: `MOMO-${Math.floor(8500000 + Math.random() * 999999)}`,
      category: "Deposit",
      description: `${operator} USSD Push — ${phone}`,
      channel: operator,
      direction: "credit",
      amountFcfa: amount,
      balanceAfterFcfa: prevBalance + amount,
      status: "Completed",
    };

    writeStoredList("tresor_wallet_ledger_v1", [newEntry, ...existing]);
    setStage("completed");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        href="/wallet/deposit"
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to Funding Channels
      </Link>

      {stage === "form" && (
        <form
          onSubmit={handleSendPush}
          className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
        >
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">
              Instant Mobile Funding
            </span>
            <h1 className="mt-1 text-2xl font-bold text-on-surface">
              Mobile Money USSD Push
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Initiate an encrypted USSD collection push directly to your handset.
            </p>
          </div>

          {/* Operator Toggle */}
          <div>
            <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-2">
              Select Operator
            </span>
            <div className="grid grid-cols-2 gap-3">
              {(["MTN Mobile Money", "Orange Money"] as const).map((op) => {
                const selected = operator === op;
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setOperator(op)}
                    className={`ripple rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container border-primary/50"
                        : "bg-surface-container-lowest/70 border-outline-variant/60 hover:bg-on-surface/5"
                    }`}
                  >
                    <p className="text-sm font-bold text-on-surface">{op}</p>
                    <p className="text-xs text-on-surface-variant">
                      Fallback code: {op === "MTN Mobile Money" ? "*126#" : "#150#"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phone & Amount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="momo-number"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Registered Handset Number
              </label>
              <input
                id="momo-number"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="momo-amount"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Deposit Amount (FCFA)
              </label>
              <input
                id="momo-amount"
                type="number"
                min={10000}
                max={2000000}
                step={10000}
                required
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="md-input text-sm font-bold"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[100000, 250000, 500000, 1000000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className="ripple rounded-full border border-outline px-3.5 py-1 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 cursor-pointer"
              >
                {formatFcfa(preset)}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="ripple flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
          >
            <span>Send USSD Push ({formatFcfa(amount)})</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </form>
      )}

      {stage === "ussd_pending" && (
        <div className="md-card rounded-2xl border border-primary/40 p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-container text-primary animate-pulse">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
              <path d="M12 18h.01" />
            </svg>
          </div>

          <div>
            <span className="rounded-full bg-secondary-container px-3 py-0.5 text-xs font-medium text-on-secondary-container">
              Awaiting Handset PIN Authorization
            </span>
            <h2 className="mt-3 text-xl font-bold text-on-surface">
              Check Your Phone ({phone})
            </h2>
            <p className="mt-1.5 text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
              Enter your {operator} PIN on the pop-up prompt to authorize{" "}
              <strong>{formatFcfa(amount)}</strong> to <em>SCB SVT Escrow</em>. If no pop-up appears within 15 seconds, dial{" "}
              <strong className="font-mono text-on-surface">{ussdShortcode}</strong> to approve pending approvals.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleConfirmPinApproval}
              className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all cursor-pointer"
            >
              Simulate Handset PIN Approval
            </button>
            <button
              type="button"
              onClick={() => setStage("form")}
              className="ripple inline-flex h-11 items-center rounded-full border border-outline px-5 text-sm font-medium text-on-surface-variant hover:bg-on-surface/8 cursor-pointer"
            >
              Cancel Push
            </button>
          </div>
        </div>
      )}

      {stage === "completed" && (
        <div className="md-card rounded-2xl border border-primary/40 p-8 text-center space-y-5">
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
            <h2 className="text-2xl font-bold text-on-surface">
              {formatFcfa(amount)} Credited to Settlement Wallet
            </h2>
            <p className="mt-1 text-sm text-on-surface-variant">
              Your {operator} transfer has been settled and recorded in your account ledger.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/wallet"
              className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
            >
              Return to Wallet Hub
            </Link>
            <Link
              href="/auctions"
              className="ripple inline-flex h-11 items-center rounded-full border border-outline px-6 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
            >
              Browse Open BEAC Auctions
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
