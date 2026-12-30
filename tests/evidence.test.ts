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
    "pain-medicines-and-kidney-disease", "pain-medicines-and-liver-disease",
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

test("organ safety tables keep study populations, limits and identifiers together", () => {
  const cases = [
    ["kidney", "8062491", /gabapentin/i, /hemodialysis/i],
    ["kidney", "25874600", /NSAID/i, /observational/i],
    ["liver", "16317692", /131 patients with acute liver failure.*38%/i, /cannot estimate/i],
    ["liver", "34558847", /12 people with compensated cirrhosis/i, /cannot establish safety.*decompensated/i],
  ] as const;
  for (const [organ, id, population, limit] of cases) {
    const guide = structured.find(a => a.slug === "pain-medicines-and-" + organ + "-disease")!;
    const row = guide.studyTable!.rows.find(r => r.source === "https://pubmed.ncbi.nlm.nih.gov/" + id + "/");
    assert.ok(row, id);
    assert.match(row.measure, population);
    assert.match(row.limit, limit);
    assert.match(guide.answerFirst![0].answer, organ === "liver"
      ? /get medical help immediately, even if you feel well/i
      : /single test cannot.*prescription/i);
  }
});

test("investigational drugs keep unknowns explicit and cite surgical observations separately", () => {
  const article = structured.find(a => a.slug === "suzetrigine")!;
  const html = renderToStaticMarkup(createElement(ARTICLE_BODIES[article.slug], { article }));
  const cases = [
    ["VX-993", "https://news.vrtx.com/news-releases/news-release-details/vertex-announces-results-phase-2-study-vx-993-treatment-acute", /bunion surgery.*did not test diabetic nerve pain/i],
    ["Cebranopadol", "https://epostersonline-2.s3.amazonaws.com/asraspring2026/asraspring2026.12001ca.NORMAL.pdf", /surgical trials.*cannot establish long-term safety/i],
  ] as const;
  for (const [name, url, scope] of cases) {
    const row = article.evidenceTable!.rows.find(r => r.option === name)!;
    assert.deepEqual(unverifiedFields(row), ["onset", "organ", "interactions"]);
    assert.match(row.tradeoffs!, scope);
    assert.equal(row.tradeoffsSource?.url, url);
    assert.ok(article.references.some(r => r.url === url));
    const tr = html.split("<tr ").find(part => part.includes(">" + name + "</th>"))!.split("</tr>")[0];
    assert.ok(tr.includes('href="' + url + '"') && tr.includes(row.tradeoffs!));
    for (const label of ["Onset", "Organ cautions", "Interactions"]) {
      assert.ok(tr.includes(label + ": not yet verified"), name + " " + label);
    }
  }
});

test("symptom guides retain diagnostic caveats and put urgent care before study results", () => {
  const cases = [
    ["why-does-my-body-ache-all-over", "urgent", "Timing alone cannot", "30803847", "23183941"],
    ["burning-tingling-pins-and-needles", "emergency", "Location alone cannot", "21929918", "27088890"],
    ["nerve-pain-vs-muscle-pain-vs-joint-pain", "care", "alone cannot identify", "15733628", "31150093"],
    ["why-does-pain-come-and-go", "urgent", "Timing alone cannot", "28708009", "30995523"],
    ["pain-despite-normal-tests", "care", "cannot measure how much pain", "19411389", "8208267"],
    ["why-does-pain-move-around-my-body", "care", "Location alone cannot", "30297331", "31608144"],
  ] as const;
  for (const [slug, urgentId, caveat, first, second] of cases) {
    const article = structured.find(a => a.slug === slug)!;
    const block = article.answerFirst![0];
    assert.deepEqual(answerProblems(block), { length: null, missing: [] }, slug);
    assert.ok(block.answer.includes(caveat), slug);
    const html = renderToStaticMarkup(createElement(ARTICLE_BODIES[slug], { article }));
    const urgent = html.indexOf('<h2 id="' + urgentId + '"');
    const table = html.indexOf("<table data-evidence-table");
    assert.ok(urgent >= 0 && urgent < table, slug);
    assert.match(html.slice(urgent, table), /emergency (care|services|help)/i, slug);
    assert.ok(html.includes(caveat), slug);
    assert.deepEqual(article.studyTable!.rows.map(row => row.source),
      [first, second].map(id => "https://pubmed.ncbi.nlm.nih.gov/" + id + "/"), slug);
    for (const row of article.studyTable!.rows) {
      assert.ok(html.slice(table).includes(row.limit), row.topic);
      assert.equal(article.references.filter(r => r.url === row.source).length, 1, row.topic);
    }
  }
});

test("specialist guides connect visit preparation to the relevant study and credential checks", () => {
  const studies = [
    ["when-to-see-a-pain-specialist", "29322830"],
    ["what-kind-of-doctor-should-i-see-for-pain", "21963002"],
    ["what-does-a-pain-management-doctor-do", "19418100"],
    ["pain-clinics-vs-pain-medicine", "19318652"],
  ] as const;
  for (const [slug, pmid] of studies) {
    const article = structured.find(a => a.slug === slug);
    assert.ok(article?.answerFirst?.length && article.studyTable, slug);
    const html = renderToStaticMarkup(createElement(ARTICLE_BODIES[slug], { article }));
    assert.ok(html.includes('href="/visit-checklist"'), slug);
    assert.ok(html.slice(html.indexOf("<table"), html.indexOf("</table>")).includes(
      'href="https://pubmed.ncbi.nlm.nih.gov/' + pmid + '/"'), slug);
    if (slug === "when-to-see-a-pain-specialist") {
      assert.ok(html.slice(0, html.indexOf("<table")).includes('id="urgent"'));
    }
    if (slug === "pain-clinics-vs-pain-medicine") {
      assert.ok(html.includes('href="https://www.fsmb.org/contact-a-state-medical-board"'));
      assert.ok(html.includes('href="https://www.certificationmatters.org/"'));
    }
  }
});
