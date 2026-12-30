import assert from "node:assert/strict";
import { test } from "node:test";
import { buildSnapshot, changedIds, renderChecklist } from "../scripts/hallucination-diff/snapshot";
import { ALL_ARTICLES } from "../src/lib/articles";
import { CANDIDATES } from "../src/lib/pipeline";

test("the snapshot covers structured guides, drug profiles, devices and the whole pipeline", () => {
  const snapshot = buildSnapshot();
  const { guides, pipeline } = snapshot;
  const checklist = renderChecklist(snapshot);
  const ids = guides.map(guide => guide.id);
  for (const a of ALL_ARTICLES) if (a.answerFirst || a.evidenceTable) assert.ok(ids.includes(`/${a.hub}/${a.slug}`));
  for (const id of ["/future-of-pain-medicine/vx-993", "/treatments/spinal-cord-stimulation", "/treatments/intrathecal-pumps",
    "/treatments/cgrp-and-headache-treatments", "/future-of-pain-medicine/neuromodulation"]) assert.ok(ids.includes(id), id);
  for (const guide of guides.filter(g => g.studyTable.length)) {
    for (const row of guide.studyTable) assert.ok(checklist.includes(row.source));
  }
  assert.doesNotMatch(checklist, /\b(?:undefined|null|TODO)\b|\[object Object\]/);
  assert.equal(pipeline.length, CANDIDATES.length);
});

test("status edits show up as changes and in the checklist", () => {
  const before = buildSnapshot();
  const after = structuredClone(before);
  assert.deepEqual(changedIds(before, JSON.parse(JSON.stringify(after))), []);
  after.pipeline[0].phase = "Discontinued";
  assert.deepEqual(changedIds(before, after), [before.pipeline[0].id]);
  assert.ok(renderChecklist(after).includes(`| ${before.pipeline[0].id} | Discontinued |`));
});

test("the quarterly checklist distinguishes surgical observations from unknown onset", () => {
  const snapshot = buildSnapshot();
  const checklist = renderChecklist(snapshot);
  const guide = snapshot.guides.find(g => g.id === "/treatments/suzetrigine")!;
  for (const option of ["VX-993", "Cebranopadol"]) {
    const row = guide.evidenceTable.find(r => r.option === option)!;
    const line = checklist.split("\n").find(s => s.startsWith("- **" + option + "**"))!;
    assert.match(line, /Onset: Not yet verified/);
    assert.ok(line.includes(row.tradeoffs!) && line.includes(row.tradeoffsSource!.url));
    assert.match(line, /Organ cautions — Not yet verified Interactions — Not yet verified/);
  }
});
