"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <Link href="/" className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white capitalize">
          tresor
        </Link>
        <h1 className="text-xl font-bold mt-3 text-neutral-900 dark:text-white">
          Create Your Account
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Begin your journey in sovereign fixed-income investments
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-outline-variant/50 md-card space-y-4">
        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Jean Dupont"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
            Email Address
          </label>
          <input
            type="email"
            placeholder="jean@example.com"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="+237 6XX XX XX XX"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
            Password
          </label>
          <input
            type="password"
            placeholder="Create a strong password"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <Link
          href="/onboarding/kyc"
          className="w-full inline-flex items-center justify-center rounded-full bg-emerald-600 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition-colors ripple hover:shadow-md-1"
        >
          Sign Up &amp; Start KYC
        </Link>

        <div className="text-center text-xs text-neutral-500 pt-2">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-emerald-600 hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
