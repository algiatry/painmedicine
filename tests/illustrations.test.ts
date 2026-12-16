import assert from "node:assert/strict";
import { test } from "node:test";
import { buildIllustrations } from "../scripts/illustrations";
import { collections, guidePath, matchesFigure } from "../src/lib/illustrations";
import { ALL_ARTICLES } from "../src/lib/articles";

const figures = buildIllustrations();

test("illustrations retain source guide, caption, description and isolated SVG artwork", () => {
  assert.equal(figures.length, 100);
  assert.equal(new Set(figures.map(guidePath)).size, 69);
  for (const item of figures) {
    assert.ok(ALL_ARTICLES.some((a) => a.slug === item.slug && a.hub === item.hub && a.references.length));
    assert.ok(item.caption && item.description && item.review, item.title);
    const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
    assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.doesNotMatch(svg, /<(script|foreignObject|image)\b/i);
    for (const source of item.sources) {
      assert.ok(source.href.startsWith(guidePath(item) + "#") || source.href.startsWith("https://"));
    }
  }
  assert.ok(figures.some((item) => item.slug === "migraine" && item.legend.includes("CGRP")));
});

test("collection steps resolve to distinct figures and search uses guide and figure text", () => {
  for (const { titles } of collections) {
    assert.equal(figures.filter((item) => titles.includes(item.title)).length, titles.length);
  }
  const leg = figures.find((item) => item.title === collections[0].titles[0])!;
  assert.ok(matchesFigure(leg, " LEG   sciatica "));
  assert.ok(!matchesFigure(leg, "migraine"));
});
