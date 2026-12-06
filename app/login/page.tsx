"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <Link href="/" className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white capitalize">
          tresor
        </Link>
        <h1 className="text-xl font-bold mt-3 text-neutral-900 dark:text-white">
          Sign In to Your Account
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Access your sovereign investment tracker and educational dashboard
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-outline-variant/50 md-card space-y-4">
        <div>
          <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
            Email or Phone
          </label>
          <input
            type="text"
            placeholder="investor@example.com"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <div>
          <div className="flex justify-between items-center">
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 uppercase">
              Password
            </label>
            <a href="#" className="text-xs text-emerald-600 hover:underline">
              Forgot?
            </a>
          </div>
          <input
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full md-input text-sm text-neutral-900 dark:text-white"
          />
        </div>

        <Link
          href="/dashboard"
          className="w-full inline-flex items-center justify-center rounded-full bg-emerald-600 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition-colors ripple hover:shadow-md-1"
        >
          Sign In
        </Link>

        <div className="text-center text-xs text-neutral-500 pt-2">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-emerald-600 hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
