import type { Metadata } from "next";
import { KycProvider } from "@/components/kyc/KycContext";
import KycShell from "@/components/kyc/KycShell";

export const metadata: Metadata = {
  title: "Investor KYC & SVT Onboarding | Tresor",
  description:
    "COSUMAF & BEAC compliant investor onboarding, biometric liveness check, and SVT primary dealer custody verification.",
};

export default function KycLayout({ children }: { children: React.ReactNode }) {
  return (
    <KycProvider>
      <KycShell>{children}</KycShell>
    </KycProvider>
  );
}
