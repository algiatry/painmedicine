import { researchTopics } from "@/lib/researchTopics";
import { observatory } from "@/lib/observatory";
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { HUBS } from "@/lib/hubs";
import { ALL_ARTICLES } from "@/lib/articles";
import { REVIEWERS } from "@/lib/reviewers";

// Use the displayed policy date or the last substantive page edit.
// Metadata and shared layout changes alone do not reset these dates.
const STATIC_PAGES: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-12-23" },
  { path: "/pain-relief-today", lastModified: "2026-12-17" },
  { path: "/pain-relief-by-situation", lastModified: "2026-12-16" },
  { path: "/illustrations", lastModified: "2026-12-16" },
  { path: "/search", lastModified: "2026-12-20" },
  { path: "/about", lastModified: "2026-12-23" },
  { path: "/medical-disclaimer", lastModified: "2026-11-15" },
  { path: "/find-help", lastModified: "2026-11-15" },
  { path: "/reading-paths", lastModified: "2026-12-20" },
  { path: "/pain-toolkit", lastModified: "2026-12-20" },
  ...researchTopics.map(({ path, lastUpdated }) => ({ path, lastModified: lastUpdated })),
  { path: "/" + observatory.slug, lastModified: observatory.lastUpdated },
  { path: "/headache-diary", lastModified: "2026-12-20" },
  { path: "/pain-diary", lastModified: "2026-12-20" },
  { path: "/visit-checklist", lastModified: "2026-12-20" },
  { path: "/glossary", lastModified: "2026-12-23" },
  { path: "/reviewers", lastModified: "2026-12-20" },
  { path: "/privacy", lastModified: "2026-12-20" },
  { path: "/terms", lastModified: "2026-08-30" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_PAGES.map((page) => ({
    url: `${SITE.url}${page.path}`,
    lastModified: new Date(page.lastModified),
    changeFrequency: "monthly" as const,
    // Homepage is the strongest entry point; the policy/legal pages sit low.
    priority: page.path === "" ? 1 : 0.5,
  }));

  const hubEntries = HUBS.map((h) => ({
    url: `${SITE.url}/${h.slug}`,
    lastModified: new Date(h.lastUpdated),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articleEntries = ALL_ARTICLES.map((a) => ({
    url: `${SITE.url}/${a.hub}/${a.slug}`,
    lastModified: new Date(a.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const reviewerEntries = REVIEWERS.map((r) => ({
    url: `${SITE.url}/reviewers/${r.slug}`,
    lastModified: new Date(r.joinedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...hubEntries, ...articleEntries, ...reviewerEntries];
}
