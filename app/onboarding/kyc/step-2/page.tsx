"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useKyc } from "@/components/kyc/KycContext";

export default function KycStep2Page() {
  const router = useRouter();
  const { state, updateIdentity, markStepComplete } = useKyc();
  const id = state.identity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    markStepComplete("step-2", true);
    router.push("/onboarding/kyc/step-3");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          Step 2 of 5 · Identity &amp; Fiscal Compliance
        </span>
        <h1 className="mt-1 text-2xl font-bold text-on-surface">
          CNI Upload &amp; Tax NIU Code
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Upload clear scans of your valid government identity document and provide your Cameroonian DGI Tax Identification Number (NIU).
        </p>
      </div>

      {/* Document Type Selector */}
      <div>
        <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-2">
          Identity Document Type
        </span>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { value: "cni", label: "Cameroonian CNI" },
              { value: "passport", label: "Biometric Passport" },
              { value: "residence_card", label: "CEMAC Residence Card" },
            ] as const
          ).map((doc) => {
            const selected = id.docType === doc.value;
            return (
              <button
                key={doc.value}
                type="button"
                onClick={() => updateIdentity({ docType: doc.value })}
                className={`ripple rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-secondary-container text-on-secondary-container border border-transparent"
                    : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                }`}
              >
                {doc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Document Number & Expiry */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="kyc-doc-number"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Document Number
          </label>
          <input
            id="kyc-doc-number"
            type="text"
            required
            value={id.docNumber}
            onChange={(e) =>
              updateIdentity({ docNumber: e.target.value.toUpperCase() })
            }
            placeholder="e.g. 112049583"
            className="md-input text-sm font-mono"
          />
        </div>

        <div>
          <label
            htmlFor="kyc-doc-expiry"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Expiration Date
          </label>
          <input
            id="kyc-doc-expiry"
            type="date"
            required
            value={id.expiryDate}
            onChange={(e) => updateIdentity({ expiryDate: e.target.value })}
            className="md-input text-sm"
          />
        </div>
      </div>

      {/* Front & Back Upload Dropzones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline-variant/40">
        {/* Front Side */}
        <div className="rounded-2xl border border-dashed border-outline bg-surface-container-lowest/60 p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-on-surface uppercase tracking-wide">
                Front Side (Recto)
              </span>
              {id.frontFileName && (
                <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
                  Attached
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-on-surface-variant">
              JPG, PNG, or PDF up to 10 MB. All four corners must be visible.
            </p>
            {id.frontFileName && (
              <p className="mt-2 text-xs font-mono text-primary truncate">
                {id.frontFileName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="ripple inline-flex items-center rounded-full bg-secondary-container px-4 py-1.5 text-xs font-medium text-on-secondary-container cursor-pointer hover:shadow-md-1">
              <span>Choose file</span>
              <input
                type="file"
                accept="image/*,.pdf"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) updateIdentity({ frontFileName: file.name });
                }}
              />
            </label>
            {!id.frontFileName && (
              <button
                type="button"
                onClick={() =>
                  updateIdentity({ frontFileName: "CNI_Recto_Verified.pdf" })
                }
                className="text-xs font-medium text-primary hover:underline cursor-pointer"
              >
                Use sample scan
              </button>
            )}
          </div>
        </div>

        {/* Back Side */}
        <div className="rounded-2xl border border-dashed border-outline bg-surface-container-lowest/60 p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-on-surface uppercase tracking-wide">
                Back Side (Verso)
              </span>
              {id.backFileName && (
                <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-medium text-on-primary-container">
                  Attached
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-on-surface-variant">
              Required for CNI and residence cards (optional for single-page passport bio).
            </p>
            {id.backFileName && (
              <p className="mt-2 text-xs font-mono text-primary truncate">
                {id.backFileName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="ripple inline-flex items-center rounded-full bg-secondary-container px-4 py-1.5 text-xs font-medium text-on-secondary-container cursor-pointer hover:shadow-md-1">
              <span>Choose file</span>
              <input
                type="file"
                accept="image/*,.pdf"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) updateIdentity({ backFileName: file.name });
                }}
              />
            </label>
            {!id.backFileName && (
              <button
                type="button"
                onClick={() =>
                  updateIdentity({ backFileName: "CNI_Verso_Verified.pdf" })
                }
                className="text-xs font-medium text-primary hover:underline cursor-pointer"
              >
                Use sample scan
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cameroonian Tax NIU Code */}
      <div className="pt-2 border-t border-outline-variant/40 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="kyc-niu"
            className="text-xs font-medium text-on-surface-variant uppercase tracking-wide"
          >
            Cameroonian Tax NIU (Numéro d&apos;Identifiant Unique — DGI)
          </label>
          <span className="text-xs font-mono text-on-surface-variant">
            {id.niuCode.length} / 14 chars
          </span>
        </div>

        <input
          id="kyc-niu"
          type="text"
          required
          maxLength={14}
          minLength={10}
          value={id.niuCode}
          onChange={(e) =>
            updateIdentity({
              niuCode: e.target.value.toUpperCase().replace(/\s+/g, ""),
            })
          }
          placeholder="e.g. P089412345678A"
          className="md-input text-sm font-mono tracking-wider"
        />

        <p className="text-xs text-on-surface-variant leading-relaxed">
          Individual taxpayers in Cameroon hold a 14-character NIU starting with{" "}
          <code className="font-mono text-on-surface">P</code> (or{" "}
          <code className="font-mono text-on-surface">M</code> for corporate entities),
          obtainable free of charge via the DGI portal (<code className="font-mono">impots.cm</code>).
        </p>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/onboarding/kyc/step-1"
          className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          &larr; Previous Step
        </Link>

        <button
          type="submit"
          className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
        >
          <span>Save &amp; Continue to Bank RIB</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </form>
  );
}
