import { existsSync } from "node:fs";
import { readingLinks, readingMap } from "../src/lib/treatmentReading";
import { test } from "node:test";
import assert from "node:assert/strict";
import { comparisonDefaults, approaches, beyondMedication, safety, filterGuides } from "../src/lib/treatmentTopics";
import { TREATMENT_ARTICLES } from "../src/lib/treatments";
import { getHub } from "../src/lib/hubs";

const guides = getHub("treatments")!.planned.flatMap(({ title, href, blurb }) =>
  href ? [{ title, href, blurb, slug: href.split("/").pop()!, questions: [], review: "", reading: {} }] : [],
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
  assert.equal(new Set(comparisonDefaults).size, 2);
  for (const slug of comparisonDefaults) {
    assert.ok(guides.some((guide) => guide.slug === slug));
  }
});

test("treatment search accepts names and readable slugs and can return no matches", () => {
  assert.deepEqual(filterGuides(guides, null, "  KETAMINE ").map((g) => g.slug), ["ketamine"]);
  assert.equal(filterGuides(guides, null, "medication organ safety").length, 1);
  assert.ok(filterGuides(guides, null, "cartilage").some((g) => g.slug === "joint-steroid-injections"));
  assert.equal(filterGuides(guides, null, "zzzzzz").length, 0);
  assert.equal(filterGuides(guides, null, "").length, guides.length);
});

test("every comparison topic resolves to an existing guide with its original question", () => {
  assert.deepEqual(Object.keys(readingMap).sort(), guides.map((g) => g.slug).sort());
  for (const article of TREATMENT_ARTICLES) {
    const questions = article.faqs.map((faq) => faq.question);
    const links = readingLinks(article.slug, questions);
    assert.deepEqual(Object.keys(links), Object.keys(readingMap[article.slug]), article.slug);
    for (const { title, id } of Object.values(links)) {
      if (id.startsWith("guide-question-")) {
        assert.equal(questions[Number(id.split("-").pop()) - 1], title);
      }
    }
  }
});

test("comparison follows reordered FAQs and never substitutes a missing question", () => {
  const slug = "movement-as-medicine";
  const questions = TREATMENT_ARTICLES.find((a) => a.slug === slug)!.faqs.map((faq) => faq.question);
  assert.equal(readingLinks(slug, questions.reverse()).benefits?.id, "guide-question-4");
  assert.equal(readingLinks(slug, []).benefits, undefined);
  assert.equal(readingLinks(slug, questions).safety, undefined);
});

test("each explorer approach has distinct clinical artwork", () => {
  assert.equal(new Set(approaches.map(({ art }) => art)).size, approaches.length);
  for (const { art } of approaches) {
    assert.ok(existsSync(`public/clinical/${art}.webp`), art);
  }
});
