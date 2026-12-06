"use client";

import Link from "next/link";
import { KYC_STEPS, useKyc } from "@/components/kyc/KycContext";

export default function KycHubPage() {
  const { state, completedCount, nextIncompleteHref } = useKyc();
  const totalSteps = KYC_STEPS.length;
  const progressPct = Math.round((completedCount / totalSteps) * 100);
  const allComplete = completedCount === totalSteps;

  return (
    <div className="space-y-6">
      {/* Hero / Progress Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary-container px-3 py-0.5 text-xs font-medium text-on-tertiary-container">
              Application ID: {state.applicationId}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
              COSUMAF &amp; BEAC Investor KYC Hub
            </h1>
            <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">
              Complete the five regulatory verification steps below so your accredited{" "}
              <strong>Spécialiste en Valeurs du Trésor (SVT)</strong> partner bank can
              open your sovereign securities custody sub-account for BTA and OTA auctions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <Link
              href={nextIncompleteHref}
              className="ripple inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
            >
              <span>
                {allComplete
                  ? "Open SVT Verification Tracker"
                  : completedCount === 0
                  ? "Start Verification"
                  : "Continue Verification"}
              </span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <span className="text-xs text-on-surface-variant text-center lg:text-right">
              Estimated time: ~7 minutes total
            </span>
          </div>
        </div>

        {/* Linear Progress Bar (M3) */}
        <div className="mt-6 pt-6 border-t border-outline-variant/50">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-on-surface">
              Onboarding Completion
            </span>
            <span className="font-bold text-primary">
              {completedCount} / {totalSteps} steps ({progressPct}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 5 Step Cards + SVT Status Tracker Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {KYC_STEPS.map((step) => {
          const isDone = state.completedSteps[step.id];

          return (
            <Link
              key={step.id}
              href={step.href}
              className="md-card md-card-interactive group rounded-2xl border border-outline-variant/50 hover:border-primary/40 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        isDone
                          ? "bg-primary text-on-primary"
                          : "bg-primary-container text-on-primary-container"
                      }`}
                    >
                      {isDone ? (
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        `0${step.number}`
                      )}
                    </span>
                    <span className="text-xs font-medium text-on-surface-variant">
                      Step {step.number} · {step.estMinutes}
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      isDone
                        ? "bg-secondary-container text-on-secondary-container"
                        : "bg-surface-container-high text-on-surface-variant"
                    }`}
                  >
                    {isDone ? "Completed" : "Required"}
                  </span>
                </div>

                <h2 className="mt-3 text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                  {step.title}
                </h2>
                <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">
                  {step.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between text-xs font-medium text-primary">
                <span>{isDone ? "Review or edit step" : "Complete step"}</span>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                  &rarr;
                </span>
              </div>
            </Link>
          );
        })}

        {/* SVT Account Verification Tracker Card */}
        <Link
          href="/onboarding/kyc/status"
          className="md-card md-card-interactive group rounded-2xl border border-primary/30 p-5 flex flex-col justify-between gap-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <span className="text-xs font-medium text-on-surface-variant">
                  Custody Pipeline
                </span>
              </div>

              <span className="rounded-full bg-tertiary-container px-2.5 py-0.5 text-[11px] font-medium text-on-tertiary-container">
                {state.svtApproved
                  ? "SVT Active"
                  : allComplete
                  ? "In SVT Review"
                  : "Awaiting Steps"}
              </span>
            </div>

            <h2 className="mt-3 text-base font-bold text-on-surface group-hover:text-primary transition-colors">
              SVT Account Verification Tracker
            </h2>
            <p className="mt-1 text-xs text-on-surface-variant leading-relaxed">
              Monitor COBAC/COSUMAF compliance clearance and securities custody
              account provisioning with {state.banking.svtBank || "your SVT bank"}.
            </p>
          </div>

          <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between text-xs font-medium text-primary">
            <span>View live verification status</span>
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              &rarr;
            </span>
          </div>
        </Link>
      </div>

      {/* Regulatory & Encryption Footnote */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-container/70 text-primary">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-on-surface">
              Encrypted Non-Custodial Transmission
            </h3>
            <p className="mt-0.5 text-xs text-on-surface-variant leading-relaxed">
              Your identity documents, biometric liveness hash, and RIB are encrypted end-to-end and shared exclusively with your chosen COBAC-licensed SVT dealer bank for regulatory account opening.
            </p>
          </div>
        </div>
        <Link
          href="/legal#privacy"
          className="ripple shrink-0 rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
