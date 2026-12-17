import assert from "node:assert/strict";
import { test } from "node:test";
import { choices, urgentHref } from "../src/app/pain-relief-today/choices";
import { guidePreviews } from "../src/app/pain-relief-today/previews";
import { ALL_ARTICLES } from "../src/lib/articles";
import { reviewLabel } from "../src/lib/search";

test("Daybreak uses one preview per destination and preserves guide questions and review status", () => {
  const previews = guidePreviews();
  const hrefs = choices.flatMap(choice => choice.guides.map(guide => guide.href));
  assert.deepEqual(Object.keys(previews), [...new Set(hrefs.filter(href => href !== urgentHref))]);
  for (const [href, preview] of Object.entries(previews)) {
    assert.ok(preview.title && preview.summary, href);
    const article = ALL_ARTICLES.find(item => href === `/${item.hub}/${item.slug}`);
    if (article) {
      assert.equal(preview.review, reviewLabel(article));
      assert.equal(preview.summary, article.description);
      assert.deepEqual(preview.questions, article.faqs.slice(0, 3).map(item => item.question));
    } else {
      assert.deepEqual(preview.questions, []);
    }
  }
});
