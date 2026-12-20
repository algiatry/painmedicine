import { test } from "node:test";
import assert from "node:assert/strict";
import { medicines, filterMedicines } from "../src/lib/medicineComparison";
import { TREATMENT_ARTICLES } from "../src/lib/treatments";

test("medicine lookup matches examples and classes and resets to the entire table", () => {
  const groups = (query: string) => filterMedicines(query).map(row => row.group);
  assert.deepEqual(groups("  IBUPROFEN "), ["NSAIDs"]);
  assert.deepEqual(groups("anti-inflammatory"), ["NSAIDs", "Topical treatments"]);
  assert.deepEqual(groups("Tylenol"), ["Acetaminophen"]);
  assert.deepEqual(groups("nerve pain"), ["Gabapentinoids", "Antidepressants"]);
  assert.deepEqual(groups("medicines for nerve pain"), groups("nerve pain"));
  assert.deepEqual(groups("nerve pain medication"), groups("nerve pain"));
  assert.deepEqual(groups("Lyrica"), ["Gabapentinoids"]);
  assert.deepEqual(groups("Neurontin"), ["Gabapentinoids"]);
  assert.deepEqual(groups("Cymbalta"), ["Antidepressants"]);
  assert.deepEqual(groups("NSAID"), ["NSAIDs", "Topical treatments"]);
  assert.deepEqual(groups("NSAIDs"), groups("NSAID"));
  assert.deepEqual(groups("?!"), []);
  assert.deepEqual(groups("unknown ingredient"), []);
  assert.deepEqual(filterMedicines(""), medicines);
});

test("every comparison row links to a published treatment guide", () => {
  for (const row of medicines) assert.ok(TREATMENT_ARTICLES.some(article => article.slug === row.slug), row.slug);
});
