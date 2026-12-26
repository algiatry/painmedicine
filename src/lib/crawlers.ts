import { SITE } from "./site";

/**
 * Crawler policy, served at /robots.txt. To change one, edit `allow` here.
 *
 * robots.txt is a request, not access control: well-behaved crawlers follow
 * it, others may not. A crawler with its own group ignores the `*` group, so
 * each group below states its rule in full.
 */
export const CRAWLER_GROUPS = [
  {
    name: "Search engines",
    note: "Classic web search. Google AI Overviews also use Googlebot, so blocking it removes the site from both.",
    allow: true,
    agents: ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot"],
  },
  {
    name: "AI search and citation",
    note: "Index or fetch pages so an AI answer can cite and link to them.",
    allow: true,
    agents: [
      "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User",
      "Claude-SearchBot", "Claude-User",
    ],
  },
  {
    name: "AI model training",
    note: "Collect text for training. Set allow to false to opt out without affecting the groups above.",
    // Matches the policy before these groups existed: everything was allowed.
    allow: true,
    agents: [
      "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended",
      "CCBot", "meta-externalagent",
    ],
  },
] as const;

export type CrawlerGroup = { name: string; note: string; allow: boolean; agents: readonly string[] };

export function renderRobots(groups: readonly CrawlerGroup[] = CRAWLER_GROUPS): string {
  const lines = ["# Crawler policy for " + SITE.name + ". Edit src/lib/crawlers.ts to change it.", ""];
  for (const { name, note, allow, agents } of groups) {
    lines.push(`# ${name}: ${allow ? "allowed" : "blocked"}`, `# ${note}`);
    lines.push(...agents.map(agent => "User-agent: " + agent), allow ? "Allow: /" : "Disallow: /", "");
  }
  lines.push("# Everyone else", "User-agent: *", "Allow: /", "");
  lines.push("Host: " + new URL(SITE.url).host, `Sitemap: ${SITE.url}/sitemap.xml`, "");
  return lines.join("\n");
}
