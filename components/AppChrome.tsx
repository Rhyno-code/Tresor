"use client";

import React, { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import PortalSidebar from "@/components/portal/PortalSidebar";
import { applyThemeToDom, getStoredTheme } from "@/components/portal/themeAndProfile";

const POST_LOGIN_PREFIXES = [
  "/dashboard",
  "/onboarding",
  "/portfolio",
  "/auctions",
  "/marketplace",
  "/wallet",
  "/profile",
];

export default function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  // Re-apply stored theme after React Strict Mode dev remounts
  useLayoutEffect(() => {
    applyThemeToDom(getStoredTheme());
  }, []);

  const isPostLogin = POST_LOGIN_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isPostLogin) {
    return <PortalSidebar>{children}</PortalSidebar>;
  }

  return (
    <>
      <Navbar />
      <div className="flex-1 flex flex-col relative z-10">{children}</div>
    </>
  );
}
