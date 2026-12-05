import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { allowIndexing, publicSiteUrl } from "../lib/site-env";

// Nothing here depends on the request, so with cacheComponents on, Next would
// otherwise render this once at build time and freeze whatever
// NEXT_PUBLIC_SITE_URL/ROBOTS_ALLOW_INDEX were set to then - a later env var
// change in Railway would need a build with an empty cache to ever take
// effect. connection() opts it into per-request rendering instead, the
// cacheComponents-compatible way to do what app/sitemap.ts already gets for
// free from calling `new Date()`.
export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();
  if (!allowIndexing()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const base = publicSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    // Only pointed at a sitemap once NEXT_PUBLIC_SITE_URL is set (app/sitemap.ts
    // returns an empty sitemap until then, so there is nothing to point to).
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
