import React from "react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

type Partner = {
  abbr: string;
  fullName: string;
  headquarters: string;
  coverage: string;
  established: string;
  accreditedSince: string;
  color: string;
  bgColor: string;
  borderColor: string;
  accentText: string;
  capabilities: string[];
  regulators: string[];
};

const PARTNERS: Partner[] = [
  {
    abbr: "SCB",
    fullName: "Société Commerciale de Banque Cameroun",
    headquarters: "Douala, Cameroun",
    coverage: "National",
    established: "1989",
    accreditedSince: "2004",
    color: "bg-blue-700",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    borderColor: "border-blue-200 dark:border-blue-800",
    accentText: "text-blue-700 dark:text-blue-400",
    capabilities: ["Primary dealer auctions", "Retail securities custody", "CEMAC bond settlement", "Repo transactions"],
    regulators: ["COBAC", "BEAC"],
  },
  {
    abbr: "SG",
    fullName: "Société Générale Cameroun",
    headquarters: "Yaoundé, Cameroun",
    coverage: "National + CEMAC",
    established: "1963",
    accreditedSince: "2001",
    color: "bg-red-600",
    bgColor: "bg-red-50 dark:bg-red-950/20",
    borderColor: "border-red-200 dark:border-red-800",
    accentText: "text-red-700 dark:text-red-400",
    capabilities: ["Primary dealer auctions", "Institutional custody", "Cross-border settlements", "Fixed-income research"],
    regulators: ["COBAC", "BEAC", "AMF (France)"],
  },
  {
    abbr: "ECO",
    fullName: "Ecobank Cameroun",
    headquarters: "Douala, Cameroun",
    coverage: "Pan-African",
    established: "1989",
    accreditedSince: "2008",
    color: "bg-teal-600",
    bgColor: "bg-teal-50 dark:bg-teal-950/20",
    borderColor: "border-teal-200 dark:border-teal-800",
    accentText: "text-teal-700 dark:text-teal-400",
    capabilities: ["Retail securities access", "Pan-African custody network", "Mobile banking integration", "Diaspora investor services"],
    regulators: ["COBAC", "BEAC", "ETI Group Oversight"],
  },
  {
    abbr: "UBA",
    fullName: "United Bank for Africa Cameroun",
    headquarters: "Douala, Cameroun",
    coverage: "Pan-African",
    established: "2008",
    accreditedSince: "2015",
    color: "bg-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
    borderColor: "border-orange-200 dark:border-orange-800",
    accentText: "text-orange-700 dark:text-orange-400",
    capabilities: ["Treasury bill auctions", "Bond custody services", "Corporate treasury advisory", "CEMAC corridor settlement"],
    regulators: ["COBAC", "BEAC", "CBN Nigeria (Group)"],
  },
  {
    abbr: "CCA",
    fullName: "Crédit Communautaire d'Afrique",
    headquarters: "Yaoundé, Cameroun",
    coverage: "National",
    established: "2000",
    accreditedSince: "2018",
    color: "bg-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/20",
    borderColor: "border-indigo-200 dark:border-indigo-800",
    accentText: "text-indigo-700 dark:text-indigo-400",
    capabilities: ["Retail BTA/OTA access", "SME treasury services", "Rural branch network", "Mobile money linkage"],
    regulators: ["COBAC", "BEAC"],
  },
];

// ─── What is an SVT? ──────────────────────────────────────────────────────────

const SVT_FACTS = [
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Licensed Primary Dealers",
    desc: "SVT banks are granted exclusive access to participate directly in BEAC-managed treasury auctions on behalf of clients.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Custodians of Your Securities",
    desc: "Upon allocation, securities are held in regulated depository accounts at the SVT bank — segregated from bank assets.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "COBAC Regulated",
    desc: "All SVT banks operate under COBAC (Commission Bancaire de l'Afrique Centrale) prudential supervision, ensuring financial stability.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Payout Facilitators",
    desc: "Coupon payments and principal repayments flow from the Ministry of Finance, through BEAC, through the SVT bank, directly to your account.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function SVTPartners() {
  return (
    <section
      id="svt-partners"
      aria-labelledby="svt-partners-heading"
      className="py-20 bg-surface-container-low/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 mb-4">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            SVT Partner Banks
          </span>
          <h2
            id="svt-partners-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white"
          >
            Accredited Primary Dealer Partners
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Tresor partners exclusively with BEAC-accredited{" "}
            <strong>Spécialistes en Valeurs du Trésor (SVT)</strong> — the
            licensed primary dealers authorised to submit bids and hold custody
            of government securities in the CEMAC zone.
          </p>
        </div>

        {/* What is an SVT? */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {SVT_FACTS.map((f) => (
            <div
              key={f.title}
              className="flex flex-col gap-3 p-5 rounded-2xl md-card border border-outline-variant/50"
            >
              <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                {f.icon}
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug">
                {f.title}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Partner Cards Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">
          {PARTNERS.map((p) => (
            <div
              key={p.abbr}
              className={`rounded-2xl border ${p.borderColor} ${p.bgColor} p-6 flex flex-col gap-4`}
            >
              {/* Card Header */}
              <div className="flex items-start gap-3">
                <div className={`${p.color} text-white text-sm font-bold px-3 py-2 rounded-xl shadow-sm shrink-0`}>
                  {p.abbr}
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
                    {p.fullName}
                  </p>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {p.headquarters} · {p.coverage}
                  </p>
                </div>
              </div>

              {/* Quick Meta */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Est.", value: p.established },
                  { label: "SVT since", value: p.accreditedSince },
                ].map((m) => (
                  <div key={m.label} className="bg-white/60 dark:bg-neutral-900/50 rounded-lg px-3 py-2">
                    <p className="text-[9px] font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500 mb-0.5">
                      {m.label}
                    </p>
                    <p className="text-xs font-bold text-neutral-900 dark:text-white">{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Capabilities */}
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2">
                  Capabilities
                </p>
                <ul className="space-y-1">
                  {p.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                      <svg className={`h-3 w-3 mt-0.5 shrink-0 ${p.accentText}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Regulators */}
              <div className="mt-auto pt-3 border-t border-neutral-200/50 dark:border-neutral-700/40">
                <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-1.5">
                  Regulated by
                </p>
                <div className="flex flex-wrap gap-1">
                  {p.regulators.map((r) => (
                    <span
                      key={r}
                      className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-white/70 dark:bg-neutral-800/70 border border-neutral-200/60 dark:border-neutral-700/60 text-neutral-600 dark:text-neutral-400"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transparency Note */}
        <div className="rounded-2xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-950/20 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-1">
                Transparency &amp; Accreditation
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                SVT status is granted by the Cameroon Ministry of Finance and
                renewed annually. All listed partners are publicly referenced in
                BEAC auction circulars. Tresor does not hold client funds — your
                capital flows directly through regulated banking channels.
              </p>
            </div>
            <Link
              href="/svt-partners"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline shrink-0"
            >
              Full partner page
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
