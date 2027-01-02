import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

type Event = { observedAt: string; nctId: string; title: string; field: string; before: unknown; after: unknown; sourceUrl: string };
type Ledger = { initializedAt: string | null; lastRunAt: string | null; sourceDataTimestamp: string | null; records: { nctId: string }[]; events: Event[]; notes: string[] };
const file = path.join(process.cwd(), "public/data/neuromodulation-change-ledger.json");
const ledger = JSON.parse(fs.readFileSync(file, "utf8")) as Ledger;
const display = (value: unknown) => value === null || value === undefined ? "Not recorded" : typeof value === "string" ? value : JSON.stringify(value);

export const metadata = pageMetadata({
  title: "Neuromodulation Research Change Ledger",
  description: "A transparent archive of changes observed between snapshots of selected ClinicalTrials.gov neuromodulation records.",
  path: "/trial-registry/change-ledger",
});

export default function ChangeLedgerPage() {
  const trail = breadcrumbTrail({ segments: ["trial-registry", "change-ledger"], currentLabel: "Research change ledger" });
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research index · Registry monitoring</p>
        <h1 className="editorial-title">The Neuromodulation Research Change Ledger</h1>
        <p className="max-w-3xl text-lg text-body">A record of differences observed between successive snapshots of selected ClinicalTrials.gov neuromodulation studies.</p>
        <p className="max-w-3xl text-body">An observed change is not necessarily the date of the underlying study event, and registry data is not independent verification or evidence of efficacy.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/trial-registry" className="font-semibold text-brand-strong underline underline-offset-4">Trial registry</Link>
          <Link href="/research-briefings/neuromodulation-updates" className="font-semibold text-brand-strong underline underline-offset-4">Evidence update briefing</Link>
          <Link href="/trial-registry/evidence-graph" className="font-semibold text-brand-strong underline underline-offset-4">Trial-to-publication graph</Link>
          <a href="/resources/neuromodulation-change-ledger-methodology.md" download className="font-semibold text-brand-strong underline underline-offset-4">Download methodology</a>
        </div>
      </header>
      <section className="grid gap-4 border-y border-line py-5 sm:grid-cols-3" aria-label="Ledger summary">
        <div><p className="text-xs uppercase tracking-wide text-muted">Captured records</p><p className="text-3xl font-semibold text-ink">{ledger.records.length}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Observed changes</p><p className="text-3xl font-semibold text-ink">{ledger.events.length}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Last snapshot</p><p className="text-sm font-semibold text-ink">{ledger.lastRunAt ? new Date(ledger.lastRunAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC" : "Baseline pending"}</p></div>
      </section>
      {!ledger.initializedAt ? <p className="rounded-lg border border-line bg-well p-5 text-body">The historical baseline has not yet been established. The first successful scheduled or manual snapshot will initialize the archive; no retrospective history will be inferred.</p> : null}
      <section className="space-y-4">
        <div><h2 className="text-2xl font-semibold tracking-tight text-ink">Observed field changes</h2><p className="text-sm text-muted">Newest observations first. Each item links to its source registry record.</p></div>
        {ledger.events.length ? <ol className="divide-y divide-line border-y border-line">
          {ledger.events.slice(0, 100).map((event, index) => (
            <li key={event.observedAt + event.nctId + event.field + index} className="space-y-2 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-semibold text-ink">{event.field.replace(/[A-Z]/g, x => " " + x).replaceAll("_", " ")}</p><time className="text-xs text-muted" dateTime={event.observedAt}>{new Date(event.observedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC</time></div>
              <p className="text-sm text-body">{event.title} · {event.nctId}</p>
              <div className="grid gap-2 text-sm sm:grid-cols-2"><div className="rounded-md bg-well p-3"><p className="mb-1 text-xs uppercase text-muted">Previous snapshot</p><p className="break-words text-body">{display(event.before)}</p></div><div className="rounded-md bg-well p-3"><p className="mb-1 text-xs uppercase text-muted">New snapshot</p><p className="break-words text-body">{display(event.after)}</p></div></div>
              <a href={event.sourceUrl} target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-brand-strong underline underline-offset-4">Open ClinicalTrials.gov record</a>
            </li>
          ))}
        </ol> : <p className="border-y border-line py-8 text-body">No changes have been observed since the baseline. This is not evidence that no registry changes have occurred.</p>}
      </section>
      <section className="space-y-2 border-t border-line pt-6"><h2 className="text-xl font-semibold text-ink">How to read this ledger</h2><ul className="list-disc space-y-2 pl-6 text-sm text-body">{ledger.notes.map(note => <li key={note}>{note}</li>)}</ul><p className="text-xs text-muted">ClinicalTrials.gov dataset timestamp: {ledger.sourceDataTimestamp ?? "Not available"}. The ledger retains a maximum of 5,000 observed events.</p></section>
    </article>
  );
}
