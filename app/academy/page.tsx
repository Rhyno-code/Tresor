import Link from "next/link";

const articles = [
  {
    title: "Understanding CEMAC Sovereign Debt Auctions",
    time: "5 min read",
    category: "Foundations",
  },
  {
    title: "BTA Discount Math: How Zero-Coupon Bills Pay Out",
    time: "4 min read",
    category: "Yield Mechanics",
  },
  {
    title: "The Role of Primary Dealers (SVT) in Cameroon",
    time: "6 min read",
    category: "Market Structure",
  },
  {
    title: "Tax Exemption Status for Government Securities",
    time: "3 min read",
    category: "Legal & Tax",
  },
];

const securities = [
  {
    id: "bta",
    abbr: "BTA",
    badge: "Short-Term",
    name: "Bons du Trésor Assimilables",
    desc: "Discounted short-term sovereign bills with maturities typically at 13, 26, or 52 weeks (3, 6, or 12 months).",
    facts: ["Maturity: 91 – 364 days", "Zero coupon", "Guaranteed by the State"],
    accent: "border-t-emerald-600",
    badgeClass: "bg-primary-container text-on-primary-container",
  },
  {
    id: "ota",
    abbr: "OTA",
    badge: "Medium & Long-Term",
    name: "Obligations du Trésor Assimilables",
    desc: "Coupon-bearing government bonds with multi-year tenures (2 to 10 years) offering regular interest payouts.",
    facts: ["Maturity: 2 – 10 years", "Annual / semi-annual coupon", "Higher yield"],
    accent: "border-t-tertiary",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
  },
];

const sections = [
  { href: "#articles", label: "Articles" },
  { href: "#securities", label: "Securities" },
];

export default function AcademyPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link href="/" className="text-sm text-primary hover:underline">
        &larr; Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-on-surface">Tresor Academy</h1>
      <p className="text-on-surface-variant mt-2">
        Empowering individual and institutional investors with sovereign finance literacy.
      </p>

      {/* In-page section navigation (M3 assist chips) */}
      <nav aria-label="Academy sections" className="mt-6 flex flex-wrap gap-2">
        {sections.map((s) => (
          <a
            key={s.href}
            href={s.href}
            className="ripple inline-flex items-center rounded-full border border-outline px-4 py-1.5 text-sm font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors"
          >
            {s.label}
          </a>
        ))}
      </nav>

      {/* Articles */}
      <section id="articles" aria-labelledby="articles-heading" className="scroll-mt-24 mt-10">
        <h2 id="articles-heading" className="text-xl font-bold text-on-surface">
          Articles
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {articles.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl border border-outline-variant/50 md-card md-card-interactive hover:border-primary/40"
            >
              <div className="flex items-center justify-between text-xs text-on-surface-variant mb-2">
                <span className="font-medium text-primary">{item.category}</span>
                <span>{item.time}</span>
              </div>
              <h3 className="text-base font-bold text-on-surface">{item.title}</h3>
              <p className="text-xs text-on-surface-variant mt-2">
                Learn the institutional mechanics behind African sovereign bonds.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Securities (formerly the /securities page) */}
      <section id="securities" aria-labelledby="securities-heading" className="scroll-mt-24 mt-14">
        <h2 id="securities-heading" className="text-xl font-bold text-on-surface">
          Securities Overview: BTA vs. OTA
        </h2>
        <p className="text-on-surface-variant mt-2">
          Discover sovereign debt instruments issued by the Treasury across the CEMAC zone.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {securities.map((s) => (
            <article
              key={s.id}
              className={`p-6 rounded-2xl border border-outline-variant/50 border-t-4 ${s.accent} md-card`}
            >
              <span
                className={`inline-flex rounded-full px-3 py-0.5 text-xs font-medium ${s.badgeClass}`}
              >
                {s.badge}
              </span>
              <h3 className="text-xl font-bold mt-3 text-on-surface">
                {s.abbr} <span className="font-normal text-on-surface-variant">({s.name})</span>
              </h3>
              <p className="text-sm text-on-surface-variant mt-2">{s.desc}</p>
              <ul className="mt-4 pt-4 border-t border-outline-variant/50 flex flex-wrap gap-2">
                {s.facts.map((f) => (
                  <li
                    key={f}
                    className="rounded-lg bg-surface-container-high/70 px-2.5 py-1 text-xs text-on-surface-variant"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/calculator"
            className="ripple inline-flex h-10 items-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:shadow-md-1 transition-shadow"
          >
            Estimate your yield
          </Link>
          <Link
            href="/waitlist"
            className="ripple inline-flex h-10 items-center rounded-full border border-outline px-6 text-sm font-medium text-primary hover:bg-primary/8 transition-colors"
          >
            Join the waitlist
          </Link>
        </div>
      </section>
    </div>
  );
}
