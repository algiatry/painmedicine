import { test } from "node:test";
import assert from "node:assert/strict";
import { approaches, beyondMedication, safety, filterGuides } from "../src/lib/treatmentTopics";
import { TREATMENT_ARTICLES } from "../src/lib/treatments";
import { getHub } from "../src/lib/hubs";

const guides = getHub("treatments")!.planned.flatMap(({ title, href, blurb }) =>
  href ? [{ title, href, blurb, slug: href.split("/").pop()!, questions: [] }] : [],
);

test("treatment topics and comparison defaults reference live guides", () => {
  for (const group of [...approaches, beyondMedication, safety]) {
    const results = filterGuides(guides, group, "");
    assert.ok(results.length > 0);
    assert.equal(results.length, group.slugs.length, group.label);
  }
  for (const guide of guides) {
    const article = TREATMENT_ARTICLES.find((a) => a.slug === guide.slug);
    assert.ok(article?.faqs.length, guide.slug);
  }
  for (const slug of ["movement-as-medicine", "cbt-and-mindfulness-for-pain"]) {
    assert.ok(guides.some((guide) => guide.slug === slug));
  }
});

test("treatment search accepts names and readable slugs and can return no matches", () => {
  assert.deepEqual(filterGuides(guides, null, "  KETAMINE ").map((g) => g.slug), ["ketamine"]);
  assert.equal(filterGuides(guides, null, "medication organ safety").length, 1);
  assert.equal(filterGuides(guides, null, "zzzzzz").length, 0);
  assert.equal(filterGuides(guides, null, "").length, guides.length);
});
