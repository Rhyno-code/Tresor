"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type StepId = "step-1" | "step-2" | "step-3" | "step-4" | "step-5";

export interface KycStepMeta {
  id: StepId;
  number: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  href: string;
  estMinutes: string;
}

export const KYC_STEPS: KycStepMeta[] = [
  {
    id: "step-1",
    number: 1,
    shortLabel: "Profile & Address",
    title: "Personal Profile & Address",
    subtitle: "Legal identity, residency status, occupation, and residential address.",
    href: "/onboarding/kyc/step-1",
    estMinutes: "1 min",
  },
  {
    id: "step-2",
    number: 2,
    shortLabel: "CNI & Tax NIU",
    title: "CNI Upload & Tax NIU Code",
    subtitle: "Government ID scans (front/back) and 14-character DGI Tax NIU.",
    href: "/onboarding/kyc/step-2",
    estMinutes: "2 min",
  },
  {
    id: "step-3",
    number: 3,
    shortLabel: "RIB & Mobile Money",
    title: "Bank RIB & Mobile Money Linking",
    subtitle: "Preferred SVT dealer bank, 23-digit CEMAC RIB, and MoMo/OM alerts.",
    href: "/onboarding/kyc/step-3",
    estMinutes: "1 min",
  },
  {
    id: "step-4",
    number: 4,
    shortLabel: "Liveness Check",
    title: "Biometric Liveness Check",
    subtitle: "Real-time facial presence & anti-spoofing check matching your ID.",
    href: "/onboarding/kyc/step-4",
    estMinutes: "1 min",
  },
  {
    id: "step-5",
    number: 5,
    shortLabel: "Suitability Test",
    title: "Investor Suitability Test",
    subtitle: "COSUMAF fixed-income knowledge, horizon, and risk assessment.",
    href: "/onboarding/kyc/step-5",
    estMinutes: "2 min",
  },
];

export interface KycState {
  completedSteps: Record<StepId, boolean>;
  svtApproved: boolean;
  applicationId: string;
  profile: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    nationality: string;
    residency: "cemac" | "diaspora";
    occupation: string;
    sourceOfFunds: string;
    addressLine: string;
    city: string;
    region: string;
    phone: string;
  };
  identity: {
    docType: "cni" | "passport" | "residence_card";
    docNumber: string;
    expiryDate: string;
    frontFileName: string;
    backFileName: string;
    niuCode: string;
  };
  banking: {
    svtBank: string;
    bankCode: string;
    branchCode: string;
    accountNumber: string;
    ribKey: string;
    ribFileName: string;
    momoProvider: "MTN Mobile Money" | "Orange Money";
    momoPhone: string;
    accountNameConfirmed: boolean;
  };
  liveness: {
    verified: boolean;
    verifiedAt: string;
    confidence: string;
    method: "camera" | "guided" | "";
  };
  suitability: {
    objective: string;
    horizon: string;
    btaMechanics: string;
    liquidityUnderstanding: string;
    netWorthShare: string;
    acknowledgedRisk: boolean;
    tier: string;
  };
}

const DEFAULT_STATE: KycState = {
  completedSteps: {
    "step-1": false,
    "step-2": false,
    "step-3": false,
    "step-4": false,
    "step-5": false,
  },
  svtApproved: false,
  applicationId: "TR-CM-2026-8492",
  profile: {
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    nationality: "Cameroon",
    residency: "cemac",
    occupation: "",
    sourceOfFunds: "Salary & Employment",
    addressLine: "",
    city: "Douala",
    region: "Littoral",
    phone: "",
  },
  identity: {
    docType: "cni",
    docNumber: "",
    expiryDate: "",
    frontFileName: "",
    backFileName: "",
    niuCode: "",
  },
  banking: {
    svtBank: "SCB Cameroun",
    bankCode: "10002",
    branchCode: "",
    accountNumber: "",
    ribKey: "",
    ribFileName: "",
    momoProvider: "MTN Mobile Money",
    momoPhone: "",
    accountNameConfirmed: false,
  },
  liveness: {
    verified: false,
    verifiedAt: "",
    confidence: "99.4%",
    method: "",
  },
  suitability: {
    objective: "preservation",
    horizon: "short_bta",
    btaMechanics: "",
    liquidityUnderstanding: "",
    netWorthShare: "15_to_40",
    acknowledgedRisk: false,
    tier: "",
  },
};

const STORAGE_KEY = "tresor_kyc_v1";

interface KycContextValue {
  state: KycState;
  hydrated: boolean;
  completedCount: number;
  nextIncompleteHref: string;
  updateProfile: (patch: Partial<KycState["profile"]>) => void;
  updateIdentity: (patch: Partial<KycState["identity"]>) => void;
  updateBanking: (patch: Partial<KycState["banking"]>) => void;
  updateLiveness: (patch: Partial<KycState["liveness"]>) => void;
  updateSuitability: (patch: Partial<KycState["suitability"]>) => void;
  markStepComplete: (step: StepId, done?: boolean) => void;
  setSvtApproved: (approved: boolean) => void;
  resetKyc: () => void;
}

const KycContext = createContext<KycContextValue | null>(null);

export function KycProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<KycState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<KycState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          completedSteps: { ...prev.completedSteps, ...parsed.completedSteps },
          profile: { ...prev.profile, ...parsed.profile },
          identity: { ...prev.identity, ...parsed.identity },
          banking: { ...prev.banking, ...parsed.banking },
          liveness: { ...prev.liveness, ...parsed.liveness },
          suitability: { ...prev.suitability, ...parsed.suitability },
        }));
      }
    } catch {
      // Ignore storage parse errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const completedCount = KYC_STEPS.filter((s) => state.completedSteps[s.id]).length;
  const firstIncomplete = KYC_STEPS.find((s) => !state.completedSteps[s.id]);
  const nextIncompleteHref = firstIncomplete
    ? firstIncomplete.href
    : "/onboarding/kyc/status";

  const value: KycContextValue = {
    state,
    hydrated,
    completedCount,
    nextIncompleteHref,
    updateProfile: (patch) =>
      setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
    updateIdentity: (patch) =>
      setState((s) => ({ ...s, identity: { ...s.identity, ...patch } })),
    updateBanking: (patch) =>
      setState((s) => ({ ...s, banking: { ...s.banking, ...patch } })),
    updateLiveness: (patch) =>
      setState((s) => ({ ...s, liveness: { ...s.liveness, ...patch } })),
    updateSuitability: (patch) =>
      setState((s) => ({ ...s, suitability: { ...s.suitability, ...patch } })),
    markStepComplete: (step, done = true) =>
      setState((s) => ({
        ...s,
        completedSteps: { ...s.completedSteps, [step]: done },
      })),
    setSvtApproved: (approved) =>
      setState((s) => ({ ...s, svtApproved: approved })),
    resetKyc: () => {
      setState(DEFAULT_STATE);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    },
  };

  return <KycContext.Provider value={value}>{children}</KycContext.Provider>;
}

export function useKyc() {
  const ctx = useContext(KycContext);
  if (!ctx) {
    throw new Error("useKyc must be used within a KycProvider");
  }
  return ctx;
}
