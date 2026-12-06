import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secondary Market P2P Order Book | Tresor",
  description:
    "Trade existing Cameroonian BTA & OTA sovereign securities peer-to-peer with T+2 BEAC CRCT Delivery-versus-Payment clearing.",
};

export default function MarketplaceLayout({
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
