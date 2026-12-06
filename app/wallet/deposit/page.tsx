"use client";

import { useState } from "react";
import Link from "next/link";

export default function WalletDepositChannelsPage() {
  const [showCashSlip, setShowCashSlip] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/wallet"
          className="text-sm font-medium text-primary hover:underline"
        >
          &larr; Back to Wallet Hub
        </Link>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
          Funding Channels (MoMo, Wire, Cash)
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant max-w-2xl">
          Choose how you want to fund your segregated SVT settlement sub-account. Tresor charges 0 FCFA deposit fees.
        </p>
      </div>

      {/* 3 Deposit Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Channel 1: Mobile Money */}
        <div className="md-card md-card-interactive rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
                Instant Settlement
              </span>
              <span className="text-xs font-mono text-on-surface-variant">
                ≤ 2,000,000 FCFA
              </span>
            </div>
            <h2 className="text-lg font-bold text-on-surface">
              Mobile Money USSD Push
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Trigger an instant MTN Mobile Money (<code>*126#</code>) or Orange Money (<code>#150#</code>) handset prompt directly to your verified phone line.
            </p>
          </div>

          <Link
            href="/wallet/deposit/momo"
            className="ripple flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-xs font-medium text-on-primary hover:bg-emerald-700 transition-all"
          >
            <span>Deposit via Mobile Money</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Channel 2: Bank Wire */}
        <div className="md-card md-card-interactive rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-[11px] font-medium text-on-secondary-container">
                SYSTAC / SYGMA RTGS
              </span>
              <span className="text-xs font-mono text-on-surface-variant">
                Unlimited FCFA
              </span>
            </div>
            <h2 className="text-lg font-bold text-on-surface">
              CEMAC Bank Wire (SVT RIB)
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Recommended for tickets ≥ 2M FCFA and institutional allocations. Transfer from any CEMAC bank to your dedicated SVT escrow RIB.
            </p>
          </div>

          <Link
            href="/wallet/deposit/bank-wire"
            className="ripple flex h-10 items-center justify-center gap-1.5 rounded-full bg-secondary-container px-5 text-xs font-medium text-on-secondary-container hover:shadow-md-1 transition-all"
          >
            <span>View SVT Escrow RIB</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* Channel 3: In-Branch Cash / Certified Cheque */}
        <div className="md-card md-card-interactive rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-tertiary-container px-2.5 py-0.5 text-[11px] font-medium text-on-tertiary-container">
                Partner Branch Teller
              </span>
              <span className="text-xs font-mono text-on-surface-variant">
                Same-Day Credit
              </span>
            </div>
            <h2 className="text-lg font-bold text-on-surface">
              In-Branch Cash or Cheque
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Deposit cash or a certified cheque at any SCB Cameroun, SG, or Ecobank counter quoting your unique Tresor Escrow Voucher ID.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCashSlip(!showCashSlip)}
            className="ripple flex h-10 items-center justify-center rounded-full border border-outline px-5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
          >
            {showCashSlip ? "Hide Teller Voucher" : "Generate Teller Voucher"}
          </button>
        </div>
      </div>

      {/* Expandable Cash Deposit Slip Panel */}
      {showCashSlip && (
        <div className="md-card rounded-2xl border border-primary/35 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Branch Teller Deposit Slip Reference
              </span>
              <h3 className="text-lg font-bold text-on-surface">
                Voucher Code: TR-CASH-CM-8492
              </h3>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="ripple rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 cursor-pointer"
            >
              Print Slip
            </button>
          </div>

          <p className="text-xs text-on-surface-variant leading-relaxed">
            Present your original CNI along with voucher reference{" "}
            <strong className="font-mono text-on-surface">TR-CASH-CM-8492</strong> at any participating SCB Cameroun branch counter (Account: <em>SCB Séquestre Titres Publics</em>). Funds reflect in your portal once teller validation completes.
          </p>
        </div>
      )}
    </div>
  );
}
