import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the `X-Powered-By: Next.js` response header
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Blank out any application-level Server banner
          { key: "Server", value: "" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // The Securities page now lives as a section of the Academy page.
      { source: "/securities", destination: "/academy#securities", permanent: true },
    ];
  },
};

export default nextConfig;
