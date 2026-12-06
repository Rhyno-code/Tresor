import Link from "next/link";

type Block = { heading: string; body: string };
type Section = { id: string; label: string; title: string; intro: string; blocks: Block[] };

const LAST_UPDATED = "2 December 2026";

const SECTIONS: Section[] = [
  {
    id: "disclosures",
    label: "Disclosures",
    title: "Regulatory Disclosures",
    intro: "What Tresor is, what it is not, and the risks of sovereign securities.",
    blocks: [
      {
        heading: "1. Platform Nature & Scope",
        body: "Tresor is an informational and technological platform providing educational resources, yield estimation tools, and pre-transactional waitlist interest collection for CEMAC sovereign securities.",
      },
      {
        heading: "2. No Custodial Services",
        body: "Tresor does not receive, hold, or transmit investor funds. All financial settlement and custody of BTA and OTA securities are exclusively conducted by authorized Spécialistes en Valeurs du Trésor (SVT) banks regulated by COBAC and BEAC.",
      },
      {
        heading: "3. Sovereign Risk Notice",
        body: "Government securities are backed by the full faith and credit of the issuing sovereign state. While considered the benchmark risk-free asset in the regional financial ecosystem, investors should evaluate macro-economic terms prior to committing capital.",
      },
    ],
  },
  {
    id: "terms",
    label: "Terms",
    title: "Terms of Use",
    intro: "The rules for using the Tresor website and its tools.",
    blocks: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing or using Tresor you agree to these Terms. If you do not agree, please do not use the platform.",
      },
      {
        heading: "2. Educational Use Only",
        body: "Content, rate boards and calculators are provided for information and education. They are not investment, tax or legal advice, and rates shown are indicative and may differ from actual BEAC auction results.",
      },
      {
        heading: "3. Your Account",
        body: "You are responsible for the accuracy of the information you provide and for keeping your login credentials confidential. You must tell us promptly if you suspect unauthorised use of your account.",
      },
      {
        heading: "4. Waitlist & Expressions of Interest",
        body: "Joining the waitlist or expressing interest is not an order, a subscription or a commitment to buy or sell any security. Any transaction is concluded only with a licensed SVT bank under that bank's own terms.",
      },
      {
        heading: "5. Acceptable Use",
        body: "You agree not to misuse the platform, attempt to gain unauthorised access, scrape it at scale, or use it for unlawful purposes.",
      },
      {
        heading: "6. Limitation of Liability",
        body: "To the extent permitted by law, Tresor is not liable for losses arising from reliance on indicative information, service interruptions, or the acts or omissions of third-party banks and regulators.",
      },
      {
        heading: "7. Changes to These Terms",
        body: "We may update these Terms from time to time. The date at the top of this page shows the latest revision; continued use after a change means you accept the updated Terms.",
      },
    ],
  },
  {
    id: "privacy",
    label: "Privacy",
    title: "Privacy Policy",
    intro: "How Tresor collects, uses and protects your personal data.",
    blocks: [
      {
        heading: "1. Data We Collect",
        body: "Information you give us (name, email, phone number, target investment volume) when you register or join the waitlist, and basic technical data (device, browser, pages visited) needed to run and secure the site.",
      },
      {
        heading: "2. How We Use Your Data",
        body: "To operate your account, manage the waitlist, notify you about upcoming auctions, introduce you to partner SVT banks at your request, improve the platform, and meet legal obligations.",
      },
      {
        heading: "3. Sharing",
        body: "We share personal data with a partner SVT bank only when you ask us to, and with service providers who process data on our behalf under confidentiality obligations. We do not sell your personal data.",
      },
      {
        heading: "4. Retention & Security",
        body: "We keep personal data only as long as needed for the purposes above or as required by law, and apply technical and organisational measures to protect it against loss and unauthorised access.",
      },
      {
        heading: "5. Your Rights",
        body: "Subject to applicable law, you may request access to, correction of, or deletion of your personal data, and may object to marketing messages at any time by contacting us or using the unsubscribe option.",
      },
    ],
  },
  {
    id: "consumer-protection",
    label: "Consumer Protection",
    title: "Consumer Protection Notice",
    intro: "A short notice about your position as a consumer of this service.",
    blocks: [
      {
        heading: "Your protections",
        body: "You are entitled to clear, accurate and non-misleading information. Tresor aims to present risks, indicative rates and the roles of the SVT banks plainly, and nothing on the platform should be read as a guaranteed return. Investing in securities involves risk, and you should only commit capital you understand and can afford to lock in until maturity. Your rights under applicable Cameroonian and CEMAC consumer protection law are not limited by these pages.",
      },
    ],
  },
];

export default function LegalPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full">
      <Link href="/" className="text-sm text-primary hover:underline">
        &larr; Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-on-surface">Legal &amp; Regulatory Disclosures</h1>
      <p className="text-on-surface-variant mt-2">
        Transparency, risk notices, and educational platform scope.
      </p>
      <p className="text-xs text-on-surface-variant mt-1">Last updated: {LAST_UPDATED}</p>

      {/* In-page navigation (M3 assist chips) */}
      <nav aria-label="Legal sections" className="mt-6 flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="ripple inline-flex items-center rounded-full border border-outline px-4 py-1.5 text-sm font-medium text-on-surface-variant hover:bg-on-surface/8 transition-colors"
          >
            {s.label}
          </a>
        ))}
      </nav>

      <div className="mt-8 space-y-8">
        {SECTIONS.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className="scroll-mt-24 md-card p-6 sm:p-8 rounded-2xl border border-outline-variant/50"
          >
            <h2 id={`${s.id}-heading`} className="text-xl font-bold text-on-surface">
              {s.title}
            </h2>
            <p className="mt-1 text-sm text-on-surface-variant">{s.intro}</p>

            <div className="mt-6 space-y-5 text-sm text-on-surface-variant leading-relaxed">
              {s.blocks.map((b) => (
                <div key={b.heading}>
                  <h3 className="text-base font-bold text-on-surface">{b.heading}</h3>
                  <p className="mt-1">{b.body}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-xs text-on-surface-variant">
        This page is a general summary and does not replace advice from a qualified legal professional.
      </p>
    </div>
  );
}
