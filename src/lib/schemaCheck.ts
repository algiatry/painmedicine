import type { JsonLdNode } from "./schema";

const REQUIRED: Record<string, string[]> = {
  Organization: ["name", "url", "publishingPrinciples"],
  MedicalWebPage: ["@id", "url", "name", "description", "dateModified", "author", "publisher"],
  Person: ["@id", "name", "honorificSuffix", "url"],
  MedicalCondition: ["@id", "name"],
  MedicalTherapy: ["@id", "name"],
  Drug: ["@id", "name"],
  MedicalTrial: ["@id", "name", "code", "status", "sameAs"],
  BreadcrumbList: ["@id", "itemListElement"],
  FAQPage: ["@id", "mainEntity"],
};

/** Problems in one JSON-LD document. An empty list means it is safe to publish. */
export function schemaProblems(document: object, review: { reviewed: boolean }): string[] {
  const problems: string[] = [];
  function walk(value: unknown, path: string) {
    if (value === undefined || value === null || value === "" || Number.isNaN(value)) {
      problems.push(`${path} is ${value === "" ? "empty" : String(value)}`);
    } else if (typeof value === "string") {
      if (/\b(undefined|null|NaN|TODO)\b|\[object Object\]/.test(value)) problems.push(`${path} leaks "${value}"`);
    } else if (typeof value === "object") {
      const entries = Object.entries(value);
      if (!entries.length) problems.push(`${path} is empty`);
      for (const [key, child] of entries) walk(child, `${path}.${key}`);
    }
  }
  walk(document, "$");

  const graph = (document as { "@graph"?: JsonLdNode[] })["@graph"] ?? [];
  if (!graph.length) return [...problems, "missing @graph"];
  const ids = graph.map(node => node["@id"]).filter(Boolean);
  if (new Set(ids).size !== ids.length) problems.push("duplicate @id");
  for (const node of graph) {
    for (const key of REQUIRED[node["@type"]] ?? []) {
      if (!(key in node)) problems.push(`${node["@type"]} is missing ${key}`);
    }
  }

  const page = graph.find(node => node["@type"] === "MedicalWebPage");
  if (!page) return problems;
  // Links to the WebSite resolve on the homepage. These must resolve here.
  for (const key of ["author", "publisher", "reviewedBy", "breadcrumb", "mainEntity"]) {
    for (const ref of [page[key] ?? []].flat() as { "@id"?: string }[]) {
      if (!ids.includes(ref["@id"])) problems.push(`${key} points outside the graph: ${ref["@id"]}`);
    }
  }
  const people = graph.filter(node => node["@type"] === "Person").length;
  for (const [name, present] of [
    ["reviewedBy", "reviewedBy" in page], ["lastReviewed", "lastReviewed" in page], ["Person", people > 0],
  ] as const) {
    if (present !== review.reviewed) problems.push(`${name} disagrees with the review label`);
  }
  return problems;
}
