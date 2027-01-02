"use client";

import { useEffect, useMemo, useState } from "react";
import type { TrialRecord, TrialRegistrySnapshot } from "@/lib/trials/types";

type Relationship = {
  trial: TrialRecord;
  pmid: string | null;
  citation: string | null;
  pubmedUrl: string | null;
  label: string;
  retractions: TrialRecord["publications"][number]["retractions"];
  key: string;
};

export default function PublicationEvidenceGraph() {
  const [snapshot, setSnapshot] = useState<TrialRegistrySnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");

  useEffect(() => {
    let active = true;
    fetch("/api/trial-registry")
      .then(async (response) => {
        if (!response.ok) throw new Error("The registry is temporarily unavailable.");
        return response.json() as Promise<TrialRegistrySnapshot>;
      })
      .then((data) => { if (active) setSnapshot(data); })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "The evidence graph could not be loaded.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const relationships = useMemo<Relationship[]>(() =>
    (snapshot?.trials ?? []).flatMap((trial) =>
      trial.publications.map((publication, index) => ({
        trial,
        pmid: publication.pmid,
        citation: publication.citation,
        pubmedUrl: publication.pubmedUrl,
        label: publication.relationshipLabel,
        retractions: publication.retractions,
        key: trial.nctId + "-" + (publication.pmid ?? "citation") + "-" + index,
      })),
    ), [snapshot]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return relationships.filter((item) => {
      const isResults = item.label === "Registry-designated results reference";
      const matchesKind = kind === "all" || (kind === "results" ? isResults : !isResults);
      const searchable = [item.trial.nctId, item.trial.title, item.pmid ?? "", item.citation ?? ""].join(" ").toLowerCase();
      return matchesKind && (!normalized || searchable.includes(normalized));
    });
  }, [relationships, query, kind]);

  const linkedTrials = new Set(relationships.map((item) => item.trial.nctId)).size;
  const resultsReferences = relationships.filter((item) => item.label === "Registry-designated results reference").length;
  const retractedReferences = relationships.filter((item) => item.retractions.length > 0).length;

  return (
    <div className="space-y-7">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Evidence graph summary">
        <div className="rounded-lg border border-line bg-well p-4"><p className="text-xs uppercase tracking-wide text-muted">Trials with references</p><p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{loading ? "—" : linkedTrials}</p></div>
        <div className="rounded-lg border border-line bg-well p-4"><p className="text-xs uppercase tracking-wide text-muted">Registry-listed citations</p><p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{loading ? "—" : relationships.length}</p></div>
        <div className="rounded-lg border border-line bg-well p-4"><p className="text-xs uppercase tracking-wide text-muted">Designated results references</p><p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{loading ? "—" : resultsReferences}</p></div>
        <div className="rounded-lg border border-line bg-well p-4"><p className="text-xs uppercase tracking-wide text-muted">References with retraction notices</p><p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{loading ? "—" : retractedReferences}</p></div>
      </section>

      <section className="grid gap-4 rounded-xl border border-line bg-well p-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <label className="space-y-2 text-sm font-semibold text-ink">
          Search trials and citations
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="NCT ID, title, PMID or citation" className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal" />
        </label>
        <label className="space-y-2 text-sm font-semibold text-ink">
          Relationship
          <select value={kind} onChange={(event) => setKind(event.target.value)} className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal">
            <option value="all">All registry references</option>
            <option value="results">Designated results references</option>
            <option value="related">Other related citations</option>
          </select>
        </label>
      </section>

      <div className="flex flex-wrap justify-between gap-3 text-sm text-muted">
        <p aria-live="polite">{loading ? "Loading trial-to-publication relationships…" : filtered.length + " relationships shown"}</p>
        {snapshot && <p>ClinicalTrials.gov dataset: {snapshot.dataTimestamp ?? "timestamp unavailable"}</p>}
      </div>

      {loading && <p className="py-10 text-center text-body">Retrieving registry-listed citations…</p>}
      {!loading && error && <p role="alert" className="rounded-lg border border-line p-5 text-body">{error}</p>}
      {!loading && !error && filtered.length === 0 && <p className="rounded-lg border border-line p-6 text-body">No registry-listed references match this search. This does not establish that no publication exists.</p>}

      {!loading && !error && <div className="space-y-3">
        {filtered.map((item) => (
          <article key={item.key} className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1.2fr)] sm:items-center">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{item.trial.platform} · Trial record</p>
              <p className="mt-1 font-semibold leading-snug text-ink">{item.trial.title}</p>
              <a className="mt-1 inline-block text-xs text-brand-strong underline underline-offset-4" href={item.trial.sourceUrl} target="_blank" rel="noreferrer">{item.trial.nctId} · ClinicalTrials.gov</a>
            </div>
            <div className="hidden items-center justify-center sm:flex" aria-hidden="true"><span className="h-px w-full bg-line" /><span className="-ml-1 text-muted">›</span></div>
            <div className="min-w-0 border-l-2 border-line pl-4 sm:border-l-0 sm:pl-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{item.label}</p>
              {item.pubmedUrl
                ? <a className="mt-1 inline-block font-medium text-brand-strong underline decoration-line underline-offset-4" href={item.pubmedUrl} target="_blank" rel="noreferrer">{item.citation ?? "PubMed record " + item.pmid}</a>
                : <p className="mt-1 font-medium text-ink">{item.citation ?? "Citation details not supplied"}</p>}
              {item.pmid && <p className="mt-1 text-xs text-muted">PMID: {item.pmid}</p>}
              {item.retractions.length > 0 && <div className="mt-3 rounded-md border border-amber-500/40 bg-amber-500/5 p-3"><p className="text-xs font-semibold text-amber-800">Retraction notice listed in ClinicalTrials.gov</p>{item.retractions.map((retraction, index) => <p key={retraction.pmid ?? index} className="mt-1 text-xs text-body">{retraction.source ?? "Retraction source not specified"}{retraction.pubmedUrl && <> · <a className="underline underline-offset-2" href={retraction.pubmedUrl} target="_blank" rel="noreferrer">Retraction PMID {retraction.pmid}</a></>}</p>)}</div>}
              <p className="mt-2 text-xs leading-relaxed text-muted">Listed in the ClinicalTrials.gov record. The relationship is registry-submitted and has not been independently adjudicated here.</p>
            </div>
          </article>
        ))}
      </div>}

      {snapshot?.warnings.map((warning) => <p key={warning} className="text-xs text-muted">{warning}</p>)}
      <p className="text-xs leading-relaxed text-muted">A registry-designated results reference reflects the reference flag supplied in the ClinicalTrials.gov record. It is not an independent assessment that the publication is the primary report, that the results are positive, or that the intervention is effective.</p>
    </div>
  );
}
