"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_MY_ORDERS,
  MARKETPLACE_LISTINGS,
  readStoredList,
  SecondaryOrder,
  writeStoredList,
} from "@/components/portal/portalData";

export default function MarketplaceBuyCheckoutPage({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const { listingId } = use(params);
  const listing =
    MARKETPLACE_LISTINGS.find((l) => l.id === listingId) ??
    MARKETPLACE_LISTINGS[0];

  const [nominalFcfa, setNominalFcfa] = useState<number>(
    Math.min(500000, listing.availableNominalFcfa)
  );
  const [confirmedDvp, setConfirmedDvp] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const dirtyCost = Math.round(nominalFcfa * (listing.dirtyPricePct / 100));
  const svtFee = Math.round(nominalFcfa * 0.0015);
  const totalPayable = dirtyCost + svtFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmedDvp) return;

    const orderId = `ORD-2026-${Math.floor(4500 + Math.random() * 499)}`;
    const order: SecondaryOrder = {
      id: orderId,
      side: "BUY",
      listingId: listing.id,
      securityCode: listing.securityCode,
      securityName: listing.securityName,
      nominalFcfa,
      cleanPricePct: listing.cleanPricePct,
      impliedYtmPct: listing.impliedYtmPct,
      totalSettlementFcfa: totalPayable,
      svtBank: "SCB Cameroun",
      clearingCycle: "T+2 CRCT DvP",
      createdAt: "2026-12-02",
      status: "T+2 Clearing",
    };

    const existing = readStoredList("tresor_my_orders_v1", INITIAL_MY_ORDERS);
    writeStoredList("tresor_my_orders_v1", [order, ...existing]);
    setCreatedOrderId(orderId);
  };

  if (createdOrderId) {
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
            DvP Ticket #{createdOrderId}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-on-surface">
            Secondary Buy Order Matched (T+2 Clearing)
          </h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">
            <strong>{formatFcfa(totalPayable)}</strong> has been locked in SVT escrow. Title transfer of{" "}
            <strong>{formatFcfa(nominalFcfa)}</strong> ({listing.securityCode}) completes via BEAC CRCT on T+2.
          </p>
        </div>

        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link
            href="/marketplace/my-orders"
            className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 transition-all"
          >
            View My Trade Orders
          </Link>
          <Link
            href="/portfolio/holdings"
            className="ripple inline-flex h-11 items-center rounded-full border border-outline px-6 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            Go to Holdings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href={`/marketplace/${listing.id}`}
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to {listing.securityCode} Quote &amp; YTM
      </Link>

      <form
        onSubmit={handleCheckout}
        className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
      >
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Secondary Market Execution · DvP Settlement
          </span>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            Buy Checkout ({listing.securityCode})
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Simultaneous Delivery-versus-Payment (DvP) clearing ensures cash only releases when sovereign title transfers into your CRCT sub-account.
          </p>
        </div>

        {/* Lot Quantity Input */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <label
              htmlFor="buy-nominal"
              className="font-medium uppercase tracking-wide text-on-surface-variant"
            >
              Purchase Face Value (Nominal FCFA)
            </label>
            <span className="text-on-surface-variant">
              Available: {formatFcfa(listing.availableNominalFcfa)}
            </span>
          </div>
          <input
            id="buy-nominal"
            type="number"
            min={listing.minLotFcfa}
            max={listing.availableNominalFcfa}
            step={100000}
            required
            value={nominalFcfa}
            onChange={(e) =>
              setNominalFcfa(
                Math.min(
                  listing.availableNominalFcfa,
                  Math.max(listing.minLotFcfa, Number(e.target.value) || 0)
                )
              )
            }
            className="md-input text-base font-bold"
          />
        </div>

        {/* T+2 Clearing Steps Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            {
              step: "T+0 Today",
              title: "Escrow Cash Lock",
              desc: "Funds reserved in your SCB Cameroun settlement wallet.",
            },
            {
              step: "T+1 Tomorrow",
              title: "Inter-SVT Matching",
              desc: `Buyer & seller (${listing.sellerSvtBank}) trade instructions affirmed.`,
            },
            {
              step: "T+2 Settlement",
              title: "BEAC CRCT DvP",
              desc: "Atomic title transfer into your securities custody account.",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/70 p-3.5"
            >
              <span className="font-mono text-[11px] font-bold text-primary">
                {s.step}
              </span>
              <p className="mt-1 font-bold text-on-surface">{s.title}</p>
              <p className="mt-0.5 text-on-surface-variant">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Checkout Totals */}
        <dl className="rounded-2xl bg-primary-container/35 border border-primary/25 p-4 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between">
            <dt className="text-on-surface-variant">
              Dirty Settlement Price ({listing.dirtyPricePct.toFixed(2)}%)
            </dt>
            <dd className="font-medium text-on-surface">
              {formatFcfa(dirtyCost)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-on-surface-variant">SVT Brokerage &amp; CRCT Fee</dt>
            <dd className="font-medium text-on-surface">{formatFcfa(svtFee)}</dd>
          </div>
          <div className="pt-2 border-t border-primary/20 flex justify-between text-base">
            <dt className="font-bold text-on-surface">Total Escrow Debit</dt>
            <dd className="font-bold text-primary">{formatFcfa(totalPayable)}</dd>
          </div>
        </dl>

        <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            required
            checked={confirmedDvp}
            onChange={(e) => setConfirmedDvp(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-emerald-700 rounded"
          />
          <span>
            I confirm this firm secondary market purchase order at{" "}
            <strong>{listing.dirtyPricePct.toFixed(2)}%</strong> dirty price ({listing.impliedYtmPct.toFixed(2)}% YTM) for T+2 BEAC CRCT settlement.
          </span>
        </label>

        <button
          type="submit"
          disabled={!confirmedDvp}
          className="ripple flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-45 disabled:pointer-events-none transition-all cursor-pointer"
        >
          Confirm Secondary Purchase ({formatFcfa(totalPayable)})
        </button>
      </form>
    </div>
  );
}
