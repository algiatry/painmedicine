import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_ARTICLES } from "../src/lib/articles";
import { guideDirectory } from "../src/lib/guideDirectory";
import { HUBS } from "../src/lib/hubs";
import { researchTopics } from "../src/lib/researchTopics";
import { observatory } from "../src/lib/observatory";
import { paths } from "../src/lib/readingPaths";
import sitemap from "../src/app/sitemap";

test("the public directory covers each guide, hub and trial comparison exactly once", () => {
  const expected = [
    ...ALL_ARTICLES.map(page => `/${page.hub}/${page.slug}`),
    ...HUBS.map(page => "/" + page.slug),
    "/" + observatory.slug,
    ...researchTopics.map(page => page.path),
  ];
  const listed = guideDirectory.flatMap(section => section.guides.map(guide => guide.href));
  assert.deepEqual(listed.sort(), expected.sort());
  assert.equal(new Set(guideDirectory.map(section => section.id)).size, guideDirectory.length);
  for (const section of guideDirectory) {
    assert.ok(section.guides.length, section.id);
    assert.ok(section.guides.every(guide => guide.title.trim()));
  }
});

test("reading goals have unique targets and link to three published steps", () => {
  const routes = new Set(sitemap().map(page => new URL(page.url).pathname));
  assert.equal(new Set(paths.map(path => path.id)).size, paths.length);
  for (const { steps } of paths) {
    assert.equal(steps.length, 3);
    assert.equal(new Set(steps.map(step => step.href)).size, steps.length);
    for (const { href } of steps) assert.ok(routes.has(href.split("#")[0]), href);
  }
});
