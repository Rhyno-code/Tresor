"use client";

import Link from "next/link";
import { KYC_STEPS, useKyc } from "@/components/kyc/KycContext";

export default function KycStatusTrackerPage() {
  const { state, completedCount, nextIncompleteHref, setSvtApproved } = useKyc();
  const allStepsSubmitted = completedCount === KYC_STEPS.length;

  const pipelineStages = [
    {
      title: "1. Personal Profile & Residential Address",
      detail: state.profile.firstName
        ? `${state.profile.firstName} ${state.profile.lastName} · ${state.profile.city}, ${state.profile.region}`
        : "Awaiting personal identification details",
      done: state.completedSteps["step-1"],
      href: "/onboarding/kyc/step-1",
    },
    {
      title: "2. CNI / Passport & DGI Tax NIU Screening",
      detail: state.identity.niuCode
        ? `NIU: ${state.identity.niuCode} · Doc #${state.identity.docNumber || "Submitted"}`
        : "Awaiting CNI upload and 14-character DGI NIU",
      done: state.completedSteps["step-2"],
      href: "/onboarding/kyc/step-2",
    },
    {
      title: "3. CEMAC Bank RIB & Mobile Money Ownership Match",
      detail: state.completedSteps["step-3"]
        ? `${state.banking.svtBank} (Code ${state.banking.bankCode}) · ${state.banking.momoProvider}`
        : "Awaiting 23-digit RIB and Mobile Money linking",
      done: state.completedSteps["step-3"],
      href: "/onboarding/kyc/step-3",
    },
    {
      title: "4. Biometric Liveness Anti-Spoofing Check",
      detail: state.completedSteps["step-4"]
        ? `Verified (${state.liveness.confidence} PAD match)`
        : "Awaiting facial liveness check",
      done: state.completedSteps["step-4"],
      href: "/onboarding/kyc/step-4",
    },
    {
      title: "5. COSUMAF Investor Suitability Clearance",
      detail: state.completedSteps["step-5"]
        ? state.suitability.tier || "Balanced Sovereign Income Investor"
        : "Awaiting suitability questionnaire",
      done: state.completedSteps["step-5"],
      href: "/onboarding/kyc/step-5",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Status Banner Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium ${
                  state.svtApproved
                    ? "bg-primary text-on-primary"
                    : allStepsSubmitted
                    ? "bg-secondary-container text-on-secondary-container"
                    : "bg-tertiary-container text-on-tertiary-container"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {state.svtApproved
                  ? "SVT Custody Account Active"
                  : allStepsSubmitted
                  ? "Under SVT Compliance Review (Est. 24–48h)"
                  : `${completedCount} of 5 KYC Steps Submitted`}
              </span>
              <span className="text-xs font-mono text-on-surface-variant">
                Ref: {state.applicationId}
              </span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
              SVT Account Verification Tracker
            </h1>
            <p className="mt-1.5 text-sm text-on-surface-variant max-w-2xl leading-relaxed">
              {state.svtApproved
                ? `Your sovereign securities custody account with ${state.banking.svtBank} is active and cleared to participate in upcoming BEAC BTA and OTA auctions.`
                : allStepsSubmitted
                ? `Your complete COSUMAF/BEAC onboarding dossier has been transmitted to ${state.banking.svtBank} for primary dealer custody account provisioning.`
                : "Complete all five onboarding steps so we can transmit your encrypted KYC packet to your chosen SVT dealer bank."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!allStepsSubmitted ? (
              <Link
                href={nextIncompleteHref}
                className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
              >
                <span>Finish Remaining Steps</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setSvtApproved(!state.svtApproved)}
                className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
              >
                {state.svtApproved
                  ? "Revert to In-Review State"
                  : "Simulate SVT Bank Approval"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Two-Column Tracker Pipeline + Dossier Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Timeline (2 cols) */}
        <div className="lg:col-span-2 md-card rounded-2xl border border-outline-variant/50 p-6 space-y-5">
          <h2 className="text-base font-bold text-on-surface">
            Verification Pipeline
          </h2>

          <ol className="space-y-4">
            {pipelineStages.map((stage) => (
              <li
                key={stage.title}
                className="flex items-start justify-between gap-4 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/60 p-4"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      stage.done
                        ? "bg-primary text-on-primary"
                        : "border border-outline text-on-surface-variant"
                    }`}
                  >
                    {stage.done ? (
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      "•"
                    )}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-on-surface">
                      {stage.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-on-surface-variant">
                      {stage.detail}
                    </p>
                  </div>
                </div>

                <Link
                  href={stage.href}
                  className="shrink-0 text-xs font-medium text-primary hover:underline"
                >
                  {stage.done ? "Edit" : "Complete"}
                </Link>
              </li>
            ))}

            {/* Stage 6: SVT Primary Dealer Provisioning */}
            <li
              className={`flex items-start justify-between gap-4 rounded-2xl border p-4 ${
                state.svtApproved
                  ? "border-primary/40 bg-primary-container/35"
                  : "border-outline-variant/40 bg-surface-container-lowest/60"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    state.svtApproved
                      ? "bg-primary text-on-primary"
                      : allStepsSubmitted
                      ? "bg-secondary-container text-on-secondary-container"
                      : "border border-outline text-on-surface-variant"
                  }`}
                >
                  {state.svtApproved ? "✓" : "6"}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-on-surface">
                    6. SVT Securities Custody Sub-Account Provisioning
                  </h3>
                  <p className="mt-0.5 text-xs text-on-surface-variant">
                    {state.svtApproved
                      ? `Cleared by ${state.banking.svtBank} — BEAC Central Depository sub-account active.`
                      : allStepsSubmitted
                      ? `Queued with ${state.banking.svtBank} compliance desk (typical SLA: 1–2 business days).`
                      : "Unlocks automatically once Steps 1–5 are submitted."}
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-full bg-surface-container-high px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant">
                {state.svtApproved
                  ? "Active"
                  : allStepsSubmitted
                  ? "In Review"
                  : "Locked"}
              </span>
            </li>
          </ol>
        </div>

        {/* Right Dossier Summary Card */}
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-base font-bold text-on-surface">
              Custody Dossier Summary
            </h2>

            <dl className="divide-y divide-outline-variant/40 text-xs">
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-on-surface-variant">Selected SVT Bank</dt>
                <dd className="font-bold text-on-surface text-right">
                  {state.banking.svtBank}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-on-surface-variant">Regulators</dt>
                <dd className="font-medium text-on-surface text-right">
                  COSUMAF · COBAC · BEAC
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-on-surface-variant">Tax NIU</dt>
                <dd className="font-mono font-medium text-on-surface text-right">
                  {state.identity.niuCode || "Not yet entered"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-on-surface-variant">Alert Channel</dt>
                <dd className="font-medium text-on-surface text-right">
                  {state.banking.momoPhone
                    ? `${state.banking.momoProvider}`
                    : "Email & SMS"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-on-surface-variant">Suitability Tier</dt>
                <dd className="font-medium text-primary text-right max-w-[160px]">
                  {state.suitability.tier || "Pending Step 5"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-outline-variant/50">
            <Link
              href="/dashboard"
              className="ripple flex h-10 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all"
            >
              Return to Investor Dashboard
            </Link>
            <Link
              href="/onboarding/kyc"
              className="ripple flex h-10 w-full items-center justify-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
            >
              Back to KYC Hub
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
