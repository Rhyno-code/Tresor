"use client";

import { useState } from "react";
import Link from "next/link";

export default function CalculatorPage() {
  const [amount, setAmount] = useState(1000);
  const [tenure, setTenure] = useState(12);
  const [rate, setRate] = useState(6.5);

  const effectiveAmount = Math.max(1000, amount);
  const interest = Math.round((effectiveAmount * (rate / 100) * (tenure / 12)));
  const total = effectiveAmount + interest;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-sm text-emerald-600 hover:underline">
        &larr; Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-neutral-900 dark:text-white">
        Yield Calculator
      </h1>
      <p className="text-neutral-600 dark:text-neutral-300 mt-2">
        Simulate your returns on sovereign Treasury issuances (BTA & OTA).
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl border border-outline-variant/50 md-card space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
                Investment Amount (FCFA)
              </label>
              <span className="text-xs text-neutral-500">Min: 1,000 FCFA</span>
            </div>
            <input
              type="number"
              min={1000}
              step={1000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              onBlur={() => {
                if (amount < 1000) setAmount(1000);
              }}
              className="mt-1 w-full md-input text-neutral-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
              Tenure (Months): {tenure} months
            </label>
            <input
              type="range"
              min="3"
              max="60"
              step="3"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
              Annual Interest Rate: {rate}%
            </label>
            <input
              type="range"
              min="4"
              max="11"
              step="0.25"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex flex-col justify-between shadow-lg">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Estimated Return
            </span>
            <div className="mt-4">
              <div className="text-xs text-emerald-100">Estimated Total Payout</div>
              <div className="text-3xl font-bold">{total.toLocaleString()} FCFA</div>
            </div>

            <div className="mt-4 pt-4 border-t border-emerald-500/40 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-emerald-200">Principal</div>
                <div className="text-lg font-bold">{effectiveAmount.toLocaleString()} FCFA</div>
              </div>
              <div>
                <div className="text-xs text-emerald-200">Net Interest</div>
                <div className="text-lg font-bold text-emerald-200">+{interest.toLocaleString()} FCFA</div>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-emerald-100/80 mt-6">
            Educational estimate. Actual auction yields are determined by primary dealer (SVT) bidding sessions.
          </div>
        </div>
      </div>
    </div>
  );
}
