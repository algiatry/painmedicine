import assert from "node:assert/strict";
import test from "node:test";
import { browse, entries, topics, relatedTerms } from "../src/lib/glossaryBrowse";

test("topics cover each stable glossary anchor exactly once", () => {
  assert.deepEqual(topics.flatMap(t => t.ids).sort(), entries.map(e => e.id).sort());
  for (const entry of entries) {
    assert.equal(browse(entry.term)[0], entry);
    assert.ok(!relatedTerms(entry.id).includes(entry));
  }
});

test("plain phrases rank ahead of incidental definition mentions", () => {
  assert.equal(browse(" NERVE PAIN ")[0].id, "neuropathic-pain");
  assert.equal(browse("light touch")[0].id, "allodynia");
  assert.deepEqual(browse("", "A"), entries.filter(e => e.term.startsWith("A")));
  assert.deepEqual(browse("xxxxx"), []);
});
