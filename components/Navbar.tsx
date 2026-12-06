"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type Language = "en" | "fr";

export interface NavbarProps {
  /** Optional controlled language */
  lang?: Language;
  /** Callback when language is toggled */
  onLanguageChange?: (newLang: Language) => void;
  /** Whether user is currently logged in (optional toggle) */
  isLoggedIn?: boolean;
  /** Optional custom class name */
  className?: string;
}

// Translations for all navigation labels
const translations = {
  en: {
    brandSubtitle: "Sovereign Treasury",
    home: "Home",
    updates: "Updates",
    calculator: "Calculator",
    academy: "Academy",
    waitlist: "Waitlist",
    faq: "FAQ",
    legal: "Legal",
    dashboard: "Dashboard",
    signIn: "Sign In",
    signUp: "Sign Up",
    menu: "Menu",
    closeMenu: "Close menu",
    switchLanguage: "Switch language",
    activeLanguage: "Current language: English",
    waitlistBadge: "New",
  },
  fr: {
    brandSubtitle: "Trésor Souverain",
    home: "Accueil",
    updates: "Actualités",
    calculator: "Calculateur",
    academy: "Académie",
    waitlist: "Liste d'attente",
    faq: "FAQ",
    legal: "Légal",
    dashboard: "Tableau de bord",
    signIn: "Connexion",
    signUp: "S'inscrire",
    menu: "Menu",
    closeMenu: "Fermer le menu",
    switchLanguage: "Changer de langue",
    activeLanguage: "Langue actuelle : Français",
    waitlistBadge: "Nouveau",
  },
};

export default function Navbar({
  lang: controlledLang,
  onLanguageChange,
  isLoggedIn: controlledLoggedIn,
  className = "",
}: NavbarProps) {
  const [internalLang, setInternalLang] = useState<Language>("en");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Synchronize internal and controlled state
  const currentLang = controlledLang ?? internalLang;
  const t = translations[currentLang];

  // Try to read pathname safely for active link highlighting
  const pathname = usePathname() || "/";

  // Post-login routes automatically surface authenticated navbar state unless overridden
  const isPostLoginRoute = [
    "/dashboard",
    "/onboarding",
    "/portfolio",
    "/auctions",
    "/marketplace",
    "/wallet",
    "/profile",
  ].some((prefix) => pathname.startsWith(prefix));
  const isLoggedIn = controlledLoggedIn ?? isPostLoginRoute;

  // Handle scroll detection for glassmorphism shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLanguageToggle = (targetLang?: Language) => {
    const nextLang: Language =
      targetLang || (currentLang === "en" ? "fr" : "en");
    if (!controlledLang) {
      setInternalLang(nextLang);
    }
    onLanguageChange?.(nextLang);
  };

  // Nav links configuration
  const navLinks = [
    { href: "/", label: t.home, id: "home" },
    { href: "/updates", label: t.updates, id: "updates" },
    { href: "/calculator", label: t.calculator, id: "calculator" },
    { href: "/academy", label: t.academy, id: "academy" },
    {
      href: "/waitlist",
      label: t.waitlist,
      id: "waitlist",
      badge: t.waitlistBadge,
    },
    { href: "/faq", label: t.faq, id: "faq" },
    { href: "/legal", label: t.legal, id: "legal" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/en" || pathname === "/fr";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-surface-container/80 backdrop-blur-xl shadow-md-2 border-b border-outline-variant/40"
          : "bg-surface/75 backdrop-blur-xl border-b border-outline-variant/40"
      } ${className}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-transform hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
            aria-label="Tresor Homepage"
          >
            {/* Sovereign Crest/Vault Emblem */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary shadow-md-1 transition-all duration-200 group-hover:shadow-md-2">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {/* Vault/Sovereign geometric shield */}
                <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
                <path d="M12 8v8" />
                <path d="M8.5 12h7" />
              </svg>
            </div>

            {/* Brand Typography */}
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white capitalize leading-none">
                tresor
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mt-0.5">
                {t.brandSubtitle}
              </span>
            </div>
          </Link>
        </div>

        {/* Center / Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center space-x-1"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`relative ripple px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${
                  active
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-on-surface/8 hover:text-on-surface"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="ml-1.5 inline-flex items-center rounded-full bg-tertiary-container px-1.5 py-0.5 text-[10px] font-medium text-on-tertiary-container">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* For compact laptops (lg to xl): Dropdown or condensed nav */}
        <nav
          className="hidden lg:flex xl:hidden items-center space-x-0.5"
          aria-label="Compact desktop navigation"
        >
          {navLinks.slice(0, 5).map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  active
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-on-surface/8"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {/* Quick links for FAQ & Legal */}
          <Link
            href="/faq"
            className="px-2 py-1 text-xs font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300"
          >
            {t.faq}
          </Link>
          <Link
            href="/legal"
            className="px-2 py-1 text-xs font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300"
          >
            {t.legal}
          </Link>
        </nav>

        {/* Right Section: Auth, Dashboard, and Language Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dashboard Link (with subtle icon) — only for signed-in users */}
          {isLoggedIn && (
            <Link
              href="/dashboard"
              className={`hidden md:inline-flex items-center gap-1.5 ripple px-4 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-colors ${
                isLinkActive("/dashboard")
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-surface-variant hover:bg-on-surface/8"
              }`}
            >
              <svg
                className="h-4 w-4 text-neutral-500 dark:text-neutral-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="7" height="9" x="3" y="3" rx="1" />
                <rect width="7" height="5" x="14" y="3" rx="1" />
                <rect width="7" height="9" x="14" y="12" rx="1" />
                <rect width="7" height="5" x="3" y="16" rx="1" />
              </svg>
              <span>{t.dashboard}</span>
            </Link>
          )}

          {/* Auth Action Buttons */}
          {!isLoggedIn ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="ripple px-5 py-2 text-xs lg:text-sm font-medium text-primary hover:bg-primary/8 rounded-full transition-colors"
              >
                {t.signIn}
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-primary-container text-on-primary-container font-medium text-xs flex items-center justify-center">
                TR
              </span>
            </div>
          )}

          {/* Vertical Divider */}
          <div
            className="hidden sm:block h-5 w-[1px] bg-neutral-200 dark:bg-neutral-800 mx-0.5"
            aria-hidden="true"
          />

          {/* EXTREME RIGHT: English <-> French Toggle Switch */}
          <div
            className="flex items-center"
            title={t.switchLanguage}
            aria-label={t.activeLanguage}
          >
            <div className="relative inline-flex items-center rounded-full border border-outline p-0.5">
              {/* Globe Icon */}
              <div className="pl-1.5 pr-0.5 text-neutral-400 dark:text-neutral-500">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>

              {/* EN Button */}
              <button
                type="button"
                onClick={() => handleLanguageToggle("en")}
                className={`relative z-10 px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                  currentLang === "en"
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-on-surface/8"
                }`}
                aria-pressed={currentLang === "en"}
                aria-label="English"
              >
                EN
              </button>

              {/* FR Button */}
              <button
                type="button"
                onClick={() => handleLanguageToggle("fr")}
                className={`relative z-10 px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                  currentLang === "fr"
                    ? "bg-secondary-container text-on-secondary-container"
                    : "text-on-surface-variant hover:bg-on-surface/8"
                }`}
                aria-pressed={currentLang === "fr"}
                aria-label="Français"
              >
                FR
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden ml-1">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-full p-2.5 text-on-surface-variant hover:bg-on-surface/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? t.closeMenu : t.menu}
            >
              {isMobileMenuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-b border-outline-variant/40 bg-surface-container-low/90 backdrop-blur-xl shadow-md-3">
          <div className="space-y-1 px-4 pt-3 pb-5">
            {/* Nav Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="rounded-full bg-tertiary-container px-2 py-0.5 text-[10px] font-medium text-on-tertiary-container">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Dashboard Link for mobile — only for signed-in users */}
            {isLoggedIn && (
              <div className="pt-2">
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    isLinkActive("/dashboard")
                      ? "bg-secondary-container text-on-secondary-container"
                      : "text-on-surface-variant hover:bg-on-surface/8"
                  }`}
                >
                  <svg
                    className="h-4 w-4 text-neutral-500 dark:text-neutral-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="7" height="9" x="3" y="3" rx="1" />
                    <rect width="7" height="5" x="14" y="3" rx="1" />
                    <rect width="7" height="9" x="14" y="12" rx="1" />
                    <rect width="7" height="5" x="3" y="16" rx="1" />
                  </svg>
                  <span>{t.dashboard}</span>
                </Link>
              </div>
            )}

            {/* Mobile Auth and Language Section */}
            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex flex-col gap-2.5">
              {!isLoggedIn ? (
                <div className="flex">
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="ripple flex items-center justify-center rounded-full border border-outline px-6 py-2.5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
                  >
                    {t.signIn}
                  </Link>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-high/70">
                  <div className="flex items-center gap-2">
                    <span className="h-8 w-8 rounded-full bg-primary-container text-on-primary-container font-medium text-xs flex items-center justify-center">
                      TR
                    </span>
                    <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                      User Account
                    </span>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xs font-medium text-emerald-600 hover:underline"
                  >
                    {t.dashboard} &rarr;
                  </Link>
                </div>
              )}

              {/* Mobile Language Switcher Row */}
              <div className="flex items-center justify-between pt-2 px-1">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {t.switchLanguage}:
                </span>
                <div className="inline-flex rounded-full border border-outline p-0.5">
                  <button
                    type="button"
                    onClick={() => handleLanguageToggle("en")}
                    className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                      currentLang === "en"
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    English (EN)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageToggle("fr")}
                    className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                      currentLang === "fr"
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    Français (FR)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
