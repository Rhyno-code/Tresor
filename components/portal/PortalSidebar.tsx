"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DEFAULT_INVESTOR_PROFILE,
  getInitials,
  InvestorProfileData,
  loadInvestorProfile,
} from "./themeAndProfile";

type Language = "en" | "fr";

const LABELS = {
  en: {
    portalSubtitle: "Sovereign Portal",
    sectionHeader: "Investor Workspace",
    publicSite: "Public site",
    dashboard: "Dashboard",
    portfolio: "Portfolio",
    portfolioOverview: "Analytics & Allocations",
    portfolioHoldings: "Holdings Inventory",
    portfolioCashflows: "12M Cashflows",
    portfolioAutoRoll: "BTA Auto-Roll",
    auctions: "BEAC Auctions",
    auctionsOpen: "Open BEAC Sessions",
    auctionsMyBids: "My Bids & Allotments",
    marketplace: "Secondary Market",
    marketplaceBook: "P2P Order Book",
    marketplaceSell: "Create Sell Listing",
    marketplaceOrders: "My Trade Orders",
    wallet: "Wallet",
    walletHub: "Settlement Hub",
    walletDeposit: "Deposit Funds",
    walletWithdraw: "Withdraw",
    walletHistory: "Ledger & Statements",
    kyc: "KYC & Compliance",
    kycHub: "COSUMAF KYC Hub",
    kycStatus: "SVT Status Tracker",
    profile: "Profile & Preferences",
    profileInfo: "Personal Information",
    profilePrefs: "Theme & Preferences",
    language: "Language",
    accountTitle: "Investor Account",
    accountSub: "SCB Cameroun SVT",
    signOut: "Sign out",
    openNav: "Open navigation drawer",
    closeNav: "Close navigation drawer",
  },
  fr: {
    portalSubtitle: "Portail Souverain",
    sectionHeader: "Espace Investisseur",
    publicSite: "Site public",
    dashboard: "Tableau de bord",
    portfolio: "Portefeuille",
    portfolioOverview: "Analyses & Allocations",
    portfolioHoldings: "Titres Détenus",
    portfolioCashflows: "Flux sur 12 Mois",
    portfolioAutoRoll: "Auto-Roll BTA",
    auctions: "Adjudications BEAC",
    auctionsOpen: "Sessions Ouvertes",
    auctionsMyBids: "Mes Soumissions",
    marketplace: "Marché Secondaire",
    marketplaceBook: "Carnet d'Ordres P2P",
    marketplaceSell: "Créer une Offre",
    marketplaceOrders: "Mes Ordres",
    wallet: "Portefeuille Cash",
    walletHub: "Compte Règlement",
    walletDeposit: "Approvisionner",
    walletWithdraw: "Retrait RIB / MoMo",
    walletHistory: "Relevés & Historique",
    kyc: "KYC & Conformité",
    kycHub: "Portail KYC COSUMAF",
    kycStatus: "Suivi Compte SVT",
    profile: "Profil & Préférences",
    profileInfo: "Infos Personnelles",
    profilePrefs: "Thème & Préférences",
    language: "Langue",
    accountTitle: "Compte Investisseur",
    accountSub: "SVT SCB Cameroun",
    signOut: "Déconnexion",
    openNav: "Ouvrir le menu latéral",
    closeNav: "Fermer le menu latéral",
  },
};

export default function PortalSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/dashboard";
  const [lang, setLang] = useState<Language>("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [investor, setInvestor] = useState<InvestorProfileData>(
    DEFAULT_INVESTOR_PROFILE
  );

  const t = LABELS[lang];

  // Sync investor profile info into sidebar card
  useEffect(() => {
    setInvestor(loadInvestorProfile());
    const onProfileChange = () => setInvestor(loadInvestorProfile());
    window.addEventListener("tresor-profile-change", onProfileChange);
    return () =>
      window.removeEventListener("tresor-profile-change", onProfileChange);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile drawer on desktop resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navGroups = [
    {
      id: "dashboard",
      label: t.dashboard,
      href: "/dashboard",
      match: "/dashboard",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      ),
      subLinks: [],
    },
    {
      id: "portfolio",
      label: t.portfolio,
      href: "/portfolio",
      match: "/portfolio",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
      ),
      subLinks: [
        { label: t.portfolioOverview, href: "/portfolio" },
        { label: t.portfolioHoldings, href: "/portfolio/holdings" },
        { label: t.portfolioCashflows, href: "/portfolio/cashflows" },
        { label: t.portfolioAutoRoll, href: "/portfolio/auto-roll" },
      ],
    },
    {
      id: "auctions",
      label: t.auctions,
      href: "/auctions",
      match: "/auctions",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="3" x2="21" y1="22" y2="22" />
          <line x1="6" x2="6" y1="18" y2="11" />
          <line x1="10" x2="10" y1="18" y2="11" />
          <line x1="14" x2="14" y1="18" y2="11" />
          <line x1="18" x2="18" y1="18" y2="11" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      ),
      subLinks: [
        { label: t.auctionsOpen, href: "/auctions" },
        { label: t.auctionsMyBids, href: "/auctions/my-bids" },
      ],
    },
    {
      id: "marketplace",
      label: t.marketplace,
      href: "/marketplace",
      match: "/marketplace",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m16 3 4 4-4 4" />
          <path d="M20 7H4" />
          <path d="m8 21-4-4 4-4" />
          <path d="M4 17h16" />
        </svg>
      ),
      subLinks: [
        { label: t.marketplaceBook, href: "/marketplace" },
        { label: t.marketplaceSell, href: "/marketplace/sell" },
        { label: t.marketplaceOrders, href: "/marketplace/my-orders" },
      ],
    },
    {
      id: "wallet",
      label: t.wallet,
      href: "/wallet",
      match: "/wallet",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      ),
      subLinks: [
        { label: t.walletHub, href: "/wallet" },
        { label: t.walletDeposit, href: "/wallet/deposit" },
        { label: t.walletWithdraw, href: "/wallet/withdraw" },
        { label: t.walletHistory, href: "/wallet/history" },
      ],
    },
    {
      id: "kyc",
      label: t.kyc,
      href: "/onboarding/kyc",
      match: "/onboarding",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      subLinks: [
        { label: t.kycHub, href: "/onboarding/kyc" },
        { label: t.kycStatus, href: "/onboarding/kyc/status" },
      ],
    },
    {
      id: "profile",
      label: t.profile,
      href: "/profile",
      match: "/profile",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      subLinks: [
        { label: t.profileInfo, href: "/profile#personal-info" },
        { label: t.profilePrefs, href: "/profile#preferences" },
      ],
    },
  ];

  const activeGroup = navGroups.find((g) => pathname.startsWith(g.match));
  const initials = getInitials(investor.firstName, investor.lastName);
  const fullName = `${investor.firstName} ${investor.lastName}`.trim() || t.accountTitle;

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col lg:flex-row">
      {/* ── Mobile / Tablet Top App Bar (< lg) ── */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-outline-variant/40 bg-surface-container/85 px-4 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t.openNav}
            aria-expanded={mobileOpen}
            className="ripple rounded-full p-2 text-on-surface-variant hover:bg-on-surface/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>

          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-on-primary shadow-md-1">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
                <path d="M12 8v8" />
                <path d="M8.5 12h7" />
              </svg>
            </span>
            <span className="text-base font-bold tracking-tight text-on-surface capitalize">
              tresor
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {activeGroup && (
            <span className="rounded-full bg-secondary-container px-3 py-0.5 text-xs font-medium text-on-secondary-container">
              {activeGroup.label}
            </span>
          )}
          <Link
            href="/profile"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-xs font-bold text-on-primary-container"
            title={fullName}
          >
            {initials}
          </Link>
        </div>
      </header>

      {/* ── Mobile Scrim Backdrop ── */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-on-surface/35 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* ── Material Design 3 Left Side Navigation Drawer ── */}
      <aside
        aria-label="Investor portal navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col border-r border-outline-variant/50 bg-surface-container-low/90 backdrop-blur-2xl transition-transform duration-250 lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:translate-x-0 ${
          mobileOpen ? "translate-x-0 shadow-md-3" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-outline-variant/40 px-5">
          <Link
            href="/dashboard"
            className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-on-primary shadow-md-1 transition-shadow group-hover:shadow-md-2">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
                <path d="M12 8v8" />
                <path d="M8.5 12h7" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-on-surface capitalize leading-none">
                tresor
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                {t.portalSubtitle}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            <Link
              href="/"
              title={t.publicSite}
              className="ripple rounded-full px-2.5 py-1 text-[11px] font-medium text-on-surface-variant hover:bg-on-surface/8 hover:text-primary transition-colors"
            >
              {t.publicSite} &nearr;
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.closeNav}
              className="rounded-full p-1.5 text-on-surface-variant hover:bg-on-surface/8 lg:hidden cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Primary + Contextual Sub-Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <p className="px-4 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-on-surface-variant">
            {t.sectionHeader}
          </p>

          {navGroups.map((group) => {
            const isGroupActive = pathname.startsWith(group.match);

            return (
              <div key={group.id} className="space-y-1">
                <Link
                  href={group.href}
                  aria-current={pathname === group.href ? "page" : undefined}
                  className={`ripple flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    isGroupActive
                      ? "bg-secondary-container text-on-secondary-container font-bold"
                      : "text-on-surface-variant hover:bg-on-surface/8 hover:text-on-surface"
                  }`}
                >
                  <span
                    className={
                      isGroupActive ? "text-primary" : "text-on-surface-variant"
                    }
                  >
                    {group.icon}
                  </span>
                  <span className="flex-1 truncate">{group.label}</span>
                </Link>

                {/* Nested Module Links when active */}
                {isGroupActive && group.subLinks.length > 0 && (
                  <div className="ml-6 pl-3 border-l border-outline-variant/60 space-y-0.5 py-0.5">
                    {group.subLinks.map((sub) => {
                      const exact = pathname === sub.href;
                      const nestedMatch =
                        sub.href !== group.href &&
                        pathname.startsWith(sub.href);
                      const isSubActive = exact || nestedMatch;

                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          aria-current={isSubActive ? "page" : undefined}
                          className={`ripple block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            isSubActive
                              ? "bg-primary/12 text-primary font-bold"
                              : "text-on-surface-variant hover:bg-on-surface/8 hover:text-on-surface"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Footer: Language Switch + Investor Profile */}
        <div className="border-t border-outline-variant/40 p-3 space-y-3">
          {/* M3 Segmented Language Switch */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-medium text-on-surface-variant">
              {t.language}
            </span>
            <div className="inline-flex items-center rounded-full border border-outline p-0.5">
              {(["en", "fr"] as const).map((code) => {
                const selected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={selected}
                    className={`px-3 py-0.5 text-xs font-medium uppercase rounded-full transition-colors cursor-pointer ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-on-surface-variant hover:bg-on-surface/8"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Investor Account Card */}
          <div className="flex items-center justify-between gap-2 rounded-2xl bg-surface-container-high/75 p-3">
            <Link
              href="/profile"
              className="flex items-center gap-2.5 min-w-0 group"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-xs font-bold text-on-primary-container">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                  {fullName}
                </p>
                <p className="truncate text-[11px] text-on-surface-variant">
                  {investor.svtBank || t.accountSub}
                </p>
              </div>
            </Link>

            <Link
              href="/login"
              title={t.signOut}
              className="ripple shrink-0 rounded-full border border-outline px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-primary/8 transition-colors"
            >
              {t.signOut}
            </Link>
          </div>
        </div>
      </aside>

      {/* ── Main Post-Login Workspace Content ── */}
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}
