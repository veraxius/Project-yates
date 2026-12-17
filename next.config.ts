import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Content-Security-Policy.
//
// Starts from "block everything, then allow only what the site really uses":
//  - scripts/styles/fonts/images/fetches come from this same origin only
//    (next/font self-hosts the Google fonts at build time, so no font CDN)
//  - no iframes, no plugins, the page cannot be framed, forms post to this site
//
// 'unsafe-inline' for scripts/styles is needed because Next.js writes small
// inline <script> tags (the React payload) into statically generated pages. The
// alternative (per-request nonces) forces every page to be rendered on each
// visit and would turn off static generation and caching, so it is not used.
// What keeps that acceptable: no visitor input is ever written into a page.
// There are no accounts (enrollment, payment and sign-in happen on LearnWorlds)
// and the only input the site accepts, the landing-page forms and the chat, is
// sent to /api/leads and /api/chat and passed on to n8n. What the visitor types is
// never written into a page by the server (the chat shows it as plain text through
// React, which escapes it). If that changes (a search box, comments, anything that
// writes input back as HTML), revisit this policy.
//
// If you later add a third-party service, extend the matching directive:
//   Stripe.js / embedded checkout -> script-src, frame-src, connect-src https://js.stripe.com / https://api.stripe.com
//   LearnWorlds embed / n8n chat   -> frame-src / script-src for that host
//
// Google Tag Manager (GTM-PHVRS29F, loaded in app/layout.tsx) needed:
//   script-src  https://www.googletagmanager.com
//   img-src     https://www.googletagmanager.com https://www.google-analytics.com (GTM's noscript pixel)
//   connect-src https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com
//   frame-src   https://www.googletagmanager.com (GTM's noscript iframe fallback)
//
// Cloudflare Web Analytics injects its own beacon script at the edge
// (static.cloudflareinsights.com) once turned on for the zone in the Cloudflare
// dashboard - it is not something this app loads itself, so it needs the same
// allowances as GTM or its beacon is silently blocked by this CSP:
//   script-src  https://static.cloudflareinsights.com
//   connect-src https://cloudflareinsights.com
//
// Zoho SalesIQ (the chat widget loaded in app/layout.tsx) needed, per Zoho's own
// docs for the widget: its own script host plus the wider *.zoho.com /
// *.zohopublic.com / *.zohostatic.com / *.zohocdn.com family it pulls assets
// (static.zohocdn.com serves its JS/CSS bundles) and opens chat sockets from:
//   script-src  https://*.zohopublic.com https://*.zohostatic.com https://*.zohocdn.com
//   style-src   https://*.zohopublic.com https://*.zohostatic.com https://*.zohocdn.com
//   img-src     https://*.zohopublic.com https://*.zohostatic.com https://*.zoho.com https://*.zohocdn.com
//   font-src    https://*.zohostatic.com https://*.zohocdn.com
//   connect-src https://*.zoho.com https://*.zohopublic.com https://*.zohocdn.com wss://*.zohopublic.com
//   frame-src   https://*.zohopublic.com
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com https://*.zohopublic.com https://*.zohostatic.com https://*.zohocdn.com${isDev ? " 'unsafe-eval'" : ""}`, // eval only for dev tooling
  "style-src 'self' 'unsafe-inline' https://*.zohopublic.com https://*.zohostatic.com https://*.zohocdn.com",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://i.ytimg.com https://*.zohopublic.com https://*.zohostatic.com https://*.zoho.com https://*.zohocdn.com",
  "font-src 'self' data: https://*.zohostatic.com https://*.zohocdn.com",
  `connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://cloudflareinsights.com https://*.zoho.com https://*.zohopublic.com https://*.zohocdn.com wss://*.zohopublic.com${isDev ? " ws: wss:" : ""}`, // ws only for hot reload in dev
  "frame-src https://www.googletagmanager.com https://www.youtube.com https://*.zohopublic.com", // noscript fallback iframe (GTM) + landing-page video embed + SalesIQ chat frame
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // HTTPS only, for 2 years, including subdomains.
  // TODO(domain): "preload" is a long-term commitment. Only submit the domain to
  // https://hstspreload.org once the FINAL custom domain (and all its subdomains)
  // serve HTTPS. Removing a domain from the preload list takes months.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Do not advertise the framework in an "X-Powered-By: Next.js" header.
  poweredByHeader: false,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // Addresses of the on-site checkout that was removed when enrollment, payment
  // and accounts moved to LearnWorlds. They now lead to the course page, whose
  // "Enroll" buttons go to LearnWorlds. Temporary (307) on purpose, so browsers
  // do not remember them forever.
  async redirects() {
    return [
      // www is a separate, unredirected copy of the whole site (confirmed live:
      // https://www.ybuniversity.com/ serves 200, not a redirect) - duplicate
      // content under a second host that the canonical tag alone doesn't fix.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ybuniversity.com" }],
        destination: "https://ybuniversity.com/:path*",
        permanent: true,
      },

      { source: "/learn/enroll", destination: "/learn", permanent: false },
      { source: "/welcome", destination: "/learn", permanent: false },

      // Pages from the site that existed before this rebuild (confirmed via
      // Search Console: Google still has them indexed and they still bring in
      // real clicks/impressions). Permanent (301) on purpose, to carry that
      // search equity over to the closest matching page on the new site instead
      // of losing it to a 404.
      { source: "/course-overview", destination: "/learn", permanent: true },
      { source: "/course-overview-old", destination: "/learn", permanent: true },
      { source: "/career-change-to-yacht-sales", destination: "/discover", permanent: true },
      { source: "/enroll-now", destination: "/discovery-pass", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/yachtsforsale", destination: "/opportunities", permanent: true },
      { source: "/blogs", destination: "/", permanent: true },
      { source: "/yacht-broker-license-requirements-florida", destination: "/learn", permanent: true },
      { source: "/is-yacht-broker-certification-worth-it-florida", destination: "/learn", permanent: true },
      { source: "/become-a-yacht-broker-in-florida", destination: "/discover", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/course", destination: "/learn", permanent: true },
      { source: "/course/yacht-broker-university-certification-course", destination: "/learn", permanent: true },
      // :path* so a leftover nested page (e.g. the old password-reset form)
      // still lands somewhere sensible instead of a fresh 404.
      { source: "/student-dashboard/:path*", destination: "/discovery-pass", permanent: true },
      { source: "/student-registration", destination: "/discovery-pass", permanent: true },
      { source: "/events", destination: "/yb-experience", permanent: true },
      { source: "/cart", destination: "/discovery-pass", permanent: true },
      { source: "/instructor", destination: "/network", permanent: true },
      { source: "/instructors", destination: "/network", permanent: true },
      { source: "/instructor-registration", destination: "/network", permanent: true },
      { source: "/become_a_teacher", destination: "/network", permanent: true },
      { source: "/contact-old", destination: "/contact", permanent: true },
      { source: "/privacy-old", destination: "/privacy", permanent: true },
      { source: "/term_conditions", destination: "/terms", permanent: true },
      // The on-site checkout removed when enrollment moved to LearnWorlds (see
      // the /learn/enroll and /welcome redirects above) left this one behind too.
      { source: "/payment-confirmation", destination: "/learn", permanent: true },
    ];
  },

  images: {
    // No external image hosts are used anywhere in the site, so none are allowed.
    // The optimizer therefore cannot be pointed at a remote URL.
    remotePatterns: [],
    // Only the images that live in /public (flat folder, no query strings).
    localPatterns: [
      { pathname: "/*.png", search: "" },
      { pathname: "/*.jpg", search: "" },
    ],
    // Widths actually needed by the layouts (see the `sizes` props in the code).
    deviceSizes: [640, 828, 1080, 1200, 1920, 3840],
    imageSizes: [128, 256, 384],
    qualities: [75, 90],
    // Optimized images are cached for 31 days.
    minimumCacheTTL: 2678400,
    dangerouslyAllowSVG: false,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
