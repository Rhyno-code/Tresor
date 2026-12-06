"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  AUCTIONS,
  formatFcfa,
  INITIAL_MY_BIDS,
  readStoredList,
  SubmittedBid,
  writeStoredList,
} from "@/components/portal/portalData";

interface DraftBid {
  auctionId: string;
  bidMode: "NCB" | "CB";
  nominalFcfa: number;
  customYieldPct: number | null;
  effectiveRate: number;
  estSettlementDebit: number;
  svtBank: string;
}

export default function AuctionConfirmPage({
  params,
}: {
  params: Promise<{ auctionId: string }>;
}) {
  const { auctionId } = use(params);
  const auction = AUCTIONS.find((a) => a.id === auctionId) ?? AUCTIONS[0];

  const [draft, setDraft] = useState<DraftBid>({
    auctionId: auction.id,
    bidMode: "NCB",
    nominalFcfa: 1000000,
    customYieldPct: null,
    effectiveRate: auction.indicativeRatePct,
    estSettlementDebit:
      auction.type === "BTA"
        ? Math.round(
            1000000 *
              (1 - (auction.indicativeRatePct / 100) * (auction.tenureDays / 365))
          )
        : 1000000,
    svtBank: "SCB Cameroun",
  });

  const [otp, setOtp] = useState("");
  const [mandateAccepted, setMandateAccepted] = useState(false);
  const [confirmedBidId, setConfirmedBidId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(`tresor_draft_bid_${auction.id}`);
      if (raw) {
        setDraft(JSON.parse(raw) as DraftBid);
      }
    } catch {
      // Keep default draft
    }
  }, [auction.id]);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 6 || !mandateAccepted) return;

    const newBidId = `BID-2026-${Math.floor(9100 + Math.random() * 899)}`;
    const newBid: SubmittedBid = {
      id: newBidId,
      auctionId: auction.id,
      auctionCode: auction.code,
      securityTitle: auction.title,
      type: auction.type,
      bidMode: draft.bidMode,
      competitiveYieldPct: draft.customYieldPct,
      ClearingRatePct: draft.effectiveRate,
      requestedNominalFcfa: draft.nominalFcfa,
      allottedNominalFcfa: 0,
      estimatedSettlementFcfa: draft.estSettlementDebit,
      svtBank: draft.svtBank,
      submittedAt: "Just now",
      settlementDate: auction.settlementDate,
      status: "Pending Auction",
    };

    const existing = readStoredList("tresor_my_bids_v1", INITIAL_MY_BIDS);
    writeStoredList("tresor_my_bids_v1", [newBid, ...existing]);
    setConfirmedBidId(newBidId);
  };

  if (confirmedBidId) {
    return (
      <div className="max-w-2xl mx-auto md-card rounded-2xl border border-primary/35 p-8 text-center space-y-5">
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
            Order Ticket #{confirmedBidId}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-on-surface">
            Primary Auction Bid Transmitted
          </h1>
          <p className="mt-1.5 text-sm text-on-surface-variant leading-relaxed">
            Your {draft.bidMode} mandate for{" "}
            <strong className="text-on-surface">
              {formatFcfa(draft.nominalFcfa)}
            </strong>{" "}
            of {auction.code} has been signed and routed to{" "}
            <strong className="text-on-surface">{draft.svtBank}</strong> ahead of
            the BEAC cutoff.
          </p>
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/auctions/my-bids"
            className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
          >
            Track Allotment Status
          </Link>
          <Link
            href="/auctions"
            className="ripple inline-flex h-11 items-center rounded-full border border-outline px-6 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            Back to BEAC Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        href={`/auctions/${auction.id}/bid`}
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Modify Bid Parameters
      </Link>

      <form
        onSubmit={handleAuthorize}
        className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
      >
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Final Pre-Trade Verification
          </span>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            Bid Order Review &amp; OTP Sign-off
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Verify your subscription mandate below and enter your 6-digit security OTP to lock escrow settlement funds.
          </p>
        </div>

        {/* Ticket Breakdown */}
        <dl className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest/70 p-5 divide-y divide-outline-variant/40 text-xs sm:text-sm">
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Security &amp; ISIN</dt>
            <dd className="font-bold text-on-surface">
              {auction.code} ({auction.isin})
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Bid Instruction</dt>
            <dd className="font-medium text-on-surface">
              {draft.bidMode === "NCB"
                ? "NCB (Weighted Average Rate)"
                : `CB Limit @ ${draft.effectiveRate.toFixed(2)}%`}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Requested Nominal</dt>
            <dd className="font-bold text-on-surface">
              {formatFcfa(draft.nominalFcfa)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Escrow Cash Reservation</dt>
            <dd className="font-bold text-primary">
              {formatFcfa(draft.estSettlementDebit)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Executing SVT Dealer</dt>
            <dd className="font-medium text-on-surface">{draft.svtBank}</dd>
          </div>
          <div className="py-2.5 flex justify-between">
            <dt className="text-on-surface-variant">Value Date (T+2)</dt>
            <dd className="font-medium text-on-surface">
              {auction.settlementDate}
            </dd>
          </div>
        </dl>

        {/* 6-Digit OTP */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="bid-otp"
              className="text-xs font-medium text-on-surface-variant uppercase tracking-wide"
            >
              6-Digit SMS / Authenticator OTP
            </label>
            <button
              type="button"
              onClick={() => setOtp("482910")}
              className="text-xs font-medium text-primary hover:underline cursor-pointer"
            >
              Autofill demo OTP (482910)
            </button>
          </div>
          <input
            id="bid-otp"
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

        {/* Irrevocable Auction Mandate */}
        <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            required
            checked={mandateAccepted}
            onChange={(e) => setMandateAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-emerald-700 rounded"
          />
          <span>
            I authorize <strong>{draft.svtBank}</strong> to submit this primary auction bid to BEAC on my behalf and reserve{" "}
            <strong>{formatFcfa(draft.estSettlementDebit)}</strong> from my segregated settlement balance for T+2 clearing.
          </span>
        </label>

        <button
          type="submit"
          disabled={otp.length < 6 || !mandateAccepted}
          className="ripple flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-45 disabled:pointer-events-none transition-all cursor-pointer"
        >
          Authorize &amp; Transmit SVT Bid
        </button>
      </form>
    </div>
  );
}
