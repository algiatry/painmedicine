import assert from "node:assert/strict";
import { test } from "node:test";
import { buildSearchIndex, compactSearchIndex, prepare, search } from "../src/lib/search";

test("compact header index preserves all ranking inputs and displayed fields", () => {
  const entries = buildSearchIndex();
  const original = prepare(entries);
  const compact = prepare(compactSearchIndex(entries));
  for (const [i, entry] of original.entries()) {
    const { body, _body, ...fields } = entry;
    const { body: packed, _body: words, ...display } = compact[i];
    assert.deepEqual(display, fields);
    assert.deepEqual(new Set(words), new Set(_body), entry.href);
    assert.ok(packed.length <= body.length, entry.href);
  }
  for (const query of ["pain", "sciatica", "doctor near me", "sleep", "nerve pain", "therapy"]) {
    const hits = (index: typeof original) => search(index, query, index.length).map((hit) => hit.href);
    assert.deepEqual(hits(compact), hits(original), query);
  }
});
