import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant/50">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">
            Investor Dashboard
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Track your sovereign learning progress and expressed waitlist interests
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/onboarding/kyc"
            className="ripple inline-flex items-center gap-2 rounded-full border border-outline px-4 py-2 text-xs sm:text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            COSUMAF / BEAC KYC Hub
          </Link>
          <Link
            href="/auctions"
            className="ripple inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
          >
            <span>+</span> Place Auction Bid
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <div className="p-5 rounded-2xl border border-outline-variant/50 md-card">
          <div className="text-xs text-on-surface-variant uppercase font-medium">
            Expressed Demand
          </div>
          <div className="text-2xl font-bold mt-1 text-primary">
            2,500,000 FCFA
          </div>
          <div className="text-xs text-on-surface-variant mt-1">
            1 active waitlist submission
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-outline-variant/50 md-card">
          <div className="text-xs text-on-surface-variant uppercase font-medium">
            Academy Progress
          </div>
          <div className="text-2xl font-bold mt-1 text-on-surface">
            3 of 8 Modules
          </div>
          <div className="text-xs text-on-surface-variant mt-1">
            Sovereign Debt Foundations
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-outline-variant/50 md-card">
          <div className="text-xs text-on-surface-variant uppercase font-medium">
            Preferred SVT Dealer
          </div>
          <div className="text-2xl font-bold mt-1 text-on-surface">
            SCB Cameroun
          </div>
          <div className="text-xs text-on-surface-variant mt-1">
            Primary banking channel
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-bold text-on-surface mb-4">
          Upcoming BEAC Treasury Auctions
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-outline-variant/50 md-card">
          <table className="min-w-full divide-y divide-outline-variant/50 text-left text-xs sm:text-sm">
            <thead className="bg-surface-container-low/80 font-medium text-on-surface-variant">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Instrument</th>
                <th className="px-4 py-3">Tenure</th>
                <th className="px-4 py-3">Est. Yield</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-on-surface">
              <tr>
                <td className="px-4 py-3 font-mono font-medium">CM-BTA-52-2026</td>
                <td className="px-4 py-3">BTA 52-Week Bill</td>
                <td className="px-4 py-3">364 Days</td>
                <td className="px-4 py-3 text-primary font-bold">6.75%</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container text-xs font-medium">
                    Open for Interest
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono font-medium">CM-OTA-05-2031</td>
                <td className="px-4 py-3">OTA 5-Year Bond</td>
                <td className="px-4 py-3">1825 Days</td>
                <td className="px-4 py-3 text-primary font-bold">7.20%</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-medium">
                    Announced
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
