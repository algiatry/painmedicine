import test from "node:test";
import assert from "node:assert/strict";
import { ALL_ARTICLES } from "../src/lib/articles";
import { relatedGroups } from "../src/lib/relatedGuides";

test("related categories retain the editorial lead and every link exactly once", () => {
  for (const { related, slug } of ALL_ARTICLES) {
    const groups = relatedGroups(related);
    assert.equal(groups[0]?.items[0], related[0], slug);
    assert.equal(new Set(groups.map(g => g.id)).size, groups.length, slug);
    assert.deepEqual(groups.flatMap(g => g.items.map(r => r.href)).sort(),
      related.map(r => r.href).sort(), slug);
  }
});
