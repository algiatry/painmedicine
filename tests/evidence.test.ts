import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ARTICLE_BODIES } from "../src/components/bodies";
import { ALL_ARTICLES } from "../src/lib/articles";
import { answerProblems, unverifiedFields } from "../src/lib/evidence";
import { CANDIDATES } from "../src/lib/pipeline";
import { findRegisteredStudy } from "../src/lib/researchTopics";

const structured = ALL_ARTICLES.filter(a => a.answerFirst || a.evidenceTable || a.studyTable);

test("answers directly follow their heading and tables have full headers", () => {
  for (const slug of ["vx-993", "cebranopadol", "cgrp-and-headache-treatments", "migraine",
    "neuropathic-pain", "spinal-cord-stimulation", "suzetrigine", "antidepressants-and-anticonvulsants"]) {
    const guide = structured.find(a => a.slug === slug);
    assert.ok(guide?.answerFirst?.length && (guide.studyTable || guide.evidenceTable), slug);
  }
  for (const article of structured) {
    const html = renderToStaticMarkup(createElement(ARTICLE_BODIES[article.slug], { article }));
    for (const { id } of article.answerFirst ?? []) {
      assert.match(html, new RegExp(`<h2 id="${id}"[^>]*>[^<]+</h2><div data-answer-first="${id}"`), id);
    }
    const data = article.studyTable ?? article.evidenceTable;
    if (!data) continue;
    const table = html.match(/<table data-evidence-table[\s\S]*?<\/table>/)![0];
    const { rows } = data;
    assert.ok(table.includes("<caption id=" + JSON.stringify(data.id)));
    assert.equal(table.match(/scope="col"/g)!.length, article.studyTable ? 4 : 5);
    assert.equal(table.match(/scope="row"/g)!.length, rows.length);
    for (const row of article.studyTable?.rows ?? []) {
      assert.ok(article.references.some(ref => ref.url === row.source), row.source);
      assert.ok(table.includes(row.source) && row.limit.trim());
    }
    if (article.evidenceTable?.rows.some(row => unverifiedFields(row).length)) assert.match(table, /not yet verified/i);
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
  const block = { id: "x", question: "?", answer: "word ".repeat(61), requiredQualifiers: ["not approved"] };
  assert.deepEqual(answerProblems(block), { length: 61, missing: ["not approved"] });
  assert.deepEqual(answerProblems({ ...block, answer: "Not approved " + "word ".repeat(45) }), { length: null, missing: [] });
});
