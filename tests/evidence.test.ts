import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ARTICLE_BODIES } from "../src/components/bodies";
import { ALL_ARTICLES } from "../src/lib/articles";
import { answerProblems, unverifiedFields } from "../src/lib/evidence";
import { CANDIDATES } from "../src/lib/pipeline";
import { findRegisteredStudy } from "../src/lib/researchTopics";

const structured = ALL_ARTICLES.filter(a => a.answerFirst || a.evidenceTable);

test("answers directly follow their heading and tables have full headers", () => {
  assert.ok(structured.length >= 2);
  for (const article of structured) {
    const html = renderToStaticMarkup(createElement(ARTICLE_BODIES[article.slug], { article }));
    for (const { id } of article.answerFirst ?? []) {
      assert.match(html, new RegExp(`<h2 id="${id}"[^>]*>[^<]+</h2><div data-answer-first="${id}"`), id);
    }
    if (!article.evidenceTable) continue;
    const table = html.match(/<table data-evidence-table[\s\S]*?<\/table>/)![0];
    const { rows } = article.evidenceTable;
    assert.match(table, /<caption/);
    assert.equal(table.match(/scope="col"/g)!.length, 5);
    assert.equal(table.match(/scope="row"/g)!.length, rows.length);
    if (rows.some(row => unverifiedFields(row).length)) assert.match(table, /not yet verified/i);
  }
});

test("table status agrees with the pipeline tracker and known registry records", () => {
  for (const row of structured.flatMap(a => a.evidenceTable?.rows ?? [])) {
    for (const trial of row.status?.trials ?? []) assert.ok(findRegisteredStudy(trial), trial);
    const candidate = CANDIDATES.find(item => row.option.startsWith(item.name));
    if (!candidate) continue;
    const label = row.status!.label;
    if (candidate.phase === "Approved") assert.match(label, /^FDA-approved/);
    else assert.ok(label.startsWith("Not FDA-approved") && label.includes(candidate.phase), row.option);
  }
});

test("long answers and dropped qualifiers are reported", () => {
  const block = { id: "x", question: "?", answer: "word ".repeat(71), requiredQualifiers: ["not approved"] };
  assert.deepEqual(answerProblems(block), { length: 71, missing: ["not approved"] });
  assert.deepEqual(answerProblems({ ...block, answer: "Not approved " + "word ".repeat(45) }), { length: null, missing: [] });
});
