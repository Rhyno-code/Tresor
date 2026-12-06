import React from "react";
import Link from "next/link";

const STEPS = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up on Tresor and complete a simple KYC (Know Your Customer) verification. Your identity is verified once and stored securely.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Browse Live Auction Rates",
    description:
      "View current treasury auction results from the BEAC (Banque des États de l'Afrique Centrale). Compare BTA short-term bills and OTA long-term bonds by maturity and yield.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Express Your Interest",
    description:
      "Select the instrument, maturity, and amount you wish to invest. Tresor submits your allocation request through an accredited SVT primary dealer bank on your behalf.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "SVT Bank Holds Your Securities",
    description:
      "Upon successful auction allocation, your government securities are held in custody by an accredited SVT bank (Spécialiste en Valeurs du Trésor) — a licensed primary dealer regulated by COBAC.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    step: "05",
    title: "Receive Coupon & Principal Payouts",
    description:
      "BTA securities pay the discount at maturity. OTA bonds pay periodic coupons plus principal at term. All payouts are credited directly to your registered bank account.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

const KEY_FACTS = [
  { label: "Minimum investment", value: "100,000 FCFA" },
  { label: "Settlement currency", value: "XAF (FCFA)" },
  { label: "Regulator", value: "BEAC / COBAC" },
  { label: "Custody model", value: "SVT Primary Dealers" },
  { label: "Payout schedule", value: "At maturity (BTA) / Semi-annual (OTA)" },
  { label: "Tax treatment", value: "Subject to Cameroonian tax law" },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-20 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/60 mb-4">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
            </svg>
            How It Works
          </span>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
          >
            Retail access to Cameroonian Treasuries
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Tresor bridges the gap between individual savers and the sovereign
            primary market — previously reserved exclusively for institutional
            primary dealers (SVT banks).
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line (desktop) */}
          <div className="hidden lg:block absolute left-[39px] top-10 bottom-10 w-px bg-gradient-to-b from-emerald-300 via-emerald-200 to-transparent dark:from-emerald-700 dark:via-emerald-900" />

          <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-1 lg:gap-0">
            {STEPS.map((s, idx) => (
              <div key={s.step} className="relative flex gap-6 lg:pb-10 last:lg:pb-0">
                {/* Step Icon Circle */}
                <div className="flex-none">
                  <div className="relative h-20 w-20 flex flex-col items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 shadow-sm">
                    {s.icon}
                    <span className="mt-1 text-[9px] font-bold tracking-widest text-emerald-500 dark:text-emerald-500 uppercase">
                      {s.step}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2 pb-4 lg:pb-0">
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                    {s.description}
                  </p>
                </div>

                {/* Step connector dots for mobile */}
                {idx < STEPS.length - 1 && (
                  <div className="lg:hidden absolute left-9 top-20 bottom-0 flex flex-col items-center gap-1 pt-2">
                    {[...Array(4)].map((_, i) => (
                      <span key={i} className="h-1 w-1 rounded-full bg-emerald-300 dark:bg-emerald-700" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key Facts Table */}
        <div className="mt-16 rounded-2xl border border-outline-variant/50 overflow-hidden">
          <div className="px-6 py-4 bg-neutral-50 dark:bg-neutral-900 border-b border-outline-variant/50">
            <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
              Key Programme Facts
            </h3>
          </div>
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {KEY_FACTS.map((f) => (
              <div key={f.label} className="flex items-center justify-between px-6 py-3.5 bg-transparent">
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {f.label}
                </span>
                <span className="text-xs font-medium text-neutral-900 dark:text-white">
                  {f.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/academy"
            className="inline-flex items-center gap-2 rounded-full border border-outline bg-transparent px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/8 transition-all ripple"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            Read the Academy Guide
          </Link>
          <Link
            href="/waitlist"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition-all ripple hover:shadow-md-1"
          >
            Get Early Access
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
