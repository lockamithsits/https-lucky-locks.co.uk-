import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { sitemapPages } from "@/lib/pages";

export const dynamic = "force-static";

const LASTMOD = "2026-11-09";

function priority(path: string): number {
  if (path === "/") return 1.0;
  if (path === "/services/" || path === "/areas/") return 0.9;
  if (path.startsWith("/areas/")) return 0.7;
  if (path === "/reviews/") return 0.6;
  if (path === "/about/" || path === "/contact/" || path === "/faq/" || path === "/prices/") return 0.7;
  return 0.8;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages.map((p) => ({
    url: `${SITE.domain}${p.path}`,
    lastModified: LASTMOD,
    changeFrequency: p.path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: priority(p.path),
  }));
}
