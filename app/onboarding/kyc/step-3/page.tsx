"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useKyc } from "@/components/kyc/KycContext";

const SVT_DEALERS = [
  { name: "SCB Cameroun", bankCode: "10002", tag: "Attijariwafa Group" },
  { name: "Société Générale Cameroun", bankCode: "10003", tag: "SG Group" },
  { name: "Ecobank Cameroun", bankCode: "10029", tag: "Pan-African" },
  { name: "UBA Cameroun", bankCode: "10033", tag: "UBA Group" },
  { name: "CCA Bank", bankCode: "10039", tag: "National Network" },
];

export default function KycStep3Page() {
  const router = useRouter();
  const { state, updateBanking, markStepComplete } = useKyc();
  const b = state.banking;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    markStepComplete("step-3", true);
    router.push("/onboarding/kyc/step-4");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          Step 3 of 5 · Settlement &amp; Custody Rails
        </span>
        <h1 className="mt-1 text-2xl font-bold text-on-surface">
          Bank RIB &amp; Mobile Money Linking
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Select your accredited SVT primary dealer bank, enter your 23-digit CEMAC RIB for coupon and maturity payouts, and link a Mobile Money number for instant alerts.
        </p>
      </div>

      {/* Accredited SVT Bank Selector */}
      <div>
        <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-2">
          Preferred SVT Primary Dealer Custodian
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SVT_DEALERS.map((dealer) => {
            const selected = b.svtBank === dealer.name;
            return (
              <button
                key={dealer.name}
                type="button"
                onClick={() =>
                  updateBanking({
                    svtBank: dealer.name,
                    bankCode: dealer.bankCode,
                  })
                }
                className={`ripple rounded-2xl p-3.5 text-left transition-all cursor-pointer border ${
                  selected
                    ? "bg-secondary-container text-on-secondary-container border-primary/50 shadow-md-1"
                    : "bg-surface-container-lowest/70 border-outline-variant/60 hover:bg-on-surface/5"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-on-surface">
                    {dealer.name}
                  </span>
                  <span className="font-mono text-[11px] text-primary">
                    {dealer.bankCode}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-on-surface-variant">
                  {dealer.tag} · BEAC Accredited SVT
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 23-Digit CEMAC Bank RIB */}
      <div className="pt-2 border-t border-outline-variant/40 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-on-surface">
            23-Digit CEMAC Bank RIB (Relevé d&apos;Identité Bancaire)
          </h2>
          <span className="text-xs text-on-surface-variant">
            Must be held in your legal name
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-3">
            <label
              htmlFor="rib-bank"
              className="block text-[11px] font-medium text-on-surface-variant uppercase mb-1"
            >
              Code Banque (5)
            </label>
            <input
              id="rib-bank"
              type="text"
              required
              maxLength={5}
              minLength={5}
              value={b.bankCode}
              onChange={(e) =>
                updateBanking({ bankCode: e.target.value.replace(/\D/g, "") })
              }
              placeholder="10002"
              className="md-input text-sm font-mono"
            />
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="rib-branch"
              className="block text-[11px] font-medium text-on-surface-variant uppercase mb-1"
            >
              Code Guichet (5)
            </label>
            <input
              id="rib-branch"
              type="text"
              required
              maxLength={5}
              minLength={5}
              value={b.branchCode}
              onChange={(e) =>
                updateBanking({ branchCode: e.target.value.replace(/\D/g, "") })
              }
              placeholder="00045"
              className="md-input text-sm font-mono"
            />
          </div>

          <div className="col-span-2 sm:col-span-4">
            <label
              htmlFor="rib-account"
              className="block text-[11px] font-medium text-on-surface-variant uppercase mb-1"
            >
              N° de Compte (11)
            </label>
            <input
              id="rib-account"
              type="text"
              required
              maxLength={11}
              minLength={11}
              value={b.accountNumber}
              onChange={(e) =>
                updateBanking({
                  accountNumber: e.target.value.toUpperCase().replace(/\s+/g, ""),
                })
              }
              placeholder="12345678901"
              className="md-input text-sm font-mono"
            />
          </div>

          <div className="col-span-2 sm:col-span-2">
            <label
              htmlFor="rib-key"
              className="block text-[11px] font-medium text-on-surface-variant uppercase mb-1"
            >
              Clé (2)
            </label>
            <input
              id="rib-key"
              type="text"
              required
              maxLength={2}
              minLength={2}
              value={b.ribKey}
              onChange={(e) =>
                updateBanking({ ribKey: e.target.value.replace(/\D/g, "") })
              }
              placeholder="74"
              className="md-input text-sm font-mono"
            />
          </div>
        </div>

        {/* Optional Official RIB PDF Upload */}
        <div className="rounded-2xl border border-dashed border-outline bg-surface-container-lowest/60 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-on-surface">
              Bank RIB Attestation (PDF or Stamp Scan)
            </span>
            <p className="text-xs text-on-surface-variant">
              {b.ribFileName
                ? `Attached: ${b.ribFileName}`
                : "Upload your official bank-stamped RIB slip for faster SVT verification."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="ripple inline-flex items-center rounded-full bg-secondary-container px-4 py-1.5 text-xs font-medium text-on-secondary-container cursor-pointer">
              <span>Upload RIB</span>
              <input
                type="file"
                accept="image/*,.pdf"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) updateBanking({ ribFileName: file.name });
                }}
              />
            </label>
            {!b.ribFileName && (
              <button
                type="button"
                onClick={() =>
                  updateBanking({ ribFileName: "Attestation_RIB_Cameroun.pdf" })
                }
                className="text-xs font-medium text-primary hover:underline cursor-pointer"
              >
                Use sample RIB
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Money Linking */}
      <div className="pt-2 border-t border-outline-variant/40 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-on-surface">
            Mobile Money Linking (Alerts &amp; Retail Pool Channel)
          </h2>
          <p className="text-xs text-on-surface-variant">
            Link an MTN MoMo or Orange Money line registered under your CNI for auction notifications and eligible retail pool settlements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5">
              Mobile Money Operator
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["MTN Mobile Money", "Orange Money"] as const).map((op) => {
                const selected = b.momoProvider === op;
                return (
                  <button
                    key={op}
                    type="button"
                    onClick={() => updateBanking({ momoProvider: op })}
                    className={`ripple rounded-full px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container border border-transparent"
                        : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    {op}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="momo-phone"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              Mobile Money Number
            </label>
            <input
              id="momo-phone"
              type="tel"
              required
              value={b.momoPhone}
              onChange={(e) => updateBanking({ momoPhone: e.target.value })}
              placeholder="+237 67X XX XX XX"
              className="md-input text-sm"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            required
            checked={b.accountNameConfirmed}
            onChange={(e) =>
              updateBanking({ accountNameConfirmed: e.target.checked })
            }
            className="mt-0.5 h-4 w-4 accent-emerald-700 rounded"
          />
          <span>
            I confirm that both the bank RIB and Mobile Money account above are registered in my own legal name (third-party accounts are rejected under COBAC AML rules).
          </span>
        </label>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/onboarding/kyc/step-2"
          className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          &larr; Previous Step
        </Link>

        <button
          type="submit"
          className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
        >
          <span>Save &amp; Continue to Liveness Check</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </form>
  );
}
