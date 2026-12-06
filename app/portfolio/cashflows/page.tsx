import Link from "next/link";
import { CASHFLOWS_12M, formatFcfa } from "@/components/portal/portalData";

export default function PortfolioCashflowsPage() {
  const totalCoupons = CASHFLOWS_12M.filter(
    (c) => c.eventType === "Coupon"
  ).reduce((sum, c) => sum + c.amountFcfa, 0);

  const totalRedemptions = CASHFLOWS_12M.filter(
    (c) => c.eventType === "Principal Redemption"
  ).reduce((sum, c) => sum + c.amountFcfa, 0);

  const maxAmount = Math.max(...CASHFLOWS_12M.map((c) => c.amountFcfa), 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            12-Month Coupon &amp; Redemption Timeline
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Scheduled sovereign coupon distributions and maturing BTA principal payouts credited via BEAC to your SVT settlement account.
          </p>
        </div>

        <Link
          href="/portfolio/auto-roll"
          className="ripple self-start inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          Configure BTA Auto-Roll
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Total 12M Cash Inflows
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            {formatFcfa(totalCoupons + totalRedemptions)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            {CASHFLOWS_12M.length} scheduled payout events
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            OTA Coupon Income
          </span>
          <p className="mt-1.5 text-2xl font-bold text-primary">
            +{formatFcfa(totalCoupons)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Semi-annual sovereign interest
          </p>
        </div>

        <div className="md-card rounded-2xl border border-outline-variant/50 p-5">
          <span className="text-xs font-medium uppercase tracking-wide text-on-surface-variant">
            Maturing BTA Principal
          </span>
          <p className="mt-1.5 text-2xl font-bold text-on-surface">
            {formatFcfa(totalRedemptions)}
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Eligible for automated rollover
          </p>
        </div>
      </div>

      {/* Visual Cashflow Bar Strip */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-4">
        <h2 className="text-base font-bold text-on-surface">
          Projected Payout Distribution
        </h2>
        <div className="grid grid-cols-6 gap-3 items-end pt-4" style={{ height: 150 }}>
          {CASHFLOWS_12M.map((cf) => {
            const barHeight = Math.max(
              18,
              Math.round((cf.amountFcfa / maxAmount) * 100)
            );
            return (
              <div
                key={cf.id}
                className="flex flex-col items-center justify-end h-full gap-1.5"
              >
                <span className="text-[10px] font-medium text-on-surface-variant">
                  {(cf.amountFcfa / 1000).toFixed(0)}k
                </span>
                <div
                  className={`w-full max-w-[44px] rounded-t-xl transition-all ${
                    cf.eventType === "Coupon" ? "bg-primary" : "bg-tertiary"
                  }`}
                  style={{ height: `${barHeight}px` }}
                  title={`${cf.monthLabel}: ${formatFcfa(cf.amountFcfa)}`}
                />
                <span className="text-[11px] font-medium text-on-surface">
                  {cf.monthLabel}
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-5 pt-2 text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" /> OTA Coupon
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-tertiary" /> BTA Redemption
          </span>
        </div>
      </div>

      {/* Chronological Timeline List */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-4">
        <h2 className="text-base font-bold text-on-surface">
          Chronological Schedule
        </h2>

        <ol className="divide-y divide-outline-variant/40">
          {CASHFLOWS_12M.map((cf) => (
            <li
              key={cf.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-surface-container-high px-3 py-1.5 text-center shrink-0 min-w-[84px]">
                  <span className="block text-xs font-bold text-on-surface">
                    {cf.monthLabel}
                  </span>
                  <span className="block text-[10px] text-on-surface-variant">
                    {cf.date}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/portfolio/holdings/${cf.holdingId}`}
                      className="text-sm font-bold text-on-surface hover:text-primary transition-colors"
                    >
                      {cf.securityCode}
                    </Link>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        cf.eventType === "Coupon"
                          ? "bg-primary-container text-on-primary-container"
                          : "bg-tertiary-container text-on-tertiary-container"
                      }`}
                    >
                      {cf.eventType}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-on-surface-variant">
                    Destination: {cf.svtBank} SVT Settlement Account · {cf.status}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-base font-bold text-primary">
                  +{formatFcfa(cf.amountFcfa)}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
