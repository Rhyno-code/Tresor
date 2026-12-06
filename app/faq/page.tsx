"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "What is Tresor?",
    a: "Tresor is an education-first fintech platform designed to democratize access to sovereign Treasury bills (BTA) and bonds (OTA) in Central Africa. It gives individual and institutional savers clear tools to explore yields, understand BEAC auctions, and connect with licensed primary dealers.",
  },
  {
    q: "Does Tresor hold client funds directly?",
    a: "No. In accordance with regional financial regulations, Tresor acts as an educational and demand aggregation gateway. Client custody and settlements take place through licensed primary dealer banks (Spécialistes en Valeurs du Trésor - SVT).",
  },
  {
    q: "What is the minimum amount required to participate?",
    a: "While standard BEAC primary market units have a 1,000 FCFA face value, aggregated participation through Tresor and partner SVT bank programs allows retail investors to participate starting from 1,000 FCFA.",
  },
  {
    q: "Are the returns tax-exempt?",
    a: "Under regional CEMAC finance frameworks, sovereign debt instruments issued by member state treasuries often benefit from favorable or tax-exempt treatment on interest. Always confirm your specific tax status with your SVT bank or tax advisor.",
  },
  {
    q: "How are BTA and OTA payouts delivered?",
    a: "BTA bills are issued at a discount and pay full face value at maturity, while OTA bonds pay periodic coupons plus principal at term. All proceeds flow from the Treasury via BEAC directly into your SVT bank account.",
  },
  {
    q: "Is joining the waitlist a binding commitment?",
    a: "No. Joining the waitlist simply registers your interest so we can notify you ahead of upcoming BEAC auction windows and introduce you to an accredited SVT dealer bank when you are ready.",
  },
];

const sections = [
  { href: "#questions", label: "Questions" },
  { href: "#support", label: "Support" },
];

const supportChannels = [
  {
    title: "Email Support",
    badge: "Replies in 1 business day",
    badgeClass: "bg-primary-container text-on-primary-container",
    detail: "support@tresor.cm",
    description:
      "General questions on sovereign debt education, waitlist status, and your Tresor account.",
    href: "mailto:support@tresor.cm",
    cta: "Send an email",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    title: "Investor Desk",
    badge: "Mon – Fri · 08:00 – 17:00 WAT",
    badgeClass: "bg-secondary-container text-on-secondary-container",
    detail: "+237 600 00 00 00",
    description:
      "Phone and WhatsApp assistance in English and French for upcoming BEAC auction schedules.",
    href: "tel:+237600000000",
    cta: "Call the desk",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "SVT Custody Inquiries",
    badge: "Partner dealer banks",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    detail: "COBAC & BEAC regulated",
    description:
      "For active account custody, settlement receipts, or coupon payouts, contact your accredited SVT dealer bank.",
    href: "/#svt-partners",
    cta: "View SVT partners",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2L3 7v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full">
      <Link href="/" className="text-sm text-primary hover:underline">
        &larr; Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-2 text-on-surface">
        Frequently Asked Questions
      </h1>
      <p className="text-on-surface-variant mt-2">
        Clear answers about sovereign debt, safety, regulatory alignment, and ways to reach our team.
      </p>

      {/* In-page section navigation (M3 assist chips) */}
      <nav aria-label="FAQ page sections" className="mt-6 flex flex-wrap gap-2">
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

      {/* Questions Accordion Section */}
      <section
        id="questions"
        aria-labelledby="questions-heading"
        className="scroll-mt-24 mt-10"
      >
        <div className="md-card rounded-2xl border border-outline-variant/50 p-6 sm:p-10">
          <h2
            id="questions-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-900 dark:text-on-surface"
          >
            Questions
          </h2>

          <div className="mt-6 border-y border-outline-variant/60 divide-y divide-outline-variant/60">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                    >
                      <span className="text-base sm:text-[17px] font-medium text-emerald-800 dark:text-primary group-hover:text-primary transition-colors">
                        {item.q}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant/50 shadow-sm text-emerald-800 dark:text-primary group-hover:bg-primary-container/60 group-hover:text-primary transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {isOpen ? (
                            <path d="M5 12h14" />
                          ) : (
                            <>
                              <path d="M12 5v14" />
                              <path d="M5 12h14" />
                            </>
                          )}
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ${isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 sm:pr-14 text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section
        id="support"
        aria-labelledby="support-heading"
        className="scroll-mt-24 mt-14"
      >
        <h2 id="support-heading" className="text-xl font-bold text-on-surface">
          Support
        </h2>
        <p className="mt-1 text-sm text-on-surface-variant">
          Need help with waitlist registration, yield estimates, or SVT partner guidance? Reach out through a channel below or send us a message.
        </p>

        {/* Direct Support Channels */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {supportChannels.map((ch) => (
            <div
              key={ch.title}
              className="p-5 rounded-2xl border border-outline-variant/50 md-card md-card-interactive flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-container/60 text-primary">
                    {ch.icon}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${ch.badgeClass}`}
                  >
                    {ch.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-on-surface">
                  {ch.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-primary">
                  {ch.detail}
                </p>
                <p className="mt-2 text-xs text-on-surface-variant leading-relaxed">
                  {ch.description}
                </p>
              </div>

              <Link
                href={ch.href}
                className="ripple -ml-3 self-start inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/8 transition-colors"
              >
                {ch.cta}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Contact / Support Request Card */}
        <div className="mt-6 md-card p-6 sm:p-8 rounded-2xl border border-outline-variant/50">
          <h3 className="text-lg font-bold text-on-surface">
            Send a Support Request
          </h3>
          <p className="mt-1 text-sm text-on-surface-variant">
            Tell us what you need help with and our team will follow up by email. Please do not share passwords or sensitive banking PINs.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-2xl bg-primary-container/50 border border-primary/20 p-6 text-center">
              <h4 className="text-base font-bold text-on-primary-container">
                Support request received
              </h4>
              <p className="mt-1 text-sm text-on-surface-variant">
                Thank you for reaching out. Our team typically responds within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="ripple mt-4 inline-flex items-center justify-center rounded-full border border-outline px-5 py-2 text-xs font-medium text-primary hover:bg-primary/8 transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    required
                    placeholder="e.g. Jean Dupont"
                    className="md-input text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="support-email"
                    className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="md-input text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-topic"
                  className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                >
                  Topic
                </label>
                <select id="support-topic" className="md-input text-sm">
                  <option>General &amp; Educational Inquiry</option>
                  <option>Waitlist &amp; Auction Allocations</option>
                  <option>Yield Calculator &amp; Rates</option>
                  <option>SVT Partner Bank Onboarding</option>
                  <option>Account &amp; Technical Support</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-medium text-on-surface-variant uppercase tracking-wide mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  className="md-input text-sm resize-y"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-on-surface-variant">
                  Looking for regulatory terms?{" "}
                  <Link href="/legal" className="font-medium text-primary hover:underline">
                    Read Legal Disclosures
                  </Link>
                </p>
                <button
                  type="submit"
                  className="ripple inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary hover:shadow-md-1 transition-all cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
