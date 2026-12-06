"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KYC_STEPS, useKyc } from "./KycContext";

export default function KycShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/onboarding/kyc";
  const { state, completedCount } = useKyc();

  const isHub = pathname === "/onboarding/kyc";
  const isStatus = pathname === "/onboarding/kyc/status";
  const progressPct = Math.round((completedCount / KYC_STEPS.length) * 100);

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10">
      {/* Top Post-Login Compliance Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-outline-variant/50">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/dashboard"
            className="font-medium text-primary hover:underline"
          >
            Dashboard
          </Link>
          <span className="text-outline" aria-hidden="true">
            /
          </span>
          <Link
            href="/onboarding/kyc"
            className={`font-medium transition-colors ${
              isHub
                ? "text-on-surface"
                : "text-primary hover:underline"
            }`}
          >
            KYC Hub
          </Link>
          <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            COSUMAF · BEAC Compliant
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-on-surface-variant">
          <span>
            <strong className="text-on-surface">{completedCount}</strong> of{" "}
            {KYC_STEPS.length} steps complete ({progressPct}%)
          </span>
          <Link
            href="/onboarding/kyc/status"
            className={`ripple inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
              isStatus
                ? "bg-secondary-container text-on-secondary-container"
                : "border border-outline text-primary hover:bg-primary/8"
            }`}
          >
            SVT Tracker
          </Link>
        </div>
      </div>

      {/* Horizontal M3 Stepper Strip on Sub-Routes */}
      {!isHub && (
        <nav
          aria-label="KYC onboarding steps"
          className="mt-5 md-card rounded-2xl border border-outline-variant/50 p-3 overflow-x-auto"
        >
          <ol className="flex items-center gap-1.5 min-w-max">
            {KYC_STEPS.map((step) => {
              const active = pathname === step.href;
              const done = state.completedSteps[step.id];

              return (
                <li key={step.id} className="flex items-center gap-1.5">
                  <Link
                    href={step.href}
                    aria-current={active ? "step" : undefined}
                    className={`ripple inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-primary text-on-primary shadow-md-1"
                        : done
                        ? "bg-secondary-container text-on-secondary-container hover:brightness-[0.97]"
                        : "text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                        active
                          ? "bg-on-primary/20 text-on-primary"
                          : done
                          ? "bg-primary text-on-primary"
                          : "border border-outline text-on-surface-variant"
                      }`}
                    >
                      {done && !active ? (
                        <svg
                          className="h-3 w-3"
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
                        step.number
                      )}
                    </span>
                    <span>{step.shortLabel}</span>
                  </Link>
                  <span className="text-outline-variant text-xs" aria-hidden="true">
                    &rarr;
                  </span>
                </li>
              );
            })}

            <li>
              <Link
                href="/onboarding/kyc/status"
                aria-current={isStatus ? "step" : undefined}
                className={`ripple inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isStatus
                    ? "bg-primary text-on-primary shadow-md-1"
                    : "text-on-surface-variant hover:bg-on-surface/8"
                }`}
              >
                <span>SVT Status</span>
              </Link>
            </li>
          </ol>
        </nav>
      )}

      {/* Page Body */}
      <div className="mt-6">{children}</div>
    </div>
  );
}
