"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useKyc } from "@/components/kyc/KycContext";

const REGIONS = [
  "Littoral",
  "Centre",
  "Ouest",
  "Nord-Ouest",
  "Sud-Ouest",
  "Nord",
  "Extrême-Nord",
  "Adamaoua",
  "Est",
  "Sud",
  "Diaspora / Outside Cameroon",
];

const SOURCES_OF_FUNDS = [
  "Salary & Employment",
  "Business & Commercial Revenue",
  "Personal Savings & Investments",
  "Pension / Retirement Income",
  "Rental or Real Estate Income",
];

export default function KycStep1Page() {
  const router = useRouter();
  const { state, updateProfile, markStepComplete } = useKyc();
  const p = state.profile;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    markStepComplete("step-1", true);
    router.push("/onboarding/kyc/step-2");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          Step 1 of 5 · COSUMAF Customer Identification
        </span>
        <h1 className="mt-1 text-2xl font-bold text-on-surface">
          Personal Profile &amp; Address
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Enter your legal details exactly as they appear on your National Identity Card (CNI) or passport.
        </p>
      </div>

      {/* Legal Name & Birth Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="kyc-first-name"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Legal First Name(s)
          </label>
          <input
            id="kyc-first-name"
            type="text"
            required
            value={p.firstName}
            onChange={(e) => updateProfile({ firstName: e.target.value })}
            placeholder="e.g. Jean-Paul"
            className="md-input text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="kyc-last-name"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Legal Last Name (Surname)
          </label>
          <input
            id="kyc-last-name"
            type="text"
            required
            value={p.lastName}
            onChange={(e) => updateProfile({ lastName: e.target.value })}
            placeholder="e.g. Mbarga"
            className="md-input text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="kyc-dob"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Date of Birth
          </label>
          <input
            id="kyc-dob"
            type="date"
            required
            value={p.dateOfBirth}
            onChange={(e) => updateProfile({ dateOfBirth: e.target.value })}
            className="md-input text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="kyc-phone"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Primary Phone Number
          </label>
          <input
            id="kyc-phone"
            type="tel"
            required
            value={p.phone}
            onChange={(e) => updateProfile({ phone: e.target.value })}
            placeholder="+237 6XX XX XX XX"
            className="md-input text-sm"
          />
        </div>
      </div>

      {/* Nationality & Residency */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline-variant/40">
        <div>
          <label
            htmlFor="kyc-nationality"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Nationality
          </label>
          <select
            id="kyc-nationality"
            value={p.nationality}
            onChange={(e) => updateProfile({ nationality: e.target.value })}
            className="md-input text-sm"
          >
            <option>Cameroon</option>
            <option>Gabon</option>
            <option>Congo</option>
            <option>Chad</option>
            <option>Central African Republic</option>
            <option>Equatorial Guinea</option>
            <option>Other Nationality</option>
          </select>
        </div>

        <div>
          <span className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5">
            Residency Category
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { value: "cemac", label: "CEMAC Resident" },
                { value: "diaspora", label: "Diaspora / Non-Res." },
              ] as const
            ).map((opt) => {
              const selected = p.residency === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateProfile({ residency: opt.value })}
                  className={`ripple rounded-full px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? "bg-secondary-container text-on-secondary-container border border-transparent"
                      : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Occupation & Source of Funds (AML Requirement) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-outline-variant/40">
        <div>
          <label
            htmlFor="kyc-occupation"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Occupation / Profession
          </label>
          <input
            id="kyc-occupation"
            type="text"
            required
            value={p.occupation}
            onChange={(e) => updateProfile({ occupation: e.target.value })}
            placeholder="e.g. Civil Engineer, Pharmacist"
            className="md-input text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="kyc-funds"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Primary Source of Funds (COBAC AML)
          </label>
          <select
            id="kyc-funds"
            value={p.sourceOfFunds}
            onChange={(e) => updateProfile({ sourceOfFunds: e.target.value })}
            className="md-input text-sm"
          >
            {SOURCES_OF_FUNDS.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Residential Address */}
      <div className="space-y-4 pt-2 border-t border-outline-variant/40">
        <div>
          <label
            htmlFor="kyc-address"
            className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
          >
            Residential Address (Quartier / Street / Landmark)
          </label>
          <input
            id="kyc-address"
            type="text"
            required
            value={p.addressLine}
            onChange={(e) => updateProfile({ addressLine: e.target.value })}
            placeholder="e.g. Rue Franqueville, Akwa, Imm. Émeraude"
            className="md-input text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="kyc-city"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              City / Town
            </label>
            <input
              id="kyc-city"
              type="text"
              required
              value={p.city}
              onChange={(e) => updateProfile({ city: e.target.value })}
              placeholder="Douala"
              className="md-input text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="kyc-region"
              className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
            >
              Region
            </label>
            <select
              id="kyc-region"
              value={p.region}
              onChange={(e) => updateProfile({ region: e.target.value })}
              className="md-input text-sm"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/onboarding/kyc"
          className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
        >
          &larr; Back to KYC Hub
        </Link>

        <button
          type="submit"
          className="ripple inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
        >
          <span>Save &amp; Continue to CNI &amp; NIU</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </form>
  );
}
