import { classifyDesign, classifyPlatform } from "./classify";
import type { TrialRecord, TrialRegistrySnapshot } from "./types";

const API = "https://clinicaltrials.gov/api/v2";
const PAGE_SIZE = 100;
const MAX_PAGES_PER_QUERY = 3;
const SEARCH_TERMS = [
  "spinal cord stimulation",
  "dorsal root ganglion stimulation",
  "peripheral nerve stimulation",
  "neuromodulation pain",
] as const;

type RawStudy = Record<string, any>;
type SearchResponse = { studies?: RawStudy[]; nextPageToken?: string };
type VersionResponse = { dataTimestamp?: string };

const asString = (value: unknown): string | null =>
  typeof value === "string" && value.trim() ? value.trim() : null;

const asDate = (value: unknown): string | null => {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "date" in value) {
    const date = (value as { date?: unknown }).date;
    return typeof date === "string" ? date : null;
  }
  return null;
};

function normalizeStudy(study: RawStudy): TrialRecord | null {
  const protocol = study.protocolSection ?? {};
  const identification = protocol.identificationModule ?? {};
  const status = protocol.statusModule ?? {};
  const design = protocol.designModule ?? {};
  const interventions = protocol.armsInterventionsModule?.interventions ?? [];
  const outcomes = protocol.outcomesModule?.primaryOutcomes ?? [];
  const classification = classifyPlatform(study);
  const nctId = asString(identification.nctId);
  if (!nctId || !/^NCT\d{8}$/.test(nctId)) return null;

  return {
    nctId,
    title: asString(identification.briefTitle) ?? asString(identification.officialTitle) ?? nctId,
    officialTitle: asString(identification.officialTitle),
    status: asString(status.overallStatus) ?? "UNKNOWN",
    studyType: asString(design.studyType) ?? "Not reported",
    phase: Array.isArray(design.phases) ? design.phases.filter((item: unknown): item is string => typeof item === "string") : [],
    conditions: Array.isArray(protocol.conditionsModule?.conditions) ? protocol.conditionsModule.conditions.filter((item: unknown): item is string => typeof item === "string") : [],
    interventions: interventions.map((item: RawStudy) => asString(item.name)).filter((item: string | null): item is string => Boolean(item)),
    primaryOutcomes: outcomes.map((item: RawStudy) => asString(item.measure)).filter((item: string | null): item is string => Boolean(item)),
    sponsor: asString(protocol.sponsorCollaboratorsModule?.leadSponsor?.name),
    enrollment: typeof design.enrollmentInfo?.count === "number" ? design.enrollmentInfo.count : null,
    enrollmentType: asString(design.enrollmentInfo?.type),
    firstPosted: asDate(status.studyFirstPostDateStruct),
    lastUpdated: asDate(status.studyLastUpdatePostDateStruct),
    startDate: asDate(status.startDateStruct),
    primaryCompletionDate: asDate(status.primaryCompletionDateStruct),
    completionDate: asDate(status.completionDateStruct),
    hasResults: study.hasResults === true,
    platform: classification.platform,
    platformRationale: classification.rationale,
    design: classifyDesign(study),
    sourceUrl: `https://clinicaltrials.gov/study/${nctId}`,
  };
}

async function fetchJson<T>(url: URL): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 21600 },
  });
  if (!response.ok) throw new Error(`ClinicalTrials.gov returned HTTP ${response.status}`);
  return response.json() as Promise<T>;
}

async function searchTerm(term: string): Promise<RawStudy[]> {
  const studies: RawStudy[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < MAX_PAGES_PER_QUERY; page += 1) {
    const url = new URL(`${API}/studies`);
    url.searchParams.set("format", "json");
    url.searchParams.set("pageSize", String(PAGE_SIZE));
    url.searchParams.set("sort", "LastUpdatePostDate:desc");
    url.searchParams.set("query.intr", term);
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const result = await fetchJson<SearchResponse>(url);
    studies.push(...(result.studies ?? []));
    pageToken = result.nextPageToken;
    if (!pageToken) break;
  }
  return studies;
}

export async function getTrialRegistrySnapshot(): Promise<TrialRegistrySnapshot> {
  const warnings: string[] = [];
  const checkedAt = new Date().toISOString();
  let dataTimestamp: string | null = null;

  try {
    const version = await fetchJson<VersionResponse>(new URL(`${API}/version`));
    dataTimestamp = asString(version.dataTimestamp);
  } catch {
    warnings.push("The ClinicalTrials.gov dataset timestamp could not be retrieved.");
  }

  const settled = await Promise.allSettled(SEARCH_TERMS.map(searchTerm));
  const rawStudies: RawStudy[] = [];
  settled.forEach((result, index) => {
    if (result.status === "fulfilled") rawStudies.push(...result.value);
    else warnings.push(`A discovery query could not be refreshed: ${SEARCH_TERMS[index]}.`);
  });

  const byId = new Map<string, TrialRecord>();
  for (const raw of rawStudies) {
    const normalized = normalizeStudy(raw);
    if (normalized && normalized.platform !== "Unclassified") byId.set(normalized.nctId, normalized);
  }

  const trials = [...byId.values()].sort((a, b) =>
    (b.lastUpdated ?? "").localeCompare(a.lastUpdated ?? "")
  );

  return {
    trials,
    dataTimestamp,
    checkedAt,
    source: "ClinicalTrials.gov API v2",
    warnings,
  };
}

export async function getTrialById(nctId: string): Promise<TrialRecord | null> {
  if (!/^NCT\d{8}$/.test(nctId)) return null;
  const study = await fetchJson<RawStudy>(new URL(`${API}/studies/${nctId}`));
  return normalizeStudy(study);
}
