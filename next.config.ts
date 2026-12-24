import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";
/** Vercel adds its comments toolbar to preview deployments. */
const toolbar = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}${toolbar}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${toolbar}`,
  "font-src 'self'",
  `connect-src 'self'${toolbar}`,
  "media-src 'self'",
  `frame-src 'self'${toolbar}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Addresses of the previous site
      { source: "/:locale(en|es)/what-we-do", destination: "/:locale/about", permanent: true },
      { source: "/:locale(en|es)/collaborate", destination: "/:locale/contact", permanent: true },
      // Slovak is not ready yet. Temporary, so that /sk can come back.
      { source: "/sk/what-we-do", destination: "/en/about", permanent: false },
      { source: "/sk/collaborate", destination: "/en/contact", permanent: false },
      { source: "/sk", destination: "/en", permanent: false },
      { source: "/sk/:path*", destination: "/en/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
