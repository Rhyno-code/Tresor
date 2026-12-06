import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import SecuritiesOverview from "@/components/home/SecuritiesOverview";
import LiveRates from "@/components/home/LiveRates";
import SVTPartners from "@/components/home/SVTPartners";

export default function Home() {
  return (
    <main className="flex-1 w-full">
      {/* 1. Hero — live ticker, value props, yield calculator, SVT badges */}
      <HeroSection />

      {/* 2. How It Works — retail access, SVT custody, payout mechanics */}
      <HowItWorks />

      {/* 3. Securities Overview — BTA vs OTA comparison */}
      <SecuritiesOverview />

      {/* 4. Live Rates & Yields — rate board, historical averages */}
      <LiveRates />

      {/* 5. SVT Partner Banks — accredited primary dealers */}
      <SVTPartners />
    </main>
  );
}
