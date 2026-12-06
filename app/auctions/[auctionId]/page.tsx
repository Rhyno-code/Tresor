import Link from "next/link";
import { AUCTIONS, formatFcfa } from "@/components/portal/portalData";

export default async function AuctionProspectusPage({
  params,
}: {
  params: Promise<{ auctionId: string }>;
}) {
  const { auctionId } = await params;
  const auction = AUCTIONS.find((a) => a.id === auctionId) ?? AUCTIONS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/auctions"
          className="text-sm font-medium text-primary hover:underline"
        >
          &larr; Back to BEAC Sessions
        </Link>

        <Link
          href={`/auctions/${auction.id}/bid`}
          className="ripple inline-flex h-10 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
        >
          <span>Proceed to Bidding Configuration</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      {/* Main Prospectus Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-0.5 text-xs font-bold ${
              auction.type === "BTA"
                ? "bg-primary-container text-on-primary-container"
                : "bg-tertiary-container text-on-tertiary-container"
            }`}
          >
            {auction.type} Primary Issuance
          </span>
          <span className="font-mono text-xs text-on-surface-variant">
            ISIN: {auction.isin} · {auction.code}
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            {auction.title}
          </h1>
          <p className="mt-2 text-sm text-on-surface-variant leading-relaxed max-w-3xl">
            {auction.summary}
          </p>
        </div>

        {/* Key Issuance Terms Table */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-outline-variant/40 text-xs sm:text-sm">
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Issuing Sovereign</dt>
            <dd className="font-medium text-on-surface">{auction.issuer}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Central Depository</dt>
            <dd className="font-medium text-on-surface">{auction.centralDepository}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Offered Issuance Volume</dt>
            <dd className="font-bold text-on-surface">
              {formatFcfa(auction.offeredVolumeFcfa)}
            </dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Tenure</dt>
            <dd className="font-medium text-on-surface">{auction.tenureLabel}</dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Indicative Market Yield</dt>
            <dd className="font-bold text-primary">
              {auction.indicativeRatePct.toFixed(2)}% p.a.
            </dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Coupon Structure</dt>
            <dd className="font-medium text-on-surface">
              {auction.couponRatePct
                ? `${auction.couponRatePct.toFixed(2)}% Fixed Semi-Annual`
                : "Zero-Coupon (Pre-counted Discount)"}
            </dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Order Cutoff (Retail SVT)</dt>
            <dd className="font-medium text-on-surface">
              {auction.auctionDate} at {auction.cutoffTimeWat}
            </dd>
          </div>
          <div className="flex justify-between py-2 border-b border-outline-variant/35">
            <dt className="text-on-surface-variant">Value &amp; Settlement Date (T+2)</dt>
            <dd className="font-bold text-on-surface">{auction.settlementDate}</dd>
          </div>
        </dl>
      </div>

      {/* NCB vs CB Bidding Mechanics Explainer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6">
          <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
            Recommended for Individual Investors
          </span>
          <h2 className="mt-3 text-base font-bold text-on-surface">
            Non-Competitive Bid (NCB — Offre Non-Compétitive)
          </h2>
          <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
            You specify only the FCFA nominal amount you wish to invest. Your order receives priority retail execution at the official BEAC Weighted Average Rate (Taux Moyen Pondéré) set by institutional SVT dealers.
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-6">
          <span className="rounded-full bg-tertiary-container px-2.5 py-0.5 text-[11px] font-medium text-on-tertiary-container">
            Advanced Rate Limit Order
          </span>
          <h2 className="mt-3 text-base font-bold text-on-surface">
            Competitive Bid (CB — Offre Compétitive)
          </h2>
          <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
            You specify both your nominal amount and the minimum yield (or maximum bond price) you will accept. If the Treasury&apos;s marginal stop-out rate clears below your requested yield, your bid is unallotted and cash is unlocked immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
