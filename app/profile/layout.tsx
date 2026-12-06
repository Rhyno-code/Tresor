import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investor Profile & Preferences | Tresor",
  description:
    "Manage your personal investor details, SVT custody preferences, notification settings, and dark theme appearance.",
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {children}
    </div>
  );
}
