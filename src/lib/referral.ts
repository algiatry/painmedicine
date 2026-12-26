/** Where a visit came from, using only the referring domain or ChatGPT-style utm_source tags. */
export type Referral = { channel: "ai" | "search"; engine: string } | { channel: "other" };

const AI: Record<string, string> = {
  "chatgpt.com": "ChatGPT", "chat.openai.com": "ChatGPT",
  "perplexity.ai": "Perplexity", "claude.ai": "Claude", "gemini.google.com": "Gemini",
  "copilot.microsoft.com": "Copilot", "you.com": "You.com",
};
const SEARCH: Record<string, string> = {
  "bing.com": "Bing", "duckduckgo.com": "DuckDuckGo", "search.yahoo.com": "Yahoo",
  "ecosia.org": "Ecosia", "search.brave.com": "Brave",
};

function match(host: string, table: Record<string, string>) {
  return Object.entries(table).find(([domain]) => host === domain || host.endsWith("." + domain))?.[1];
}

/** Google AI Overviews and AI Mode arrive as google.com, so they count as search. */
export function classifyReferral(referrer: string, landingUrl: string): Referral {
  const tag = new URL(landingUrl).searchParams.get("utm_source")?.toLowerCase() ?? "";
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    // Direct visits have an empty referrer.
  }
  const ai = match(host, AI) ?? match(tag, AI);
  if (ai) return { channel: "ai", engine: ai };
  const search = /^(www\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(host) ? "Google" : match(host, SEARCH);
  return search ? { channel: "search", engine: search } : { channel: "other" };
}

/** The outside site and guide for a cited link. Never the full address. */
export function citationProps(href: string, siteOrigin: string, guidePath: string) {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || url.origin === siteOrigin) return null;
  return { domain: url.hostname.replace(/^www\./, ""), guide: guidePath.replace(/^\/|\/$/g, "") };
}
