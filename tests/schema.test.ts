import assert from "node:assert/strict";
import { test } from "node:test";
import { GLOSSARY, termSlug } from "../src/lib/glossary";
import { ALL_ARTICLES } from "../src/lib/articles";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  aboutFor,
  breadcrumbList,
  definedTermSet,
  faqPage,
  jsonLdGraph,
  medicalWebPage,
} from "../src/lib/schema";
import { SITE } from "../src/lib/site";

const MEDICAL_HUBS = [
  "conditions",
  "treatments",
  "understanding-pain",
  "what-is-pain-medicine",
  "future-of-pain-medicine",
];

test("every medical guide gets a MedicalWebPage + BreadcrumbList graph with unique @ids", () => {
  for (const a of ALL_ARTICLES.filter((x) => MEDICAL_HUBS.includes(x.hub))) {
    const path = `/${a.hub}/${a.slug}`;
    const graph = jsonLdGraph(
      medicalWebPage({ ...a, path, about: aboutFor(a.hub, a.title), citations: a.references, breadcrumb: true }),
      breadcrumbList([{ name: "Home", path: "/" }, { name: a.hub, path: `/${a.hub}` }, { name: a.title, path }]),
      a.faqs.length > 0 && faqPage(path, a.faqs),
    );
    const ids = graph["@graph"].map((n) => n["@id"]);
    assert.equal(new Set(ids).size, ids.length, path);
    const page = graph["@graph"][0] as Record<string, unknown>;
    assert.ok(page.about, `${path} has about`);
    assert.match(String((page.about as { "@type": string })["@type"]), /^Medical(Condition|Therapy)$/);
    assert.deepEqual(page.isPartOf, { "@id": WEBSITE_ID });
    assert.deepEqual(page.publisher, { "@id": ORGANIZATION_ID });
    assert.equal((page.citation as unknown[]).length, a.references.length);
    // Never redeclare the site-wide nodes.
    assert.ok(!ids.includes(ORGANIZATION_ID) && !ids.includes(WEBSITE_ID));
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
