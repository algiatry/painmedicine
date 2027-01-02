import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

type Event = { observedAt: string; nctId: string; title: string; field: string; before: unknown; after: unknown; sourceUrl: string };
type Ledger = { initializedAt: string | null; lastRunAt: string | null; sourceDataTimestamp: string | null; records: { nctId: string; status?: string | null; hasResults?: boolean }[]; events: Event[] };
const file = path.join(process.cwd(), "public/data/neuromodulation-change-ledger.json");
const ledger = JSON.parse(fs.readFileSync(file, "utf8")) as Ledger;
const labels: Record<string, string> = {
  status: "Recruitment status", startDate: "Study start date", primaryCompletionDate: "Primary completion date",
  completionDate: "Study completion date", hasResults: "Results availability", studyType: "Study type",
  phases: "Study phase", enrollment: "Enrollment", interventions: "Interventions",
  primaryOutcomes: "Primary outcomes", references: "Registry-listed references", record_discovered: "Newly observed registry record",
};
const value = (v: unknown) => v === null || v === undefined ? "Not recorded" : typeof v === "boolean" ? (v ? "Yes" : "No") : typeof v === "string" ? v : JSON.stringify(v);
const counts = ledger.events.reduce<Record<string, number>>((all, event) => { all[event.field] = (all[event.field] ?? 0) + 1; return all; }, {});
const topFields = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,6);

export const metadata = pageMetadata({
  title: "Neuromodulation Evidence Update Briefing",
  description: "A source-linked briefing of registry changes observed in selected neuromodulation studies, with explicit provenance and limitations.",
  path: "/research-briefings/neuromodulation-updates",
});

export default function NeuromodulationUpdateBriefingPage() {
  // There is no /research-briefings index page, so the trail goes through the
  // trial registry, whose snapshot data this page reports on.
  const trail = [
    ...breadcrumbTrail({ segments: ["trial-registry"], currentLabel: "Neuromodulation trial registry" }),
    { name: "Neuromodulation update briefing", path: "/research-briefings/neuromodulation-updates" },
  ];
  const latest = ledger.events.slice(0, 30);
  return (
    <article className="editorial-shell space-y-9">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">Research briefing · Registry observations</p>
        <h1 className="editorial-title">Neuromodulation Evidence Update Briefing</h1>
        <p className="max-w-3xl text-lg text-body">A concise, source-linked digest of changes observed in selected ClinicalTrials.gov records for spinal cord stimulation, dorsal root ganglion stimulation and peripheral nerve stimulation.</p>
        <p className="max-w-3xl text-body">This briefing reports registry observations. It does not independently assess publications, interpret clinical significance or make treatment recommendations.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/trial-registry/change-ledger" className="font-semibold text-brand-strong underline underline-offset-4">Open full change ledger</Link>
          <Link href="/trial-registry" className="font-semibold text-brand-strong underline underline-offset-4">Explore trial registry</Link>
          <Link href="/trial-registry/evidence-graph" className="font-semibold text-brand-strong underline underline-offset-4">Trial-to-publication graph</Link>
        </div>
      </header>
      <section className="grid gap-4 border-y border-line py-5 sm:grid-cols-3" aria-label="Briefing coverage">
        <div><p className="text-xs uppercase tracking-wide text-muted">Captured studies</p><p className="text-3xl font-semibold text-ink">{ledger.records.length}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Observed changes</p><p className="text-3xl font-semibold text-ink">{ledger.events.length}</p></div>
        <div><p className="text-xs uppercase tracking-wide text-muted">Last snapshot</p><p className="text-sm font-semibold text-ink">{ledger.lastRunAt ? new Date(ledger.lastRunAt).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }) + " UTC" : "Awaiting baseline"}</p></div>
      </section>
      {!ledger.initializedAt ? (
        <section className="space-y-3 border border-line bg-well p-5">
          <h2 className="text-xl font-semibold text-ink">Baseline not yet established</h2>
          <p className="text-sm text-body">The archive has no successful snapshot yet. The briefing will begin reporting observed changes after the first successful run establishes a baseline and a later run detects differences. No historical developments are inferred in the meantime.</p>
        </section>
      ) : (
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">What changed in the archive</h2>
            {topFields.length ? <ul className="grid gap-3 sm:grid-cols-2">{topFields.map(([field,count]) => <li key={field} className="border border-line p-4"><p className="text-sm text-muted">{labels[field] ?? field}</p><p className="text-2xl font-semibold text-ink">{count}</p><p className="text-xs text-muted">Observed field differences</p></li>)}</ul> : <p className="border-y border-line py-6 text-body">No field differences have been observed since the baseline. This does not establish that no registry changes occurred.</p>}
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Recent observations</h2>
            {latest.length ? <ol className="divide-y divide-line border-y border-line">{latest.map((event,index) => <li key={event.observedAt+event.nctId+event.field+index} className="space-y-2 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-semibold text-ink">{labels[event.field] ?? event.field}</p><time className="text-xs text-muted" dateTime={event.observedAt}>{new Date(event.observedAt).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" })} UTC</time></div>
              <p className="text-sm text-body">{event.title} · {event.nctId}</p>
              <p className="text-sm text-body"><span className="text-muted">Previous:</span> {value(event.before)} <span className="text-muted">→ New:</span> {value(event.after)}</p>
              <a href={event.sourceUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand-strong underline underline-offset-4">Verify registry record</a>
            </li>)}</ol> : <p className="border-y border-line py-6 text-body">The baseline is established; no subsequent differences have been recorded yet.</p>}
          </section>
        </>
      )}
      <section className="space-y-3 border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-ink">Interpretation and limits</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-body">
          <li>Observation time is when this project detected a difference, not necessarily when a study event occurred.</li>
          <li>Coverage is limited to records returned by the project&apos;s discovery queries and selected fields.</li>
          <li>Registry updates and posted results are not independently adjudicated evidence of efficacy or safety.</li>
          <li>A registry-listed reference does not establish that it is the definitive or primary publication.</li>
          <li>Absence of a detected change is not evidence that no change occurred.</li>
        </ul>
        <p className="text-xs text-muted">Source: ClinicalTrials.gov API v2. Dataset timestamp: {ledger.sourceDataTimestamp ?? "not available"}. Values are shown as captured; consult the linked registry record for the current source entry.</p>
      </section>
    </article>
  );
}
