"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AUCTIONS, formatFcfa } from "@/components/portal/portalData";

export default function AuctionBidConfigPage({
  params,
}: {
  params: Promise<{ auctionId: string }>;
}) {
  const { auctionId } = use(params);
  const router = useRouter();
  const auction = AUCTIONS.find((a) => a.id === auctionId) ?? AUCTIONS[0];

  const [bidMode, setBidMode] = useState<"NCB" | "CB">("NCB");
  const [nominalFcfa, setNominalFcfa] = useState<number>(1000000);
  const [customYieldPct, setCustomYieldPct] = useState<number>(
    auction.indicativeRatePct
  );
  const [svtBank, setSvtBank] = useState<string>("SCB Cameroun");

  const effectiveRate =
    bidMode === "NCB" ? auction.indicativeRatePct : customYieldPct;

  const years = auction.tenureDays / 365;
  const estInterest = Math.round(nominalFcfa * (effectiveRate / 100) * years);
  const estSettlementDebit =
    auction.type === "BTA" ? nominalFcfa - estInterest : nominalFcfa;
  const estMaturityValue =
    auction.type === "BTA" ? nominalFcfa : nominalFcfa + estInterest;

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.sessionStorage.setItem(
        `tresor_draft_bid_${auction.id}`,
        JSON.stringify({
          auctionId: auction.id,
          bidMode,
          nominalFcfa,
          customYieldPct: bidMode === "CB" ? customYieldPct : null,
          effectiveRate,
          estSettlementDebit,
          svtBank,
        })
      );
    } catch {
      // Ignore storage errors
    }
    router.push(`/auctions/${auction.id}/confirm`);
  };

  return (
    <div className="space-y-6">
      <Link
        href={`/auctions/${auction.id}`}
        className="text-sm font-medium text-primary hover:underline"
      >
        &larr; Back to {auction.code} Prospectus
      </Link>

      <form
        onSubmit={handleContinue}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left: Bid Configuration Controls (2 cols) */}
        <div className="lg:col-span-2 md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">
              Primary Market Order Builder · {auction.code}
            </span>
            <h1 className="mt-1 text-2xl font-bold text-on-surface">
              Bidding Configuration (NCB / CB)
            </h1>
            <p className="mt-1 text-sm text-on-surface-variant">
              Configure your subscription parameters for {auction.title}.
            </p>
          </div>

          {/* Bid Mode Toggle */}
          <div>
            <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-2">
              1. Select Bidding Mode
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  {
                    mode: "NCB",
                    title: "NCB — Non-Competitive Bid",
                    desc: "Accept weighted average BEAC clearing yield (priority retail fill).",
                  },
                  {
                    mode: "CB",
                    title: "CB — Competitive Limit Bid",
                    desc: "Set your minimum acceptable yield % (filled only if stop-out ≥ your bid).",
                  },
                ] as const
              ).map((item) => {
                const active = bidMode === item.mode;
                return (
                  <button
                    key={item.mode}
                    type="button"
                    onClick={() => setBidMode(item.mode)}
                    className={`ripple rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "bg-secondary-container text-on-secondary-container border-primary/50 shadow-md-1"
                        : "bg-surface-container-lowest/70 border-outline-variant/60 hover:bg-on-surface/5"
                    }`}
                  >
                    <p className="text-sm font-bold text-on-surface">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-on-surface-variant">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nominal Subscription Amount */}
          <div className="pt-2 border-t border-outline-variant/40 space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="bid-nominal"
                className="text-xs font-medium text-on-surface-variant uppercase tracking-wide"
              >
                2. Target Face Value (Nominal FCFA)
              </label>
              <span className="text-xs text-on-surface-variant">
                Min: {formatFcfa(auction.minRetailFcfa)}
              </span>
            </div>

            <input
              id="bid-nominal"
              type="number"
              min={auction.minRetailFcfa}
              step={100000}
              required
              value={nominalFcfa}
              onChange={(e) =>
                setNominalFcfa(
                  Math.max(auction.minRetailFcfa, Number(e.target.value) || 0)
                )
              }
              className="md-input text-base font-bold"
            />

            <div className="flex flex-wrap gap-2">
              {[200000, 500000, 1000000, 2000000, 5000000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNominalFcfa(preset)}
                  className="ripple rounded-full border border-outline px-3 py-1 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 cursor-pointer"
                >
                  {(preset / 1000).toLocaleString()}K FCFA
                </button>
              ))}
            </div>
          </div>

          {/* Competitive Yield Input (Only for CB) */}
          {bidMode === "CB" && (
            <div className="pt-2 border-t border-outline-variant/40 space-y-2">
              <label
                htmlFor="cb-yield"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide"
              >
                Target Minimum Yield (% p.a.)
              </label>
              <input
                id="cb-yield"
                type="number"
                step="0.05"
                min="3.5"
                max="12.0"
                required
                value={customYieldPct}
                onChange={(e) => setCustomYieldPct(Number(e.target.value) || 0)}
                className="md-input text-sm font-mono"
              />
              <p className="text-xs text-on-surface-variant">
                Indicative session reference rate: {auction.indicativeRatePct.toFixed(2)}% p.a.
              </p>
            </div>
          )}

          {/* Routing SVT Custodian */}
          <div className="pt-2 border-t border-outline-variant/40">
            <label
              htmlFor="bid-svt"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              3. Executing SVT Primary Dealer
            </label>
            <select
              id="bid-svt"
              value={svtBank}
              onChange={(e) => setSvtBank(e.target.value)}
              className="md-input text-sm"
            >
              <option>SCB Cameroun</option>
              <option>Société Générale Cameroun</option>
              <option>Ecobank Cameroun</option>
              <option>UBA Cameroun</option>
              <option>CCA Bank</option>
            </select>
          </div>
        </div>

        {/* Right: Pre-Trade Cost & Payout Card */}
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-on-surface">
              Estimated Settlement Summary
            </h2>

            <dl className="divide-y divide-outline-variant/40 text-xs">
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Order Type</dt>
                <dd className="font-bold text-on-surface">{bidMode}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Nominal Face Value</dt>
                <dd className="font-bold text-on-surface">
                  {formatFcfa(nominalFcfa)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Est. Yield</dt>
                <dd className="font-bold text-primary">
                  {effectiveRate.toFixed(2)}% p.a.
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">
                  {auction.type === "BTA"
                    ? "Upfront Discount Saved"
                    : "Total Term Coupons"}
                </dt>
                <dd className="font-bold text-primary">
                  +{formatFcfa(estInterest)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">SVT Escrow Debit (T+2)</dt>
                <dd className="text-sm font-bold text-on-surface">
                  {formatFcfa(estSettlementDebit)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-on-surface-variant">Total Value at Term</dt>
                <dd className="font-bold text-primary">
                  {formatFcfa(estMaturityValue)}
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="submit"
            className="ripple flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
          >
            <span>Review &amp; OTP Sign-off</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </form>
    </div>
  );
}
