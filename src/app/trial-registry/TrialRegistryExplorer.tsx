"use client";

import { useEffect, useMemo, useState } from "react";
import type { TrialRecord, TrialRegistrySnapshot } from "@/lib/trials/types";

const platforms = ["All platforms", "SCS", "DRG", "PNS", "Other"] as const;
const designs = ["All designs", "Randomized", "Sham-controlled", "Active-comparator", "Single-arm", "Observational", "Mechanistic", "Feasibility"] as const;

function dateLabel(value: TrialRecord["startDate"]) {
  if (!value) return "Not reported";
  const qualifier = value.type === "ESTIMATED" ? "Estimated" : value.type === "ACTUAL" ? "Actual" : "Date type not stated";
  return `${value.date} (${qualifier.toLowerCase()})`;
}

function prettyStatus(status: string) {
  return status.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function TrialRow({ trial }: { trial: TrialRecord }) {
  return (
    <article className="grid gap-3 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_10rem]">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
          <span>{trial.platform}</span><span aria-hidden="true">·</span><span>{trial.studyType}</span>
          {trial.hasResults && <><span aria-hidden="true">·</span><span>Results posted</span></>}
        </div>
        <h3 className="text-lg font-semibold leading-snug text-ink">
          <a href={trial.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:text-brand-strong">
            {trial.title}
          </a>
        </h3>
        <p className="text-sm text-body">{trial.conditions.slice(0, 3).join(" · ") || "Condition not reported"}</p>
        <p className="text-xs text-muted">{trial.interventions.slice(0, 3).join(" · ") || "Intervention details not listed"}</p>
        <p className="text-xs text-muted">NCT ID: {trial.nctId} · Editorial platform label: {trial.platform}</p>
        <p className="text-xs text-muted">Start: {dateLabel(trial.startDate)} · Primary completion: {dateLabel(trial.primaryCompletionDate)} · Completion: {dateLabel(trial.completionDate)}</p>
      </div>
      <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-1">
        <div><dt className="text-xs uppercase tracking-wide text-muted">Recruitment</dt><dd className="font-medium text-ink">{prettyStatus(trial.status)}</dd></div>
        <div><dt className="text-xs uppercase tracking-wide text-muted">Last updated</dt><dd className="font-medium text-ink">{trial.lastUpdated ?? "Not reported"}</dd></div>
        <div><dt className="text-xs uppercase tracking-wide text-muted">Enrollment</dt><dd className="font-medium text-ink">{trial.enrollment === null ? "Not reported" : `${trial.enrollment.toLocaleString()} (${trial.enrollmentType ?? "type not stated"})`}</dd></div>
      </dl>
    </article>
  );
}

export default function TrialRegistryExplorer() {
  const [snapshot, setSnapshot] = useState<TrialRegistrySnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<(typeof platforms)[number]>("All platforms");
  const [design, setDesign] = useState<(typeof designs)[number]>("All designs");
  const [status, setStatus] = useState("All statuses");

  useEffect(() => {
    let active = true;
    fetch("/api/trial-registry")
      .then(async (response) => {
        if (!response.ok) throw new Error("The registry is temporarily unavailable.");
        return response.json() as Promise<TrialRegistrySnapshot>;
      })
      .then((data) => { if (active) setSnapshot(data); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "The registry could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const statuses = useMemo(() => ["All statuses", ...new Set((snapshot?.trials ?? []).map((trial) => trial.status))].sort(), [snapshot]);
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return (snapshot?.trials ?? []).filter((trial) => {
      const searchable = [trial.nctId, trial.title, ...trial.conditions, ...trial.interventions, trial.sponsor ?? ""].join(" ").toLowerCase();
      return (!normalizedQuery || searchable.includes(normalizedQuery))
        && (platform === "All platforms" || trial.platform === platform)
        && (design === "All designs" || trial.design.includes(design))
        && (status === "All statuses" || trial.status === status);
    });
  }, [snapshot, query, platform, design, status]);

  return (
    <div className="space-y-8">
      <section aria-label="Registry filters" className="grid gap-4 rounded-xl border border-line bg-well p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-2 text-sm font-semibold text-ink">
          Search studies
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, condition, intervention or NCT ID" className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal" />
        </label>
        <label className="space-y-2 text-sm font-semibold text-ink">
          Platform
          <select value={platform} onChange={(event) => setPlatform(event.target.value as (typeof platforms)[number])} className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal">
            {platforms.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-ink">
          Study design
          <select value={design} onChange={(event) => setDesign(event.target.value as (typeof designs)[number])} className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal">
            {designs.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-ink">
          Recruitment status
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="min-h-11 w-full rounded-md border border-line bg-surface px-3 font-normal">
            {statuses.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p aria-live="polite">{loading ? "Loading registry records…" : `${filtered.length} studies shown`}</p>
        {snapshot && <p>Dataset timestamp: {snapshot.dataTimestamp ?? "Unavailable"} · Checked: {new Date(snapshot.checkedAt).toLocaleString()}</p>}
      </div>

      {loading && <p className="py-10 text-center text-body">Retrieving selected ClinicalTrials.gov records…</p>}
      {!loading && error && <div role="alert" className="rounded-lg border border-line p-5 text-body">{error}</div>}
      {!loading && !error && filtered.length === 0 && <p className="rounded-lg border border-line p-6 text-body">No studies match these filters. Try a broader search or reset a filter.</p>}
      {!loading && !error && <div className="divide-y divide-line border-y border-line">{filtered.map((trial) => <TrialRow key={trial.nctId} trial={trial} />)}</div>}

      {snapshot?.warnings.map((warning) => <p key={warning} className="text-sm text-muted">{warning}</p>)}
      <p className="text-xs leading-relaxed text-muted">Registry data are submitted by study sponsors or responsible parties. Platform and design labels are editorial classifications based on retrieved fields and may require manual review. Registration, recruitment status and completion do not establish efficacy or safety. Always consult the official record for the current details.</p>
    </div>
  );
}
