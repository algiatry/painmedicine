import { readFile, writeFile } from "node:fs/promises";

const LEDGER = new URL("../public/data/neuromodulation-change-ledger.json", import.meta.url);
const OUTPUT = new URL("../public/data/neuromodulation-publication-watch.json", import.meta.url);
const BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/";
const MAX_STUDIES = 200;
const now = new Date().toISOString();

function tag(xml, name) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">"));
  return match ? match[1].replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\s+/g, " ").trim() : "";
}
function values(xml, name) {
  return [...xml.matchAll(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "g"))].map(m => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
}
// NCBI allows 3 requests per second without an API key.
async function get(url) {
  await new Promise(resolve => setTimeout(resolve, 400));
  const response = await fetch(url, { headers: { "User-Agent": "PainMedicine.com research index (https://painmedicine.com)" } });
  if (!response.ok) throw new Error("NCBI E-utilities HTTP " + response.status);
  return response.text();
}
const ledger = JSON.parse(await readFile(LEDGER, "utf8"));
const ids = [...new Set((ledger.records ?? []).map(x => x.nctId).filter(x => /^NCT\d{8}$/.test(x)))].slice(0, MAX_STUDIES);
if (!ids.length) {
  const prior = JSON.parse(await readFile(OUTPUT, "utf8"));
  await writeFile(OUTPUT, JSON.stringify({ ...prior, lastRunAt: now, status: "awaiting-registry-baseline", notes: ["The ClinicalTrials.gov change-ledger baseline is not initialized; no publication search was run."] }, null, 2) + "\n");
  console.log("Publication watch deferred: registry baseline is not initialized.");
  process.exit(0);
}
const studies = new Map(ids.map(nctId => [nctId, []]));
const failures = [];
for (let offset = 0; offset < ids.length; offset += 10) {
  const batch = ids.slice(offset, offset + 10);
  const term = batch.map(id => '"' + id + '"[All Fields]').join(" OR ");
  const searchUrl = new URL("esearch.fcgi", BASE);
  searchUrl.searchParams.set("db", "pubmed");
  searchUrl.searchParams.set("term", term);
  searchUrl.searchParams.set("retmode", "json");
  searchUrl.searchParams.set("retmax", "200");
  let pmids = [];
  try {
    const search = JSON.parse(await get(searchUrl));
    pmids = search.esearchresult?.idlist ?? [];
    if (pmids.length) {
      const fetchUrl = new URL("efetch.fcgi", BASE);
      fetchUrl.searchParams.set("db", "pubmed");
      fetchUrl.searchParams.set("id", pmids.join(","));
      fetchUrl.searchParams.set("retmode", "xml");
      const xml = await get(fetchUrl);
      const articles = xml.split("<PubmedArticle>").slice(1).filter(part => part.includes("</PubmedArticle>")).map(part => part.split("</PubmedArticle>")[0]);
      for (const article of articles) {
        const pmid = tag(article, "PMID");
        const title = tag(article, "ArticleTitle");
        const abstract = values(article, "AbstractText").join(" ");
        const publicationTypes = values(article, "PublicationType");
        // The first <Year> in a record is DateCompleted, so read the year from PubDate.
        const pubDateXml = article.match(/<PubDate>([\s\S]*?)<\/PubDate>/)?.[1] ?? "";
        const pubDate = tag(pubDateXml, "Year") || tag(pubDateXml, "MedlineDate");
        // ReferenceList holds the IDs of cited papers, not of this article.
        const ownXml = article.split("<ReferenceList>")[0];
        const articleIds = [...ownXml.matchAll(/<ArticleId\s+IdType="([^"]+)"[^>]*>([\s\S]*?)<\/ArticleId>/g)].map(m => ({ type: m[1], value: m[2].replace(/<[^>]+>/g, "").trim() }));
        const corrections = [...article.matchAll(/<CommentsCorrections\s+RefType="([^"]+)"[^>]*>([\s\S]*?)<\/CommentsCorrections>/g)].map(m => ({ type: m[1], citation: tag(m[2], "RefSource"), pmid: tag(m[2], "PMID") || null }));
        const text = article;
        for (const nctId of batch) {
          if (!text.includes(nctId)) continue;
          studies.get(nctId).push({ pmid, title, publicationDate: pubDate || null, publicationTypes, articleIds, corrections, matchBasis: "Exact NCT identifier present in the PubMed record XML", pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/" });
        }
      }
    }
  } catch (error) {
    failures.push({ batch: batch.join(", "), message: String(error).slice(0, 240) });
  }
}
const records = ids.map(nctId => {
  const source = ledger.records.find(x => x.nctId === nctId);
  return { nctId, title: source?.title ?? nctId, sourceUrl: source?.sourceUrl ?? "https://clinicaltrials.gov/study/" + nctId, publications: studies.get(nctId) };
});
const output = {
  schemaVersion: 1,
  generatedAt: now,
  source: "NCBI PubMed via E-utilities",
  status: failures.length ? "partial" : "complete",
  studiesChecked: ids.length,
  publicationMatches: records.reduce((n, r) => n + r.publications.length, 0),
  records,
  failures,
  notes: [
    "This is a bounded search of up to " + MAX_STUDIES + " study identifiers present in the project-maintained ClinicalTrials.gov snapshot.",
    "A match is included only when the exact NCT identifier occurs in the retrieved PubMed record XML.",
    "This search does not establish that all publications arising from a study have been found.",
    "PubMed indexing, metadata and publication-type labels may change; this snapshot is not a systematic literature review.",
    "Registry-listed citations and independently indexed PubMed records are distinct relationship types.",
    "Publication metadata and correction/retraction relationships are not interpreted as evidence of treatment efficacy or safety."
  ]
};
await writeFile(OUTPUT, JSON.stringify(output, null, 2) + "\n");
console.log("PubMed snapshot: " + output.studiesChecked + " studies, " + output.publicationMatches + " exact-identifier matches, " + failures.length + " failed batches.");
