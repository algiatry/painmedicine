import assert from "node:assert/strict";
import { test } from "node:test";
import { ALL_ARTICLES } from "../src/lib/articles";
import { areas, homeGoals, treatmentLinks } from "../src/lib/homePaths";
import { regions } from "../src/lib/conditionRegions";
import sitemap from "../src/app/sitemap";
import { choices } from "../src/app/pain-relief-today/choices";

test("homepage body-area previews lead to Atlas condition guides", () => {
  for (const [, slug] of areas) {
    assert.ok(
      regions.some((region) => region.slugs.includes(slug)),
      slug,
    );
    assert.ok(
      ALL_ARTICLES.some((article) => article.hub === "conditions" && article.slug === slug),
      slug,
    );
  }
});

test("homepage relief and treatment dialogs link to published pages", () => {
  const paths = new Set(sitemap().map(entry => new URL(entry.url).pathname));
  const hrefs = [
    ...treatmentLinks.map(([, href]) => href),
    ...choices.flatMap(choice => choice.guides.map(guide => guide.href)),
  ];
  for (const href of hrefs) assert.ok(paths.has(href.split("#")[0]), href);
});

test("each homepage goal offers four distinct published destinations", () => {
  const paths = new Set(sitemap().map(entry => new URL(entry.url).pathname));
  for (const goal of homeGoals) {
    const links = new Set(goal.links.map(([, href]) => href));
    assert.equal(links.size, 4);
    for (const href of links) assert.ok(paths.has(href.split("#")[0]), href);
  }
});
