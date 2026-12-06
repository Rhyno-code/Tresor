"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  formatFcfa,
  INITIAL_HOLDINGS,
  INITIAL_MY_ORDERS,
  readStoredList,
  SecondaryOrder,
  SecurityHolding,
  writeStoredList,
} from "@/components/portal/portalData";

export default function CreateSellListingPage() {
  const router = useRouter();
  const [holdings, setHoldings] = useState<SecurityHolding[]>(INITIAL_HOLDINGS);
  const [selectedHoldingId, setSelectedHoldingId] = useState<string>(
    INITIAL_HOLDINGS[0].id
  );
  const [sellNominal, setSellNominal] = useState<number>(1000000);
  const [askCleanPricePct, setAskCleanPricePct] = useState<number>(99.5);
  const [validity, setValidity] = useState<string>("Good for 14 Days");

  useEffect(() => {
    const loaded = readStoredList("tresor_holdings_v1", INITIAL_HOLDINGS);
    setHoldings(loaded);
    const paramId = new URLSearchParams(window.location.search).get("holding");
    if (paramId && loaded.some((h) => h.id === paramId)) {
      setSelectedHoldingId(paramId);
    }
  }, []);

  const holding =
    holdings.find((h) => h.id === selectedHoldingId) ?? holdings[0];

  const grossProceeds = Math.round(sellNominal * (askCleanPricePct / 100));
  const svtFee = Math.round(sellNominal * 0.0015);
  const netSellerProceeds = grossProceeds - svtFee;
  const estBuyerYtm =
    holding.annualRatePct + (100 - askCleanPricePct) / Math.max(0.25, holding.daysRemaining / 365);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `ORD-2026-${Math.floor(4600 + Math.random() * 399)}`;
    const newOrder: SecondaryOrder = {
      id: orderId,
      side: "SELL",
      securityCode: holding.code,
      securityName: holding.name,
      nominalFcfa: Math.min(sellNominal, holding.nominalFcfa),
      cleanPricePct: askCleanPricePct,
      impliedYtmPct: Number(estBuyerYtm.toFixed(2)),
      totalSettlementFcfa: netSellerProceeds,
      svtBank: holding.svtBank,
      clearingCycle: validity,
      createdAt: "2026-12-02",
      status: "Open on Book",
    };

    const existing = readStoredList("tresor_my_orders_v1", INITIAL_MY_ORDERS);
    writeStoredList("tresor_my_orders_v1", [newOrder, ...existing]);
    router.push("/marketplace/my-orders");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/marketplace"
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to P2P Order Book
      </Link>

      <form
        onSubmit={handlePublish}
        className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
      >
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Secondary Liquidity · OTC Offer Ticket
          </span>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            Create Sell Order Listing
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Offer all or part of an owned sovereign position on the P2P order book. Your securities remain earning yield until a buyer matches and settles T+2.
          </p>
        </div>

        {/* Select Owned Position */}
        <div>
          <label
            htmlFor="sell-holding"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            1. Select Security from Your Custody Inventory
          </label>
          <select
            id="sell-holding"
            value={selectedHoldingId}
            onChange={(e) => {
              const nextId = e.target.value;
              setSelectedHoldingId(nextId);
              const found = holdings.find((h) => h.id === nextId);
              if (found && sellNominal > found.nominalFcfa) {
                setSellNominal(found.nominalFcfa);
              }
            }}
            className="md-input text-sm"
          >
            {holdings.map((h) => (
              <option key={h.id} value={h.id}>
                {h.code} — Own {formatFcfa(h.nominalFcfa)} ({h.svtBank})
              </option>
            ))}
          </select>
        </div>

        {/* Nominal & Clean Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="sell-nominal"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              2. Nominal Face Value to Sell (FCFA)
            </label>
            <input
              id="sell-nominal"
              type="number"
              min={100000}
              max={holding.nominalFcfa}
              step={100000}
              required
              value={sellNominal}
              onChange={(e) =>
                setSellNominal(
                  Math.min(
                    holding.nominalFcfa,
                    Math.max(100000, Number(e.target.value) || 0)
                  )
                )
              }
              className="md-input text-sm font-bold"
            />
          </div>

          <div>
            <label
              htmlFor="sell-price"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              3. Ask Clean Price (% of Par)
            </label>
            <input
              id="sell-price"
              type="number"
              step="0.05"
              min="90"
              max="108"
              required
              value={askCleanPricePct}
              onChange={(e) => setAskCleanPricePct(Number(e.target.value) || 0)}
              className="md-input text-sm font-mono"
            />
          </div>
        </div>

        {/* Order Validity */}
        <div>
          <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5">
            4. Listing Time-in-Force
          </span>
          <div className="flex flex-wrap gap-2">
            {["Good for 7 Days", "Good for 14 Days", "Good for 30 Days"].map(
              (v) => {
                const active = validity === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setValidity(v)}
                    className={`ripple rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-secondary-container text-on-secondary-container"
                        : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    {v}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Estimated Seller Proceeds Summary */}
        <dl className="rounded-2xl bg-surface-container-lowest/80 border border-outline-variant/50 p-5 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between">
            <dt className="text-on-surface-variant">Implied Buyer YTM</dt>
            <dd className="font-bold text-primary">
              {estBuyerYtm.toFixed(2)}% p.a.
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-on-surface-variant">Gross Clean Proceeds</dt>
            <dd className="font-medium text-on-surface">
              {formatFcfa(grossProceeds)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-on-surface-variant">SVT Clearing Fee (0.15%)</dt>
            <dd className="font-medium text-on-surface">-{formatFcfa(svtFee)}</dd>
          </div>
          <div className="pt-2 border-t border-outline-variant/40 flex justify-between text-base">
            <dt className="font-bold text-on-surface">
              Est. Net Credit to Wallet (T+2)
            </dt>
            <dd className="font-bold text-primary">
              {formatFcfa(netSellerProceeds)}
            </dd>
          </div>
        </dl>

        <button
          type="submit"
          className="ripple flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
        >
          Publish Sell Listing to Order Book
        </button>
      </form>
    </div>
  );
}
