"use client";

import { useEffect, useState } from "react";
import ToggleButton from "@/components/ui/ToggleButton";
import {
  formatFcfa,
  INITIAL_HOLDINGS,
  readStoredList,
  SecurityHolding,
  writeStoredList,
} from "@/components/portal/portalData";

export default function BtaAutoRollPage() {
  const [holdings, setHoldings] = useState<SecurityHolding[]>(INITIAL_HOLDINGS);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setHoldings(readStoredList("tresor_holdings_v1", INITIAL_HOLDINGS));
  }, []);

  const btaHoldings = holdings.filter((h) => h.type === "BTA");

  const updateHolding = (id: string, patch: Partial<SecurityHolding>) => {
    setSavedBanner(false);
    const next = holdings.map((h) => (h.id === id ? { ...h, ...patch } : h));
    setHoldings(next);
    writeStoredList("tresor_holdings_v1", next);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-0.5 text-xs font-medium text-on-secondary-container">
          Automated Sovereign Compounding
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
          BTA Auto-Reinvestment (Auto-Roll)
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant max-w-2xl">
          Instruct your SVT custodian bank to automatically submit a Non-Competitive Bid (NCB) in the next equivalent BEAC BTA auction upon maturity, eliminating idle cash drag.
        </p>
      </div>

      {savedBanner && (
        <div
          role="status"
          className="rounded-2xl bg-primary-container/60 border border-primary/30 px-5 py-3 text-xs sm:text-sm font-medium text-on-primary-container"
        >
          Auto-Roll standing instructions saved and synced with your SVT custody preferences.
        </div>
      )}

      {/* BTA Position Auto-Roll Cards */}
      <div className="space-y-4">
        {btaHoldings.map((h) => (
          <div
            key={h.id}
            className="md-card rounded-2xl border border-outline-variant/50 p-6 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-bold text-on-primary-container">
                    {h.code}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    Matures {h.maturityDate} ({h.daysRemaining}d)
                  </span>
                </div>
                <h2 className="mt-1.5 text-lg font-bold text-on-surface">
                  {h.name}
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Face Value: <strong className="text-on-surface">{formatFcfa(h.nominalFcfa)}</strong> · Custodian: {h.svtBank}
                </p>
              </div>

              <ToggleButton
                variant="switch"
                size="md"
                pressed={h.autoRoll}
                onPressedChange={(pressed) =>
                  updateHolding(h.id, { autoRoll: pressed })
                }
                pressedLabel="Auto-Roll Enabled"
                unpressedLabel="Auto-Roll Off"
              />
            </div>

            {h.autoRoll && (
              <div className="pt-4 border-t border-outline-variant/40 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5">
                    Rollover Mode
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        {
                          value: "principal_only",
                          label: "Roll Principal Only (Payout Gain)",
                        },
                        {
                          value: "principal_and_yield",
                          label: "Compound Full Par Redemption",
                        },
                      ] as const
                    ).map((mode) => {
                      const active = h.autoRollMode === mode.value;
                      return (
                        <button
                          key={mode.value}
                          type="button"
                          onClick={() =>
                            updateHolding(h.id, { autoRollMode: mode.value })
                          }
                          className={`ripple rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-secondary-container text-on-secondary-container"
                              : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`floor-${h.id}`}
                    className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                  >
                    Minimum Floor Yield Guardrail: {h.minFloorRatePct.toFixed(2)}%
                  </label>
                  <input
                    id={`floor-${h.id}`}
                    type="range"
                    min={4.5}
                    max={7.5}
                    step={0.25}
                    value={h.minFloorRatePct}
                    onChange={(e) =>
                      updateHolding(h.id, {
                        minFloorRatePct: Number(e.target.value),
                      })
                    }
                    className="w-full accent-emerald-700"
                  />
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Auto-roll pauses and credits cash to your wallet if BEAC clearing yield falls below {h.minFloorRatePct.toFixed(2)}%.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setSavedBanner(true)}
          className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
        >
          Save Standing Rollover Instructions
        </button>
      </div>
    </div>
  );
}
