import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ALL_ARTICLES } from "../src/lib/articles";
import { guideCover } from "../src/lib/guideCover";

test("all guide covers resolve to local WebPs", () => {
  for (const src of new Set(ALL_ARTICLES.map(guideCover))) {
    assert.match(src, /^\/clinical\/[a-z-]+\.webp$/);
    const bytes = readFileSync("public" + src);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", src);
  }
});

test("guide covers match regional topics and use a neutral fallback", () => {
  const condition = (slug: string) => guideCover({ hub: "conditions", slug });
  assert.equal(condition("low-back-pain"), "/clinical/lumbar.webp");
  assert.equal(condition("migraine"), "/clinical/brain.webp");
  assert.equal(condition("shoulder-pain"), "/clinical/shoulder.webp");
  assert.equal(condition("knee-and-hip-osteoarthritis"), "/clinical/knee.webp");
  assert.equal(condition("unknown"), "/clinical/pathway.webp");
});
