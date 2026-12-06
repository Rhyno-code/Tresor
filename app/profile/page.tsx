"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ToggleButton from "@/components/ui/ToggleButton";
import {
  DEFAULT_INVESTOR_PROFILE,
  DEFAULT_PREFERENCES,
  getInitials,
  getStoredTheme,
  InvestorPreferences,
  InvestorProfileData,
  loadInvestorProfile,
  loadPreferences,
  saveInvestorProfile,
  savePreferences,
  setThemePreference,
  ThemeMode,
} from "@/components/portal/themeAndProfile";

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

const SVT_BANKS = [
  "SCB Cameroun",
  "Société Générale Cameroun",
  "Ecobank Cameroun",
  "UBA Cameroun",
  "CCA Bank",
];

export default function ProfilePage() {
  const [profile, setProfile] = useState<InvestorProfileData>(
    DEFAULT_INVESTOR_PROFILE
  );
  const [savedSnapshot, setSavedSnapshot] = useState<InvestorProfileData>(
    DEFAULT_INVESTOR_PROFILE
  );
  const [prefs, setPrefs] = useState<InvestorPreferences>(DEFAULT_PREFERENCES);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [saveNotice, setSaveNotice] = useState("");

  useEffect(() => {
    const loadedProfile = loadInvestorProfile();
    setProfile(loadedProfile);
    setSavedSnapshot(loadedProfile);
    setPrefs(loadPreferences());
    setTheme(getStoredTheme());

    const onThemeChange = () => setTheme(getStoredTheme());
    window.addEventListener("tresor-theme-change", onThemeChange);
    return () =>
      window.removeEventListener("tresor-theme-change", onThemeChange);
  }, []);

  const updateField = <K extends keyof InvestorProfileData>(
    key: K,
    value: InvestorProfileData[K]
  ) => {
    setSaveNotice("");
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    saveInvestorProfile(profile);
    setSavedSnapshot(profile);
    setSaveNotice("Personal information updated and synced across your portal.");
  };

  const handleResetProfile = () => {
    setProfile(savedSnapshot);
    setSaveNotice("");
  };

  const handleThemeToggle = (enableDark: boolean) => {
    const nextMode: ThemeMode = enableDark ? "dark" : "light";
    setTheme(nextMode);
    setThemePreference(nextMode);
  };

  const updatePref = <K extends keyof InvestorPreferences>(
    key: K,
    value: InvestorPreferences[K]
  ) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    savePreferences(next);
  };

  const initials = getInitials(profile.firstName, profile.lastName);
  const isDirty = JSON.stringify(profile) !== JSON.stringify(savedSnapshot);

  return (
    <div className="space-y-8">
      {/* Top Profile Identity Header Card */}
      <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-container text-xl font-bold text-on-primary-container shadow-md-1">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  {profile.firstName} {profile.lastName}
                </h1>
                <span className="rounded-full bg-secondary-container px-2.5 py-0.5 text-xs font-medium text-on-secondary-container">
                  Retail Investor
                </span>
              </div>
              <p className="mt-1 text-sm text-on-surface-variant">
                {profile.email} · Custodian:{" "}
                <strong className="text-on-surface">{profile.svtBank}</strong>
              </p>
            </div>
          </div>

          <Link
            href="/onboarding/kyc/status"
            className="ripple self-start sm:self-center inline-flex h-10 items-center gap-2 rounded-full border border-outline px-4 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            <span>KYC &amp; SVT Status</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* In-page Quick Jump Assist Chips */}
        <nav aria-label="Profile sections" className="mt-6 pt-5 border-t border-outline-variant/40 flex flex-wrap gap-2">
          <a
            href="#personal-info"
            className="ripple inline-flex items-center rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors"
          >
            Personal Information
          </a>
          <a
            href="#preferences"
            className="ripple inline-flex items-center rounded-full border border-outline px-4 py-1.5 text-xs font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors"
          >
            Preferences &amp; Dark Theme
          </a>
        </nav>
      </div>

      {/* ── Section 1: Editable Personal Information ── */}
      <section
        id="personal-info"
        aria-labelledby="personal-info-heading"
        className="scroll-mt-20"
      >
        <form
          onSubmit={handleSaveProfile}
          className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                Account Identity
              </span>
              <h2
                id="personal-info-heading"
                className="mt-0.5 text-xl font-bold text-on-surface"
              >
                Personal Information
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-on-surface-variant">
                Update your contact information, residential address, occupation, and preferred SVT dealer bank.
              </p>
            </div>

            {isDirty && (
              <span className="self-start rounded-full bg-tertiary-container px-3 py-1 text-xs font-medium text-on-tertiary-container">
                Unsaved changes
              </span>
            )}
          </div>

          {saveNotice && (
            <div
              role="status"
              className="rounded-2xl bg-primary-container/55 border border-primary/30 px-4 py-3 text-xs sm:text-sm font-medium text-on-primary-container"
            >
              {saveNotice}
            </div>
          )}

          {/* Name & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prof-first-name"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                First Name
              </label>
              <input
                id="prof-first-name"
                type="text"
                required
                value={profile.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-last-name"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Last Name
              </label>
              <input
                id="prof-last-name"
                type="text"
                required
                value={profile.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={profile.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-phone"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                required
                value={profile.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="md-input text-sm"
              />
            </div>
          </div>

          {/* Birth Date, Nationality, Occupation, SVT Bank */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/40">
            <div>
              <label
                htmlFor="prof-dob"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Date of Birth
              </label>
              <input
                id="prof-dob"
                type="date"
                required
                value={profile.dateOfBirth}
                onChange={(e) => updateField("dateOfBirth", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-nationality"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Nationality
              </label>
              <select
                id="prof-nationality"
                value={profile.nationality}
                onChange={(e) => updateField("nationality", e.target.value)}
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
              <label
                htmlFor="prof-occupation"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Occupation / Profession
              </label>
              <input
                id="prof-occupation"
                type="text"
                required
                value={profile.occupation}
                onChange={(e) => updateField("occupation", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-svt"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Preferred SVT Custodian Bank
              </label>
              <select
                id="prof-svt"
                value={profile.svtBank}
                onChange={(e) => updateField("svtBank", e.target.value)}
                className="md-input text-sm"
              >
                {SVT_BANKS.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Residential Address */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/40">
            <div>
              <label
                htmlFor="prof-address"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Residential Address
              </label>
              <input
                id="prof-address"
                type="text"
                required
                value={profile.addressLine}
                onChange={(e) => updateField("addressLine", e.target.value)}
                className="md-input text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prof-city"
                  className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                >
                  City / Town
                </label>
                <input
                  id="prof-city"
                  type="text"
                  required
                  value={profile.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="md-input text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="prof-region"
                  className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                >
                  Region
                </label>
                <select
                  id="prof-region"
                  value={profile.region}
                  onChange={(e) => updateField("region", e.target.value)}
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

            <div>
              <label
                htmlFor="prof-bio"
                className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
              >
                Investor Mandate Note (Optional)
              </label>
              <textarea
                id="prof-bio"
                rows={2}
                value={profile.bioNote}
                onChange={(e) => updateField("bioNote", e.target.value)}
                className="md-input text-sm resize-y"
              />
            </div>
          </div>

          {/* Save / Reset Buttons */}
          <div className="pt-4 border-t border-outline-variant/50 flex flex-wrap items-center justify-end gap-3">
            {isDirty && (
              <button
                type="button"
                onClick={handleResetProfile}
                className="ripple inline-flex h-10 items-center rounded-full border border-outline px-5 text-xs sm:text-sm font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors cursor-pointer"
              >
                Discard Changes
              </button>
            )}
            <button
              type="submit"
              className="ripple inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:bg-emerald-700 hover:shadow-md-1 transition-all cursor-pointer"
            >
              Save Personal Information
            </button>
          </div>
        </form>
      </section>

      {/* ── Section 2: Preferences & Dark Theme Toggle ── */}
      <section
        id="preferences"
        aria-labelledby="preferences-heading"
        className="scroll-mt-20"
      >
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">
              Workspace Customization
            </span>
            <h2
              id="preferences-heading"
              className="mt-0.5 text-xl font-bold text-on-surface"
            >
              Preferences
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-on-surface-variant">
              Customize your interface theme and sovereign market notification alerts.
            </p>
          </div>

          {/* Dark Theme Switch + Visual Theme Cards */}
          <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low/65 p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                  {theme === "dark" ? (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2" />
                      <path d="M12 20v2" />
                      <path d="m4.93 4.93 1.41 1.41" />
                      <path d="m17.66 17.66 1.41 1.41" />
                      <path d="M2 12h2" />
                      <path d="M20 12h2" />
                      <path d="m6.34 17.66-1.41 1.41" />
                      <path d="m19.07 4.93-1.41 1.41" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-on-surface">
                    Dark Theme
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Switch between Google Material Design 3 Light and Dark tonal surfaces across the platform.
                  </p>
                </div>
              </div>

              <ToggleButton
                variant="switch"
                size="md"
                pressed={theme === "dark"}
                onPressedChange={handleThemeToggle}
                pressedLabel="Dark Theme On"
                unpressedLabel="Dark Theme Off"
              />
            </div>

            {/* Side-by-Side Theme Preview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleThemeToggle(false)}
                aria-pressed={theme === "light"}
                className={`ripple rounded-2xl border p-4 text-left transition-all cursor-pointer ${theme === "light"
                    ? "border-primary bg-secondary-container/60 shadow-md-1"
                    : "border-outline-variant/60 bg-surface-container-lowest/50 hover:bg-on-surface/5"
                  }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-on-surface">
                    Material Light
                  </span>
                  {theme === "light" && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-on-primary">
                      Active
                    </span>
                  )}
                </div>
                <div className="rounded-xl border border-[#bfc9c2] bg-[#f5fbf5] p-3 space-y-1.5">
                  <div className="h-2 w-16 rounded-full bg-[#006c4c]" />
                  <div className="h-2 w-28 rounded-full bg-[#3f4944]/40" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleThemeToggle(true)}
                aria-pressed={theme === "dark"}
                className={`ripple rounded-2xl border p-4 text-left transition-all cursor-pointer ${theme === "dark"
                    ? "border-primary bg-secondary-container/60 shadow-md-1"
                    : "border-outline-variant/60 bg-surface-container-lowest/50 hover:bg-on-surface/5"
                  }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-on-surface">
                    Material Dark
                  </span>
                  {theme === "dark" && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-on-primary">
                      Active
                    </span>
                  )}
                </div>
                <div className="rounded-xl border border-[#3f4944] bg-[#0f1512] p-3 space-y-1.5">
                  <div className="h-2 w-16 rounded-full bg-[#6cdbac]" />
                  <div className="h-2 w-28 rounded-full bg-[#bfc9c2]/40" />
                </div>
              </button>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="divide-y divide-outline-variant/40 pt-2">
            <div className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-on-surface">
                  BEAC Primary Auction Opening Alerts
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Notify me 48 hours before new BTA and OTA issuance cutoffs.
                </p>
              </div>
              <ToggleButton
                variant="switch"
                size="sm"
                pressed={prefs.auctionAlerts}
                onPressedChange={(v) => updatePref("auctionAlerts", v)}
              />
            </div>

            <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-on-surface">
                  Coupon &amp; Maturity Payout Notifications
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Send instant SMS/email confirmation when BEAC coupon or redemption funds settle.
                </p>
              </div>
              <ToggleButton
                variant="switch"
                size="sm"
                pressed={prefs.couponAlerts}
                onPressedChange={(v) => updatePref("couponAlerts", v)}
              />
            </div>

            <div className="py-4 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-on-surface">
                  Secondary Market Order Fill Alerts
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Alert me when an open P2P sell listing matches with a counterparty SVT bank.
                </p>
              </div>
              <ToggleButton
                variant="switch"
                size="sm"
                pressed={prefs.secondaryOrderAlerts}
                onPressedChange={(v) => updatePref("secondaryOrderAlerts", v)}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
