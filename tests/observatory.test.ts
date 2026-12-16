import { test } from "node:test";
import assert from "node:assert/strict";
import { candidate, digest, filters, limits, results, topics } from "../src/lib/observatory";
import { CANDIDATES, LAST_REVIEWED } from "../src/lib/pipeline";

test("stage and condition views cover each sourced entry and allow empty topics", () => {
  assert.deepEqual(filters.map((group, view) => group.map((_, index) => results(view, index).length)),
    [[6, 1, 1, 3, 1], [10, 1, 4, 2, 2, 1], [4, 3, 2, 2, 1, 0]]);
  assert.deepEqual(new Set(results(1, 0)), new Set(CANDIDATES));
  assert.deepEqual(new Set(topics.flatMap((_, i) => results(2, i))), new Set(CANDIDATES));
  for (const item of CANDIDATES) {
    assert.equal(candidate(item.name), item);
    assert.ok(limits[item.name]);
    assert.match(item.source.url, /^https:\/\//);
  }
});

test("dated announcements keep their original sources when the tracker changes", () => {
  const sources = ["3408242", "adneuris-therapeutics-reaches", "lexicon-pharmaceuticals-reports-third-quarter-2026",
    "vertex-reports-third-quarter-2026", "vertex-reports-third-quarter-2026", "sangamo-therapeutics-launches-auction"];
  digest.forEach((event, i) => {
    assert.ok(event.date <= (digest[i - 1]?.date ?? LAST_REVIEWED));
    assert.ok(candidate(event.name).source.url.includes(sources[i]));
  });
  assert.equal(digest.find(event => event.name === "Suzetrigine")?.investigationalUse, "Diabetic neuropathy");
});

test("study status stays distinct from development phase", () => {
  const stand = candidate("ST-503");
  assert.match(stand.registry!.url, /NCT06980948$/);
  assert.match(stand.studyStatus!, /1\/2 study suspended/);
  const rtx = candidate("Resiniferatoxin");
  assert.match(rtx.source.url, /NCT05449132$/);
  assert.equal(rtx.studyStatus, "Study completed");
});
