import test from "node:test";
import assert from "node:assert/strict";
import { followUpGuides } from "../src/lib/followUpGuides";

test("each curated pair leads directly to two other guides or research pages", () => {
  for (const [source, guides] of followUpGuides) {
    assert.equal(new Set([source, ...guides.map(g => g.href)]).size, 3, source);
    for (const guide of guides) {
      assert.match(guide.href, /^\/[a-z-]+\/[a-z0-9-]+$/);
      assert.ok(guide.label.trim() && guide.detail.trim());
    }
  }
});
