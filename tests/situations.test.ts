import { test } from "node:test";
import assert from "node:assert/strict";
import { situations } from "../src/lib/situations";
import { buildSearchIndex, prepare, search } from "../src/lib/search";

test("every situation provide distinct printable questions and internal routes", () => {
  assert.equal(new Set(situations.map(item => item.id)).size, situations.length);
  const questions = situations.flatMap(item => item.questions);
  assert.equal(new Set(questions).size, questions.length);
  for (const item of situations) {
    assert.equal(item.questions.length, 3);
    assert.ok(item.guides.length >= 3);
    for (const guide of item.guides) assert.match(guide.href, /^\/[a-z-]+[a-z/#-]*$/);
  }
  assert.equal(situations.find(item => item.id === "care")?.guides[0].href, "/conditions#urgent-care");
});

test("patient search can find the situation picker", () => {
  const index = prepare(buildSearchIndex());
  for (const query of ["pain relief by situation", "alternatives to surgery"]) {
    assert.equal(search(index, query)[0]?.href, "/pain-relief-by-situation");
  }
});
