// Shared theme & investor profile persistence helpers

export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "tresor_theme";
export const PROFILE_STORAGE_KEY = "tresor_profile_v1";
export const PREFS_STORAGE_KEY = "tresor_preferences_v1";

export interface InvestorProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  occupation: string;
  addressLine: string;
  city: string;
  region: string;
  svtBank: string;
  bioNote: string;
}

export interface InvestorPreferences {
  auctionAlerts: boolean;
  couponAlerts: boolean;
  secondaryOrderAlerts: boolean;
  defaultLanguage: "en" | "fr";
}

export const DEFAULT_INVESTOR_PROFILE: InvestorProfileData = {
  firstName: "Jean-Paul",
  lastName: "Mbarga",
  email: "jp.mbarga@example.cm",
  phone: "+237 677 42 18 41",
  dateOfBirth: "1988-06-14",
  nationality: "Cameroon",
  occupation: "Senior Financial Analyst",
  addressLine: "Rue Franqueville, Akwa",
  city: "Douala",
  region: "Littoral",
  svtBank: "SCB Cameroun",
  bioNote: "Medium-term BTA & OTA fixed-income investor.",
};

export const DEFAULT_PREFERENCES: InvestorPreferences = {
  auctionAlerts: true,
  couponAlerts: true,
  secondaryOrderAlerts: true,
  defaultLanguage: "en",
};

export function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function applyThemeToDom(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function setThemePreference(mode: ThemeMode): void {
  applyThemeToDom(mode);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent("tresor-theme-change", { detail: mode }));
}

export function loadInvestorProfile(): InvestorProfileData {
  if (typeof window === "undefined") return DEFAULT_INVESTOR_PROFILE;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_INVESTOR_PROFILE, ...(JSON.parse(raw) as Partial<InvestorProfileData>) };
    }
    // Fall back to any details entered during KYC onboarding if present
    const kycRaw = window.localStorage.getItem("tresor_kyc_v1");
    if (kycRaw) {
      const kyc = JSON.parse(kycRaw);
      const p = kyc?.profile || {};
      return {
        ...DEFAULT_INVESTOR_PROFILE,
        firstName: p.firstName || DEFAULT_INVESTOR_PROFILE.firstName,
        lastName: p.lastName || DEFAULT_INVESTOR_PROFILE.lastName,
        phone: p.phone || DEFAULT_INVESTOR_PROFILE.phone,
        dateOfBirth: p.dateOfBirth || DEFAULT_INVESTOR_PROFILE.dateOfBirth,
        nationality: p.nationality || DEFAULT_INVESTOR_PROFILE.nationality,
        occupation: p.occupation || DEFAULT_INVESTOR_PROFILE.occupation,
        addressLine: p.addressLine || DEFAULT_INVESTOR_PROFILE.addressLine,
        city: p.city || DEFAULT_INVESTOR_PROFILE.city,
        region: p.region || DEFAULT_INVESTOR_PROFILE.region,
        svtBank: kyc?.banking?.svtBank || DEFAULT_INVESTOR_PROFILE.svtBank,
      };
    }
  } catch {
    // Ignore parse errors
  }
  return DEFAULT_INVESTOR_PROFILE;
}

export function saveInvestorProfile(profile: InvestorProfileData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    // Also keep KYC profile fields in sync if a KYC record exists
    const kycRaw = window.localStorage.getItem("tresor_kyc_v1");
    if (kycRaw) {
      const kyc = JSON.parse(kycRaw);
      kyc.profile = {
        ...kyc.profile,
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone,
        dateOfBirth: profile.dateOfBirth,
        nationality: profile.nationality,
        occupation: profile.occupation,
        addressLine: profile.addressLine,
        city: profile.city,
        region: profile.region,
      };
      if (kyc.banking) {
        kyc.banking.svtBank = profile.svtBank;
      }
      window.localStorage.setItem("tresor_kyc_v1", JSON.stringify(kyc));
    }
  } catch {
    // Ignore quota errors
  }
  window.dispatchEvent(
    new CustomEvent("tresor-profile-change", { detail: profile })
  );
}

export function loadPreferences(): InvestorPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_PREFERENCES, ...(JSON.parse(raw) as Partial<InvestorPreferences>) };
    }
  } catch {
    // Ignore
  }
  return DEFAULT_PREFERENCES;
}

export function savePreferences(prefs: InvestorPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
  window.dispatchEvent(
    new CustomEvent("tresor-prefs-change", { detail: prefs })
  );
}

export function getInitials(firstName: string, lastName: string): string {
  const f = firstName.trim().charAt(0).toUpperCase();
  const l = lastName.trim().charAt(0).toUpperCase();
  return f || l ? `${f}${l}` : "TR";
}
