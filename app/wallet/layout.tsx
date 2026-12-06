import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wallet & SVT Settlement Hub | Tresor",
  description:
    "Manage SVT segregated settlement balances, Mobile Money and CEMAC RIB wire deposits, payouts, and monthly PDF account statements.",
};

export default function WalletLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {children}
    </div>
  );
}
