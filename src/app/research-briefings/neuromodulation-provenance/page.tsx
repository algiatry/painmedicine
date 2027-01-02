import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

type Ledger = {
  schemaVersion?: number;
  initializedAt: string | null;
  lastRunAt: string | null;
  sourceDataTimestamp: string | null;
  records: { nctId: string; title?: string; sourceUrl?: string }[];
  events: { observedAt: string; nctId: string; field: string; sourceUrl: string }[];
  notes: string[];
};
type PublicationWatch = {
  generatedAt: string | null;
  status: string;
  studiesChecked: number;
  publicationMatches: number;
  records: { nctId: string; publications: { pmid: string; pubmedUrl: string }[] }[];
  failures: { batch: string; message: string }[];
  notes: string[];
};
const readJson = <T,>(name: string): T => JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data", name), "utf8")) as T;
const ledger = readJson<Ledger>("neuromodulation-change-ledger.json");
const publications = readJson<PublicationWatch>("neuromodulation-publication-watch.json");

export const metadata = pageMetadata({
  title: "Neuromodulation Evidence Provenance Report",
  description: "A source and coverage audit of the PainMedicine.com neuromodulation registry snapshots, observed changes and PubMed publication discovery.",
  path: "/research-briefings/neuromodulation-provenance",
});

function Metric({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return <div className="space-y-1"><p className="text-xs uppercase tracking-wide text-muted">{label}</p><p className="text-3xl font-semibold text-ink">{value}</p><p className="text-xs text-muted">{detail}</p></div>;
}

export default function NeuromodulationProvenancePage() {
  // There is no /research-briefings index page, so the trail goes through the
  // trial registry, whose snapshot data this page reports on.
  const trail = [
    ...breadcrumbTrail({ segments: ["trial-registry"], currentLabel: "Neuromodulation trial registry" }),
    { name: "Evidence provenance report", path: "/research-briefings/neuromodulation-provenance" },
  ];
  const baselineReady = Boolean(ledger.initializedAt);
  const publicationReady = publications.status === "complete" || publications.status === "partial";
  const recordCount = ledger.records.length;
  const eventCount = ledger.events.length;
  const uniqueLinkedStudies = new Set(publications.records.filter(x => x.publications.length).map(x => x.nctId)).size;
  const recentEvents = [...ledger.events].sort((a, b) => b.observedAt.localeCompare(a.observedAt)).slice(0, 12);
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research governance · Source audit</p>
        <h1 className="editorial-title">The Neuromodulation Evidence Provenance Report</h1>
        <p className="max-w-3xl text-lg text-body">A compact audit trail showing which source systems feed this research index, what has actually been captured, and where coverage remains incomplete.</p>
        <p className="max-w-3xl text-body">This report describes data lineage and process state. It does not grade the quality of clinical evidence, adjudicate publication findings or make treatment recommendations.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/trial-registry" className="font-semibold text-brand-strong underline underline-offset-4">Trial registry</Link>
          <Link href="/trial-registry/change-ledger" className="font-semibold text-brand-strong underline underline-offset-4">Change ledger</Link>
          <Link href="/trial-registry/evidence-graph" className="font-semibold text-brand-strong underline underline-offset-4">Registry citation graph</Link>
          <Link href="/trial-registry/publication-watch" className="font-semibold text-brand-strong underline underline-offset-4">PubMed publication watch</Link>
          <a href="/resources/neuromodulation-provenance-report-methodology.md" download className="font-semibold text-brand-strong underline underline-offset-4">Methodology</a>
        </div>
      </header>

      <section className="grid gap-5 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="Provenance summary">
        <Metric label="Registry baseline" value={baselineReady ? "Established" : "Pending"} detail={ledger.initializedAt ? new Date(ledger.initializedAt).toLocaleString("en-US", { dateStyle: "medium", timeZone: "UTC" }) + " UTC" : "No successful baseline snapshot recorded"} />
        <Metric label="Registry records" value={recordCount} detail="Records in the project snapshot archive" />
        <Metric label="Observed changes" value={eventCount} detail="Differences captured between snapshots" />
        <Metric label="PubMed exact-ID matches" value={publications.publicationMatches} detail={publicationReady ? "Matches in the latest publication snapshot" : "Publication watch awaiting registry baseline"} />
      </section>

      {!baselineReady ? <section className="border border-line bg-well p-5 space-y-2"><h2 className="font-semibold text-ink">Registry baseline not yet established</h2><p className="text-sm text-body">The source archive currently contains no captured study records. Consequently, the change history and publication discovery are not yet populated. Zero records here means no baseline has been captured—not that the underlying registries contain no relevant studies.</p></section> : null}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Source lineage</h2>
        <ol className="divide-y divide-line border-y border-line">
          <li className="grid gap-2 py-4 sm:grid-cols-[13rem_1fr]"><p className="font-semibold text-ink">ClinicalTrials.gov API v2</p><div className="space-y-1 text-sm text-body"><p>Discovery and structured study-record source for the selected neuromodulation cohort.</p><p>Project snapshot: {ledger.lastRunAt ? new Date(ledger.lastRunAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC" : "No successful snapshot recorded"}.</p><a href="https://clinicaltrials.gov/data-api/about-api" target="_blank" rel="noreferrer" className="text-brand-strong underline underline-offset-4">Official API documentation</a></div></li>
          <li className="grid gap-2 py-4 sm:grid-cols-[13rem_1fr]"><p className="font-semibold text-ink">Project change ledger</p><div className="space-y-1 text-sm text-body"><p>Compares successive snapshots and records fields observed to differ. It is not a complete registry history.</p><p>Captured records: {recordCount}; retained events: {eventCount}.</p><p>Registry dataset timestamp: {ledger.sourceDataTimestamp ?? "Not recorded"}.</p></div></li>
          <li className="grid gap-2 py-4 sm:grid-cols-[13rem_1fr]"><p className="font-semibold text-ink">NCBI PubMed / E-utilities</p><div className="space-y-1 text-sm text-body"><p>Independent bibliographic discovery based on exact ClinicalTrials.gov NCT identifier presence in retrieved PubMed record XML.</p><p>Status: {publications.status}; study identifiers checked: {publications.studiesChecked}; exact matches: {publications.publicationMatches}; distinct matched studies: {uniqueLinkedStudies}.</p><p>Last generated: {publications.generatedAt ? new Date(publications.generatedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC" : "No successful snapshot recorded"}.</p><a href="https://www.ncbi.nlm.nih.gov/books/NBK25499/" target="_blank" rel="noreferrer" className="text-brand-strong underline underline-offset-4">NCBI E-utilities documentation</a></div></li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Coverage and limitations</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-body">
          <li>The registry snapshot covers only the project’s configured discovery queries and captured records.</li>
          <li>The change ledger records differences observed between successful snapshots; it cannot reconstruct changes that occurred before the first baseline or between unobserved states.</li>
          <li>The publication watch is bounded to the first 200 study identifiers in the snapshot per run and requires an exact NCT identifier in PubMed record XML.</li>
          <li>Articles that omit trial identifiers, publications outside PubMed and other scholarly outputs may not be detected.</li>
          <li>Registry-listed references and PubMed exact-identifier matches are distinct relationship types and should not be conflated.</li>
          <li>Missing matches, missing fields and empty archives are not evidence that no relevant record or publication exists.</li>
          <li>Source metadata is displayed as retrieved; the project does not independently adjudicate efficacy, safety, clinical importance or retraction status.</li>
        </ul>
        {publications.failures.length ? <p className="text-sm text-muted">The latest PubMed run reports {publications.failures.length} failed search batch(es); its status is {publications.status}.</p> : null}
      </section>

      <section className="space-y-3">
        <div><h2 className="text-2xl font-semibold tracking-tight text-ink">Recent observed registry changes</h2><p className="text-sm text-muted">Only available after a baseline and subsequent snapshots. Each observation links to its registry source.</p></div>
        {recentEvents.length ? <ol className="divide-y divide-line border-y border-line">{recentEvents.map((event, index) => <li key={event.observedAt + event.nctId + event.field + index} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><div><p className="font-semibold text-ink">{event.field} · {event.nctId}</p><a href={event.sourceUrl} target="_blank" rel="noreferrer" className="text-brand-strong underline underline-offset-4">Open source record</a></div><time className="text-xs text-muted" dateTime={event.observedAt}>{new Date(event.observedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC</time></li>)}</ol> : <p className="border-y border-line py-6 text-sm text-body">No observed change events are currently archived.</p>}
      </section>

      <p className="border-t border-line pt-5 text-xs text-muted">Report generated from repository snapshot files at build time. Data freshness depends on successful scheduled or manually dispatched source workflows. Review each source record and the linked methodology before drawing conclusions.</p>
    </article>
  );
}
