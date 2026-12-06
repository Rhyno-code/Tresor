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

const ESCROW_DETAILS = [
  { label: "Beneficiary Account Name", value: "SCB CAMEROUN — COMPTE SEQUESTRE SVT TRESOR" },
  { label: "Receiving SVT Bank", value: "Société Commerciale de Banque (SCB Cameroun)" },
  { label: "Code Banque / Code Guichet", value: "10002 / 00010" },
  { label: "N° de Compte / Clé RIB", value: "90045128901 / 62" },
  { label: "Full 23-Digit CEMAC RIB", value: "10002 00010 90045128901 62" },
  { label: "SWIFT / BIC", value: "SCBLCMCXXX" },
  { label: "Mandatory Wire Reference (Motif)", value: "TR-ESCROW-8492" },
];

export default function DepositBankWirePage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [expectedAmount, setExpectedAmount] = useState<number>(5000000);
  const [notified, setNotified] = useState(false);

  const copyValue = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleNotifyWire = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = readStoredList("tresor_wallet_ledger_v1", INITIAL_LEDGER);
    const prevBalance = existing[0]?.balanceAfterFcfa ?? 3450000;
    const pendingWire: LedgerEntry = {
      id: `TX-${Math.floor(9940 + Math.random() * 55)}`,
      date: "2026-12-02",
      reference: "TR-ESCROW-8492",
      category: "Deposit",
      description: "Incoming CEMAC Bank Wire Advise (Awaiting SYSTAC Clearing)",
      channel: "SCB Cameroun RIB Wire",
      direction: "credit",
      amountFcfa: expectedAmount,
      balanceAfterFcfa: prevBalance,
      status: "Processing",
    };

    writeStoredList("tresor_wallet_ledger_v1", [pendingWire, ...existing]);
    setNotified(true);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/wallet/deposit"
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to Funding Channels
      </Link>

      {/* RIB Coordinates Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            SYSTAC &amp; SYGMA Bank Transfer Coordinates
          </span>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            SVT Escrow RIB Instructions
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Initiate a domestic or CEMAC regional wire from an account in your own name. Always include your mandatory reference code in the transfer narration (<em>Motif du virement</em>).
          </p>
        </div>

        <dl className="divide-y divide-outline-variant/40 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest/70 p-4 sm:p-5 text-xs sm:text-sm">
          {ESCROW_DETAILS.map((row) => (
            <div
              key={row.label}
              className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <dt className="text-on-surface-variant">{row.label}</dt>
              <dd className="flex items-center gap-2.5">
                <span className="font-mono font-bold text-on-surface">
                  {row.value}
                </span>
                <button
                  type="button"
                  onClick={() => copyValue(row.label, row.value)}
                  className="ripple rounded-full border border-outline px-2.5 py-0.5 text-[11px] font-medium text-primary hover:bg-primary/8 cursor-pointer"
                >
                  {copiedField === row.label ? "Copied" : "Copy"}
                </button>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-primary-container/40 p-3.5">
            <p className="font-bold text-on-surface">SYSTAC (&lt; 100M FCFA)</p>
            <p className="mt-0.5 text-on-surface-variant">
              Standard interbank clearing within 4 to 24 business hours.
            </p>
          </div>
          <div className="rounded-xl bg-tertiary-container/45 p-3.5">
            <p className="font-bold text-on-surface">SYGMA RTGS (≥ 100M FCFA)</p>
            <p className="mt-0.5 text-on-surface-variant">
              Real-time gross settlement via BEAC within 1–2 hours.
            </p>
          </div>
        </div>
      </div>

      {/* Pre-Advise Incoming Wire Form */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-4">
        <h2 className="text-base font-bold text-on-surface">
          Sent a Wire? Pre-Advise SVT Reconciliation
        </h2>
        {notified ? (
          <div className="rounded-2xl bg-primary-container/50 border border-primary/25 p-4 text-xs sm:text-sm text-on-primary-container">
            Incoming wire notice for <strong>{formatFcfa(expectedAmount)}</strong> logged! Your wallet will credit automatically once SCB Cameroun confirms receipt.{" "}
            <Link href="/wallet/history" className="underline font-bold">
              View Ledger
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleNotifyWire}
            className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
          >
            <div className="flex-1">
              <label
                htmlFor="wire-amount"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Expected Wire Amount (FCFA)
              </label>
              <input
                id="wire-amount"
                type="number"
                min={100000}
                step={100000}
                required
                value={expectedAmount}
                onChange={(e) => setExpectedAmount(Number(e.target.value) || 0)}
                className="md-input text-sm font-bold"
              />
            </div>

            <button
              type="submit"
              className="ripple h-11 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all cursor-pointer shrink-0"
            >
              Notify Incoming Wire
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
