import assert from "node:assert/strict";
import { test } from "node:test";
import { isEditorialDate } from "../src/lib/reviewers";
import { GLOSSARY, termSlug } from "../src/lib/glossary";
import { CRAWLER_GROUPS, renderRobots } from "../src/lib/crawlers";
import { GET, revalidate } from "../src/app/robots.txt/route";
import sitemap from "../src/app/sitemap";
import { ALL_ARTICLES } from "../src/lib/articles";
import { HUBS } from "../src/lib/hubs";
import { pageMetadata } from "../src/lib/metadata";
import { searchMetadata } from "../src/app/search/metadata";
import { medicalWebPage, website } from "../src/lib/schema";
import { SITE } from "../src/lib/site";

test("only the search landing page is indexable and SearchAction uses the public GET URL", () => {
  const landing = searchMetadata("directory");
  assert.deepEqual(landing.robots, { index: true, follow: true });
  assert.equal(landing.alternates?.canonical, "/search");

  const results = searchMetadata("results");
  assert.deepEqual(results.robots, { index: false, follow: true });
  assert.equal(results.alternates?.canonical, "/search");
  assert.equal(results.openGraph?.url, "/search");
  assert.deepEqual(website().potentialAction, {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: SITE.url + "/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  });
});

test("schema distinguishes publication, updates and verified reviews", () => {
  const page = {
    title: "Guide",
    description: "Guide summary",
    path: "/guide",
    lastUpdated: "2026-10-01",
    status: "sourced" as const,
  };
  const schema = medicalWebPage(page);
  assert.equal(schema.headline, page.title);
  assert.equal(schema.mainEntityOfPage, SITE.url + page.path);
  assert.equal(schema.dateModified, page.lastUpdated);
  assert.equal(schema.author["@id"], SITE.url + "/#organization");
  assert.ok(!("datePublished" in schema));

  const publishedAt = "2026-09-01";
  const unresolved = medicalWebPage({
    ...page, publishedAt, status: "reviewed",
    review: { reviewer: "missing", reviewedAt: "2026-09-30" },
  });
  assert.equal(unresolved.datePublished, publishedAt);
  assert.ok(!("reviewedBy" in unresolved));
  assert.ok(!("lastReviewed" in unresolved));
});

test("hub and guide titles fit with any brand suffix and remain unique", () => {
  const titles = new Set<string>();
  for (const page of [...HUBS, ...ALL_ARTICLES]) {
    const { title } = pageMetadata({
      path: "/" + page.slug,
      title: page.seoTitle ?? page.title,
    });
    const rendered = typeof title === "string"
      ? `${title} | ${SITE.shortName}`
      : title && "absolute" in title ? title.absolute : undefined;
    // The comparison guide has an explicitly branded editorial title.
    if (page.slug === "nerve-pain-vs-muscle-pain-vs-joint-pain") {
      assert.equal(rendered, "Nerve Pain vs. Muscle Pain vs. Joint Pain: Symptoms & Relief | PainMedicine.com");
    } else {
      assert.ok(rendered && rendered.length <= 60, page.slug);
    }
    assert.ok(!titles.has(rendered), rendered);
    titles.add(rendered);
    assert.ok(page.description.trim() && page.description.length <= 155, page.slug);
  }
});

test("every guide is discoverable and sitemap dates match editorial records", () => {
  const entries = sitemap();
  const dates = new Map(entries.map(({ url, lastModified }) => [url, lastModified]));
  assert.equal(entries.length, dates.size);
  assert.ok(dates.has(SITE.url + "/search"));
  assert.ok(!entries.some(({ url }) => url.startsWith(SITE.url + "/search?")));
  for (const hub of HUBS) {
    assert.deepEqual(dates.get(`${SITE.url}/${hub.slug}`), new Date(hub.lastUpdated));
  }
  for (const article of ALL_ARTICLES) {
    const path = `/${article.hub}/${article.slug}`;
    const hub = HUBS.find((h) => h.slug === article.hub);
    assert.ok(hub?.planned.some(({ href }) => href === path), path);
    assert.deepEqual(dates.get(SITE.url + path), new Date(article.lastUpdated), path);
    for (const { href } of article.related) {
      assert.ok(dates.has(SITE.url + href.split("#")[0]), href);
    }
  }
});

test("editorial dates must exist on the calendar", () => {
  assert.ok(isEditorialDate("2024-02-29"));
  for (const invalid of ["2025-02-29", "2026-02-30", "2026-13-01", "2026-04-31", "2026-1-1", ""]) {
    assert.equal(isEditorialDate(invalid), false, invalid);
  }
});

test("glossary anchors are unique and nonempty", () => {
  const anchors = GLOSSARY.map(({ term }) => termSlug(term));
  assert.ok(anchors.every(Boolean));
  assert.equal(new Set(anchors).size, anchors.length);
});

test("robots.txt lists each crawler once and never blocks search or citation", () => {
  const text = renderRobots();
  assert.ok(text.includes(`\nSitemap: ${SITE.url}/sitemap.xml\n`));
  assert.match(text, /User-agent: \*\nAllow: \/\n/);
  const agents = CRAWLER_GROUPS.flatMap(group => [...group.agents]);
  assert.equal(new Set(agents).size, agents.length);
  for (const agent of agents) assert.ok(text.includes(`User-agent: ${agent}\n`), agent);
  for (const group of CRAWLER_GROUPS.slice(0, 2)) assert.ok(group.allow, group.name);
});

test("turning off training blocks only the training group", () => {
  const text = renderRobots(CRAWLER_GROUPS.map(g => ({ ...g, allow: g.name !== "AI model training" })));
  assert.equal(text.match(/^Disallow: \/$/gm)?.length, 1);
  const training = text.split("\n\n").find(block => block.includes("GPTBot"))!;
  assert.match(training, /Disallow: \/$/);
  assert.ok(!training.includes("OAI-SearchBot"));
});

test("robots route returns plain text with one canonical sitemap and no indexing block", async () => {
  assert.equal(revalidate, 3600);
  const response = GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain/);
  assert.equal(response.headers.get("x-robots-tag"), null);
  const text = await response.text();
  assert.equal(text, renderRobots());
  assert.deepEqual(text.match(/^Sitemap: .*$/gm), ["Sitemap: https://painmedicine.com/sitemap.xml"]);
  for (const { url } of sitemap()) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, SITE.url);
    assert.equal(parsed.search + parsed.hash, "");
  }
});
