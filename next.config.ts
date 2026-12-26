import type { NextConfig } from "next";
import { RETIRED_HUBS } from "./src/lib/redirects";

// Content Security Policy.
// - Next.js hydration + JSON-LD blocks are inline scripts, so 'unsafe-inline' is
//   required for script-src without a nonce (a nonce would force dynamic rendering
//   and defeat static prerendering). 'unsafe-eval' is deliberately NOT allowed.
// - Fonts are self-hosted via next/font, so no external font origins.
// - Vercel Analytics loads from va.vercel-scripts.com and posts to
//   vitals.vercel-insights.com.
// - No iframes, remote images, external fetches, blobs, or workers are used.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No remote images are used; keep the optimizer closed to third-party hosts.
    remotePatterns: [],
    dangerouslyAllowSVG: false,
  },
  async redirects() {
    // statusCode instead of `permanent`, which would send a 308.
    return RETIRED_HUBS.map(hub => ({ ...hub, statusCode: 301 as const }));
  },
  async rewrites() {
    return {
      beforeFiles: [
        // ISR keys are paths. Give short, unfiltered terms a distinct cache
        // entry while keeping the public URL and GET form at /search?q=…
        {
          source: "/search",
          has: [{ type: "query", key: "q", value: "(?<term>[A-Za-z0-9][A-Za-z0-9 -]{0,63})" }],
          missing: [{ type: "query", key: "section" }, { type: "query", key: "page" }],
          destination: "/search/results/:term",
        },
        {
          source: "/search",
          has: [{ type: "query", key: "q" }],
          destination: "/search/results",
        },
      ],
    };
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
