import { findRegisteredStudy, researchTopics, studySource, studyTitle } from "../src/lib/researchTopics";
import { test } from "node:test";
import assert from "node:assert/strict";
import { candidate, digest, filters, limits, results, searchResearch, topics } from "../src/lib/observatory";
import { CANDIDATES, LAST_REVIEWED } from "../src/lib/pipeline";

test("stage and condition views cover each sourced entry including migraine", () => {
  assert.deepEqual(filters.map((group, view) => group.map((_, index) => results(view, index).length)),
    [[6, 1, 1, 3, 1], [11, 1, 4, 2, 3, 1], [4, 3, 2, 2, 1, 1]]);
  assert.deepEqual(new Set(results(1, 0)), new Set(CANDIDATES));
  assert.deepEqual(new Set(topics.flatMap((_, i) => results(2, i))), new Set(CANDIDATES));
  for (const item of CANDIDATES) {
    assert.equal(candidate(item.name), item);
    assert.ok(limits[item.name]);
    assert.match(item.source.url, /^https:\/\//);
  }
});

test("dated announcements keep their original sources when the tracker changes", () => {
  const sources = ["3408242", "adneuris-therapeutics-reaches", "lexicon-pharmaceuticals-reports-third-quarter-2026",
    "vertex-reports-third-quarter-2026", "vertex-reports-third-quarter-2026", "sangamo-therapeutics-launches-auction"];
  digest.forEach((event, i) => {
    assert.ok(event.date <= (digest[i - 1]?.date ?? LAST_REVIEWED));
    assert.ok(candidate(event.name).source.url.includes(sources[i]));
  });
  assert.equal(digest.find(event => event.name === "Suzetrigine")?.investigationalUse, "Diabetic neuropathy");
});

test("study status stays distinct from development phase", () => {
  const stand = candidate("ST-503");
  assert.match(stand.registry!.url, /NCT06980948$/);
  assert.match(stand.studyStatus!, /1\/2 study suspended/);
  const rtx = candidate("Resiniferatoxin");
  assert.match(rtx.source.url, /NCT05449132$/);
  assert.equal(rtx.studyStatus, "Study completed");
});

test("study comparisons stay within the topic and distinguish actual completion from estimates", () => {
  const seen = new Set<string>();
  for (const page of researchTopics) {
    assert.ok(page.studies.length >= 2);
    assert.equal(page.status, "sourced");
    for (const study of page.studies) {
      assert.ok(page.topic.names.includes(study.name));
      assert.match(study.id, /^NCT\d{8}$/);
      assert.ok(!seen.has(study.id));
      seen.add(study.id);
      assert.equal(studySource(study).url, "https://clinicaltrials.gov/study/" + study.id);
      assert.equal(!!study.completed, study.status === "Completed");
      assert.ok(study.started <= (study.completed ?? study.posted));
      assert.ok((study.completed ?? study.started) <= study.posted && study.posted <= page.lastUpdated);
    }
  }
});

test("research search uses curated topics, codes and dated headlines without duplicating programs", () => {
  assert.deepEqual(searchResearch(" VX 993 ").items, [candidate("VX-993")]);
  assert.deepEqual(new Set(searchResearch("NERVE pain").items), new Set(results(2, 0)));
  assert.deepEqual(searchResearch("Dogwood").items, [candidate("Halneuron")]);
  assert.equal(searchResearch("migraine").groups[0].name, "Migraine");
  assert.deepEqual(searchResearch("migraine").items, [candidate("Rimegepant")]);
  for (const term of ["  ", "---", "unknown program"]) {
    assert.deepEqual(searchResearch(term), { groups: [], items: [] });
  }
});

test("a trial ID resolves to the specific study even with two trials of one drug", () => {
  const seen = new Set<string>();
  for (const page of researchTopics) {
    for (const study of page.studies) {
      const hit = findRegisteredStudy(study.id);
      assert.equal(hit?.item, candidate(study.name));
      assert.equal(hit?.path, page.path + "#" + study.id);
      assert.equal(typeof study.hasResults, "boolean");
      assert.ok(!seen.has(studyTitle(study)));
      seen.add(studyTitle(study));
    }
  }
  assert.equal(findRegisteredStudy(" nct-06423703 ")?.study.focus, "Bunion surgery");
  assert.equal(findRegisteredStudy("NCT 06545097")?.study.focus, "Abdominal surgery");
  for (const term of ["NCT", "NCT00000000", "NCT05558410#extra", "05558410"]) {
    assert.equal(findRegisteredStudy(term), undefined);
  }
});

test("migraine outcomes keep the two-hour percentages separate from monthly changes", () => {
  const acute = findRegisteredStudy("NCT03461757")!.study;
  const prevention = findRegisteredStudy("NCT03732638")!.study;
  assert.ok(acute.hasResults && prevention.hasResults);
  const differences = (study: typeof acute) => study.outcomes?.map(o =>
    [o.unit, (o.treatment - o.placebo).toFixed(1)]);
  assert.deepEqual(differences(acute), [["percent", "10.3"], ["percent", "8.3"]]);
  assert.deepEqual(differences(prevention), [["monthly-days", "-0.8"]]);
});
