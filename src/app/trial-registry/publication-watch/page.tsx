import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

type Publication = { pmid: string; title: string; publicationDate: string | null; publicationTypes: string[]; corrections: { type: string; citation: string; pmid: string | null }[]; matchBasis: string; pubmedUrl: string };
type Study = { nctId: string; title: string; sourceUrl: string; publications: Publication[] };
type Watch = { generatedAt: string | null; status: string; studiesChecked: number; publicationMatches: number; records: Study[]; failures: { batch: string; message: string }[]; notes: string[] };
const file = path.join(process.cwd(), "public/data/neuromodulation-publication-watch.json");
const watch = JSON.parse(fs.readFileSync(file, "utf8")) as Watch;

export const metadata = pageMetadata({
  title: "Neuromodulation Publication Watch",
  description: "A bounded PubMed discovery index linking neuromodulation trial identifiers to independently indexed publication records when exact identifiers are present.",
  path: "/trial-registry/publication-watch",
});

export default function PublicationWatchPage() {
  const trail = breadcrumbTrail({ segments: ["trial-registry", "publication-watch"], currentLabel: "Publication watch" });
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research index · PubMed discovery</p>
        <h1 className="editorial-title">The Neuromodulation Publication Watch</h1>
        <p className="max-w-3xl text-lg text-body">A bounded discovery index for PubMed records that explicitly contain a ClinicalTrials.gov study identifier.</p>
        <p className="max-w-3xl text-body">This is a separate signal from citations listed by a trial registry. Exact identifier presence is required; title similarity alone is not treated as proof of a publication relationship.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/trial-registry" className="font-semibold text-brand-strong underline underline-offset-4">Trial registry</Link>
          <Link href="/trial-registry/evidence-graph" className="font-semibold text-brand-strong underline underline-offset-4">Registry citation graph</Link>
          <Link href="/trial-registry/change-ledger" className="font-semibold text-brand-strong underline underline-offset-4">Change ledger</Link>
          <a href="/resources/neuromodulation-publication-watch-methodology.md" download className="font-semibold text-brand-strong underline underline-offset-4">Methodology</a>
        </div>
      </header>
      <section className="grid gap-4 border-y border-line py-5 sm:grid-cols-3" aria-label="Publication watch summary">
        <div><p className="text-xs uppercase tracking-wide text-muted">Study identifiers checked</p><p className="text-3xl font-semibold text-ink">{watch.studiesChecked}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Exact-ID PubMed matches</p><p className="text-3xl font-semibold text-ink">{watch.publicationMatches}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Snapshot status</p><p className="text-sm font-semibold text-ink">{watch.status}</p><p className="text-xs text-muted">{watch.generatedAt ? new Date(watch.generatedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC" : "No successful snapshot yet"}</p></div>
      </section>
      {watch.status === "awaiting-registry-baseline" ? <p className="border border-line bg-well p-5 text-body">The ClinicalTrials.gov snapshot baseline has not yet been established. This publication search will begin after that source archive contains study identifiers.</p> : null}
      {watch.status === "partial" ? <p className="border border-line bg-well p-5 text-body">This snapshot is partial. One or more PubMed search batches failed; see the run metadata before interpreting coverage.</p> : null}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Exact-identifier publication records</h2>
        {watch.records.some(study => study.publications.length) ? <div className="divide-y divide-line border-y border-line">
          {watch.records.filter(study => study.publications.length).map(study => <article key={study.nctId} className="space-y-3 py-5">
            <div><p className="text-xs font-semibold uppercase tracking-wide text-muted">{study.nctId}</p><h3 className="text-lg font-semibold text-ink">{study.title}</h3><a href={study.sourceUrl} target="_blank" rel="noreferrer" className="text-sm text-brand-strong underline underline-offset-4">ClinicalTrials.gov record</a></div>
            <ul className="space-y-3">{study.publications.map(publication => <li key={publication.pmid} className="border-l-2 border-line pl-4">
              <a href={publication.pubmedUrl} target="_blank" rel="noreferrer" className="font-semibold text-brand-strong underline underline-offset-4">{publication.title || "PubMed record " + publication.pmid}</a>
              <p className="text-xs text-muted">PMID {publication.pmid}{publication.publicationDate ? " · " + publication.publicationDate : ""}</p>
              {publication.publicationTypes.length ? <p className="text-xs text-muted">PubMed publication types: {publication.publicationTypes.join(", ")}</p> : null}
              {publication.corrections.length ? <p className="text-xs text-muted">Correction/retraction relationship metadata present: {publication.corrections.map(x => x.type).join(", ")}</p> : null}
              <p className="mt-1 text-xs text-muted">{publication.matchBasis}</p>
            </li>)}</ul>
          </article>)}
        </div> : <p className="border-y border-line py-8 text-body">No exact-identifier PubMed matches are recorded in this snapshot. This does not establish that no publications exist.</p>}
      </section>
      <section className="space-y-2 border-t border-line pt-6"><h2 className="text-xl font-semibold text-ink">Coverage and limitations</h2><ul className="list-disc space-y-2 pl-6 text-sm text-body">{watch.notes.map(note => <li key={note}>{note}</li>)}</ul>{watch.failures.length ? <p className="text-xs text-muted">Failed batches: {watch.failures.length}. The run is labelled partial.</p> : null}</section>
    </article>
  );
}
