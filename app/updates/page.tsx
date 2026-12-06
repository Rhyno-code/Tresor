"use client";

import { useState } from "react";
import Link from "next/link";

type Category = "Auctions" | "Platform" | "Regulation" | "Education";

const CATEGORIES: ("All" | Category)[] = ["All", "Auctions", "Platform", "Regulation", "Education"];

const CATEGORY_STYLE: Record<Category, string> = {
  Auctions: "bg-primary-container text-on-primary-container",
  Platform: "bg-secondary-container text-on-secondary-container",
  Regulation: "bg-tertiary-container text-on-tertiary-container",
  Education: "bg-surface-container-highest text-on-surface-variant",
};

const UPDATES: {
  date: string;
  category: Category;
  title: string;
  summary: string;
  href?: string;
  cta?: string;
}[] = [
  {
    date: "2026-12-01",
    category: "Auctions",
    title: "December BTA and OTA auction calendar published",
    summary:
      "The next BTA auction is scheduled for Dec 2 and the next OTA auction for Dec 10. Join the waitlist to be notified when allocations open.",
    href: "/waitlist",
    cta: "Join the waitlist",
  },
  {
    date: "2026-11-26",
    category: "Platform",
    title: "New look: Material Design light theme",
    summary:
      "Tresor now ships a refreshed light interface with frosted cards, clearer typography and improved contrast across every page.",
  },
  {
    date: "2026-11-18",
    category: "Auctions",
    title: "November 18 auction results added to the rate board",
    summary:
      "BTA 13W cleared at 5.85% and BTA 26W at 6.20%. Historical averages and sparklines have been updated.",
    href: "/#rates",
    cta: "View live rates",
  },
  {
    date: "2026-11-12",
    category: "Education",
    title: "Academy now includes a Securities section",
    summary:
      "The BTA vs. OTA comparison now lives inside the Academy, next to the guides on auctions, yield mechanics and primary dealers.",
    href: "/academy#securities",
    cta: "Read the overview",
  },
  {
    date: "2026-11-05",
    category: "Regulation",
    title: "Reminder: Tresor does not hold client funds",
    summary:
      "Custody and settlement remain with licensed SVT banks regulated by COBAC and BEAC. See our legal disclosures for the full scope of the platform.",
    href: "/legal",
    cta: "Read disclosures",
  },
  {
    date: "2026-10-29",
    category: "Platform",
    title: "Yield calculator supports maturities up to 5 years",
    summary:
      "Model BTA bills and OTA bonds with adjustable tenure and rate, and compare the estimated payout at maturity.",
    href: "/calculator",
    cta: "Open the calculator",
  },
];

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function UpdatesPage() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const items = filter === "All" ? UPDATES : UPDATES.filter((u) => u.category === filter);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 w-full">
      <Link href="/" className="text-sm text-primary hover:underline">
        &larr; Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-on-surface">Updates</h1>
      <p className="text-on-surface-variant mt-2">
        Auction news, platform releases and regulatory notices from Tresor.
      </p>

      {/* M3 filter chips */}
      <div role="group" aria-label="Filter updates" className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const selected = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(c)}
              className={`ripple inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                selected
                  ? "bg-secondary-container text-on-secondary-container border border-transparent"
                  : "border border-outline text-on-surface-variant hover:bg-on-surface/8"
              }`}
            >
              {selected && (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
              {c}
            </button>
          );
        })}
      </div>

      <ol className="mt-8 space-y-4" aria-live="polite">
        {items.map((u) => (
          <li key={u.title}>
            <article className="p-5 rounded-2xl border border-outline-variant/50 md-card md-card-interactive">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className={`rounded-full px-3 py-0.5 font-medium ${CATEGORY_STYLE[u.category]}`}>
                  {u.category}
                </span>
                <time dateTime={u.date} className="text-on-surface-variant">
                  {formatDate(u.date)}
                </time>
              </div>
              <h2 className="mt-3 text-lg font-bold text-on-surface">{u.title}</h2>
              <p className="mt-1.5 text-sm text-on-surface-variant leading-relaxed">{u.summary}</p>
              {u.href && (
                <Link
                  href={u.href}
                  className="ripple mt-3 -ml-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
                >
                  {u.cta}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </article>
          </li>
        ))}
      </ol>

      {items.length === 0 && (
        <p className="mt-8 text-sm text-on-surface-variant">No updates in this category yet.</p>
      )}

      <p className="mt-10 text-xs text-on-surface-variant">
        Illustrative content. Official auction results and calendars are published by BEAC and the
        Ministry of Finance.
      </p>
    </div>
  );
}
