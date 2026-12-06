"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useKyc } from "@/components/kyc/KycContext";

const QUESTIONS = [
  {
    key: "objective" as const,
    question: "1. What is your primary objective for investing in Cameroonian Treasury securities?",
    options: [
      { value: "preservation", label: "Short-term capital preservation & cash management" },
      { value: "income", label: "Predictable semi-annual or annual coupon income" },
      { value: "growth", label: "Multi-year sovereign wealth accumulation" },
    ],
  },
  {
    key: "horizon" as const,
    question: "2. What is your target investment holding horizon?",
    options: [
      { value: "short_bta", label: "3 to 12 months (13W, 26W, or 52W BTA focus)" },
      { value: "medium_ota", label: "2 to 5 years (Medium-term OTA bonds)" },
      { value: "long_ota", label: "5 to 10 years (Long-term OTA sovereign bonds)" },
    ],
  },
  {
    key: "btaMechanics" as const,
    question: "3. Knowledge check: How does a Bons du Trésor Assimilable (BTA) deliver its yield?",
    options: [
      {
        value: "discount_zero_coupon",
        label: "Issued at a discount below par; full face value is paid at maturity (zero-coupon)",
      },
      {
        value: "monthly_dividend",
        label: "Variable monthly dividends tied to equity market performance",
      },
    ],
  },
  {
    key: "liquidityUnderstanding" as const,
    question: "4. Liquidity check: What happens if you wish to exit an OTA bond before its maturity date?",
    options: [
      {
        value: "secondary_otc",
        label: "Sold via my SVT bank on the secondary market at prevailing market prices/rates",
      },
      {
        value: "instant_atm",
        label: "Withdrawn instantaneously from any ATM with zero price fluctuation",
      },
    ],
  },
  {
    key: "netWorthShare" as const,
    question: "5. Approximately what share of your liquid savings do you plan to allocate to Treasury securities?",
    options: [
      { value: "under_15", label: "Under 15% of liquid savings" },
      { value: "15_to_40", label: "Between 15% and 40% of liquid savings" },
      { value: "over_40", label: "More than 40% of liquid savings" },
    ],
  },
];

function computeSuitabilityTier(horizon: string, objective: string): string {
  if (horizon === "short_bta" || objective === "preservation") {
    return "Prudent Sovereign Saver (BTA 13W–52W Priority)";
  }
  if (horizon === "long_ota") {
    return "Long-Horizon Fixed-Income Investor (BTA & OTA 2Y–10Y Cleared)";
  }
  return "Balanced Sovereign Income Investor (BTA & OTA 2Y–5Y Cleared)";
}

export default function KycStep5SuitabilityPage() {
  const router = useRouter();
  const { state, updateSuitability, markStepComplete } = useKyc();
  const s = state.suitability;

  const computedTier = computeSuitabilityTier(s.horizon, s.objective);
  const allAnswered =
    Boolean(s.objective) &&
    Boolean(s.horizon) &&
    Boolean(s.btaMechanics) &&
    Boolean(s.liquidityUnderstanding) &&
    Boolean(s.netWorthShare);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered || !s.acknowledgedRisk) return;
    updateSuitability({ tier: computedTier });
    markStepComplete("step-5", true);
    router.push("/onboarding/kyc/status");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          Step 5 of 5 · COSUMAF Investor Protection
        </span>
        <h1 className="mt-1 text-2xl font-bold text-on-surface">
          Investor Suitability Test
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Under COSUMAF financial market rules, primary dealers assess your fixed-income understanding, liquidity needs, and maturity horizon before opening sovereign auction access.
        </p>
      </div>

      {/* Questionnaire */}
      <div className="space-y-6">
        {QUESTIONS.map((q) => {
          const currentVal = s[q.key];
          return (
            <fieldset
              key={q.key}
              className="pt-4 border-t border-outline-variant/40 space-y-2.5"
            >
              <legend className="text-sm font-bold text-on-surface">
                {q.question}
              </legend>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt) => {
                  const selected = currentVal === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-start gap-3 rounded-2xl border p-3.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                        selected
                          ? "bg-secondary-container/80 border-primary/50 text-on-secondary-container font-medium"
                          : "bg-surface-container-lowest/60 border-outline-variant/60 text-on-surface-variant hover:bg-on-surface/5"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.key}
                        value={opt.value}
                        checked={selected}
                        onChange={() =>
                          updateSuitability({ [q.key]: opt.value })
                        }
                        className="mt-0.5 h-4 w-4 accent-emerald-700 shrink-0"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>

              {/* Educational micro-feedback on knowledge questions */}
              {q.key === "btaMechanics" && s.btaMechanics === "monthly_dividend" && (
                <p className="text-xs text-primary bg-primary-container/40 rounded-xl px-3 py-2">
                  Note: BTA bills are zero-coupon sovereign instruments — they are purchased at a discount below face value and pay full par value at maturity.
                </p>
              )}
              {q.key === "liquidityUnderstanding" &&
                s.liquidityUnderstanding === "instant_atm" && (
                  <p className="text-xs text-primary bg-primary-container/40 rounded-xl px-3 py-2">
                    Note: Treasury bonds lock in capital until maturity unless sold through your SVT dealer bank on the OTC secondary market, where market rates apply.
                  </p>
                )}
            </fieldset>
          );
        })}
      </div>

      {/* Live Suitability Profile Preview */}
      <div className="rounded-2xl bg-primary-container/45 border border-primary/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-primary">
            Assigned COSUMAF Suitability Profile
          </span>
          <p className="mt-0.5 text-sm font-bold text-on-surface">
            {computedTier}
          </p>
        </div>
        <span className="self-start sm:self-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-on-primary">
          Eligible for Retail SVT Pool
        </span>
      </div>

      {/* Mandatory Regulatory Acknowledgement */}
      <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer pt-2 border-t border-outline-variant/40">
        <input
          type="checkbox"
          required
          checked={s.acknowledgedRisk}
          onChange={(e) =>
            updateSuitability({ acknowledgedRisk: e.target.checked })
          }
          className="mt-0.5 h-4 w-4 accent-emerald-700 rounded"
        />
        <span>
          I understand that Tresor does not hold client funds, that custody and auction execution occur exclusively via my selected COBAC-licensed SVT bank, and that early exit prior to maturity is subject to secondary market liquidity.
        </span>
      </label>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/onboarding/kyc/step-4"
          className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          &larr; Previous Step
        </Link>

        <button
          type="submit"
          disabled={!allAnswered || !s.acknowledgedRisk}
          className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 disabled:opacity-45 disabled:pointer-events-none transition-all cursor-pointer"
        >
          <span>Submit Dossier &amp; Track SVT Verification</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </form>
  );
}
