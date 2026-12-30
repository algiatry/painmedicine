import assert from "node:assert/strict";
import { test } from "node:test";
import { GLOSSARY, termSlug } from "../src/lib/glossary";
import { ALL_ARTICLES, getArticle } from "../src/lib/articles";
import { CANDIDATES } from "../src/lib/pipeline";
import { researchTopics, trialNodes } from "../src/lib/researchTopics";
import { REVIEWERS } from "../src/lib/reviewers";
import { schemaProblems } from "../src/lib/schemaCheck";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  aboutFor,
  definedTermSet,
  faqPage,
  guideEntity,
  medicalPageGraph,
  verifiedReviewer,
} from "../src/lib/schema";
import { SITE } from "../src/lib/site";

test("every medical guide gets a valid graph with unique @ids", () => {
  for (const a of ALL_ARTICLES) {
    const path = `/${a.hub}/${a.slug}`;
    const entity = guideEntity(a.hub, a.slug, a.title);
    const graph = medicalPageGraph(
      { ...a, path, about: entity ? undefined : aboutFor(a.hub, a.title, true), citations: a.references },
      {
        trail: [{ name: "Home", path: "/" }, { name: a.hub, path: `/${a.hub}` }, { name: a.title, path }],
        entities: entity ? [entity] : [],
        faqs: a.faqs,
      },
    );
    assert.deepEqual(schemaProblems(graph, { reviewed: Boolean(verifiedReviewer(a.status, a.review)) }), [], path);
    const page = graph["@graph"][0] as Record<string, unknown>;
    assert.ok(page.about, `${path} has about`);
    assert.deepEqual(page.isPartOf, { "@id": WEBSITE_ID });
    assert.deepEqual(page.publisher, { "@id": ORGANIZATION_ID });
    assert.equal((page.citation as unknown[]).length, a.references.length);
    if (a.hub === "conditions") assert.equal(entity?.["@type"], "MedicalCondition", path);
  }
});

test("guides with a different subject than their hub get the right entity type", () => {
  const type = (path: string) => {
    const [, hub, slug] = path.split("/");
    return guideEntity(hub, slug, getArticle(hub, slug)!.title)?.["@type"];
  };
  assert.equal(type("/treatments/suzetrigine"), "Drug");
  assert.equal(type("/future-of-pain-medicine/vx-993"), "Drug");
  assert.equal(type("/treatments/piriformis-syndrome"), "MedicalCondition");
  assert.equal(type("/treatments/epidural-steroid-injections"), "MedicalTherapy");
  assert.equal(type("/future-of-pain-medicine/reading-clinical-trials"), undefined);
});

test("investigational drugs never carry a legal status", () => {
  for (const candidate of CANDIDATES.filter(item => item.phase !== "Approved")) {
    const slug = candidate.name.toLowerCase();
    const entity = guideEntity("future-of-pain-medicine", slug, candidate.name);
    assert.ok(!entity || !("legalStatus" in entity), candidate.name);
  }
});

test("Observatory pages describe each registry record as a MedicalTrial", () => {
  for (const topic of researchTopics) {
    const trials = trialNodes(topic);
    const graph = medicalPageGraph(topic, { entities: trials });
    assert.deepEqual(schemaProblems(graph, { reviewed: false }), [], topic.path);
    assert.deepEqual(trials.map(trial => (trial.code as { codeValue: string }).codeValue), topic.studies.map(s => s.id));
  }
});

test("a reviewer appears in the graph only with a verified review", () => {
  const page = { title: "Guide", description: "Summary", path: "/guide", lastUpdated: "2026-10-01" };
  const review = { reviewer: "test-reviewer", reviewedAt: "2026-09-30" };
  // Synthetic profile, registered for this test alone.
  REVIEWERS.push({
    slug: "test-reviewer", name: "Test Reviewer", credentials: "TEST", headline: "Test", bio: ["Test bio"],
    boards: [], sameAs: [], disclosures: "None", joinedAt: "2026-01-01",
  });
  try {
    for (const reviewedAt of ["", "2026-02-29", "9999-12-31"]) {
      const invalid = medicalPageGraph({ ...page, status: "reviewed", review: { ...review, reviewedAt } });
      assert.deepEqual(schemaProblems(invalid, { reviewed: false }), []);
    }
    const reviewed = medicalPageGraph({ ...page, status: "reviewed", review });
    assert.deepEqual(schemaProblems(reviewed, { reviewed: true }), []);
    const person = reviewed["@graph"].find(node => node["@type"] === "Person")!;
    for (const key of ["sameAs", "affiliation", "description", "image"]) assert.ok(!(key in person), key);
    // A leftover review record on an unreviewed page must stay silent.
    const sourced = medicalPageGraph({ ...page, status: "sourced", review });
    assert.deepEqual(schemaProblems(sourced, { reviewed: false }), []);
  } finally {
    REVIEWERS.pop();
  }
});

test("the validator reports leaks, dangling references and false review claims", () => {
  const graph = medicalPageGraph({ title: "Guide", description: "undefined", path: "/guide", lastUpdated: "2026-10-01", status: "sourced" });
  const page = graph["@graph"][0] as Record<string, unknown>;
  Object.assign(page, { datePublished: null, reviewedBy: { "@id": "missing" } });
  const problems = schemaProblems(graph, { reviewed: false }).join("\n");
  for (const expected of ["leaks", "is null", "points outside the graph: missing", "reviewedBy disagrees"]) {
    assert.ok(problems.includes(expected), expected);
  }
});

test("FAQPage mirrors the visible Q&A verbatim", () => {
  const faqs = ALL_ARTICLES.find((a) => a.faqs.length)!.faqs;
  const node = faqPage("/x", faqs) as unknown as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
  assert.deepEqual(
    node.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
    faqs.map((f) => [f.question, f.answer]),
  );
});

test("a term set names its license only when it has one", () => {
  const url = "https://creativecommons.org/licenses/by/4.0/";
  assert.equal(definedTermSet("/glossary", "Glossary", [], url).license, url);
  assert.ok(!("license" in definedTermSet("/glossary", "Glossary", [])));
});

test("glossary DefinedTerm @ids match the on-page anchors", () => {
  const set = definedTermSet(
    "/glossary",
    "Glossary",
    GLOSSARY.map((t) => ({ name: t.term, description: t.definition, anchor: termSlug(t.term) })),
  ) as unknown as { hasDefinedTerm: { "@id": string }[] };
  assert.equal(set.hasDefinedTerm.length, GLOSSARY.length);
  const ids = set.hasDefinedTerm.map((t) => t["@id"]);
  assert.equal(new Set(ids).size, ids.length, "glossary anchors are unique");
  GLOSSARY.forEach((t, i) => assert.equal(ids[i], `${SITE.url}/glossary#${termSlug(t.term)}`));
});
