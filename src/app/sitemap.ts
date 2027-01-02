import { figureSlugs, figurePath, figureImage } from "@/lib/illustrations";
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
  { path: "/pain-relief-by-situation", lastModified: "2026-12-26" },
  { path: "/illustrations", lastModified: "2026-12-29" },
  { path: "/search", lastModified: "2026-12-20" },
  { path: "/about", lastModified: "2026-12-23" },
  { path: "/medical-disclaimer", lastModified: "2026-11-15" },
  { path: "/find-help", lastModified: "2026-11-15" },
  { path: "/pain-toolkit", lastModified: "2026-12-20" },
  ...researchTopics.map(({ path, lastUpdated }) => ({ path, lastModified: lastUpdated })),
  { path: "/" + observatory.slug, lastModified: observatory.lastUpdated },
  { path: "/headache-diary", lastModified: "2026-12-20" },
  { path: "/pain-diary", lastModified: "2026-12-20" },
  { path: "/visit-checklist", lastModified: "2026-12-20" },
  { path: "/glossary", lastModified: "2026-12-23" },
  { path: "/reviewers", lastModified: "2026-12-24" },
  { path: "/collaborate", lastModified: "2027-01-01" },
  { path: "/briefing", lastModified: "2027-01-01" },
  { path: "/resources", lastModified: "2027-01-01" },
  { path: "/research-dossiers/neuromodulation", lastModified: "2027-01-01" },
  { path: "/trial-registry", lastModified: "2027-01-01" },
  { path: "/trial-registry/evidence-graph", lastModified: "2027-01-01" },
  { path: "/trial-registry/change-ledger", lastModified: "2027-01-01" },
  { path: "/research-briefings/neuromodulation-updates", lastModified: "2027-01-02" },
  { path: "/trial-registry/publication-watch", lastModified: "2027-01-02" },
  { path: "/research-briefings/neuromodulation-provenance", lastModified: "2027-01-02" },
  { path: "/privacy", lastModified: "2026-12-26" },
  { path: "/terms", lastModified: "2026-12-23" },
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

  const figures = Object.keys(figureSlugs).map(title => ({
    url: SITE.url + figurePath({ title }),
    lastModified: new Date("2026-12-29"),
    images: [SITE.url + figureImage({ title })],
  }));

  return [...staticEntries, ...figures, ...hubEntries, ...articleEntries, ...reviewerEntries];
}
