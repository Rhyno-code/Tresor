import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sovereign Portfolio & Allocations | Tresor",
  description:
    "Track BTA & OTA sovereign holdings, SVT custody certificates, 12-month coupon cashflows, and automated maturity rollover.",
};

export default function PortfolioLayout({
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
