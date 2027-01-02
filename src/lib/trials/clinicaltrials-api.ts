import { classifyDesign, classifyPlatform } from "./classify";
import type { TrialDate, TrialRecord, TrialRegistrySnapshot } from "./types";

const API = "https://clinicaltrials.gov/api/v2";
const PAGE_SIZE = 100;
const MAX_PAGES_PER_QUERY = 3;
const SEARCH_TERMS = [
  "spinal cord stimulation",
  "dorsal root ganglion stimulation",
  "peripheral nerve stimulation",
  "neuromodulation pain",
] as const;

type JsonRecord = Record<string, unknown>;
type SearchBatch = { studies: JsonRecord[]; truncated: boolean };

const record = (value: unknown): JsonRecord =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as JsonRecord
    : {};

const list = (value: unknown): unknown[] => Array.isArray(value) ? value : [];

const asString = (value: unknown): string | null =>
  typeof value === "string" && value.trim() ? value.trim() : null;

function toReferenceType(value: string | null): "BACKGROUND" | "RESULT" | "DERIVED" | null {
  if (value === "BACKGROUND" || value === "RESULT" || value === "DERIVED") {
    return value;
  }
  return null;
}

const asDate = (value: unknown): TrialDate | null => {
  const dateStruct = record(value);
  const date = asString(dateStruct.date);
  if (!date) return null;
  const type = dateStruct.type === "ACTUAL" || dateStruct.type === "ESTIMATED"
    ? dateStruct.type
    : null;
  return { date, type };
};

function normalizeStudy(study: JsonRecord): TrialRecord | null {
  const protocol = record(study.protocolSection);
  const identification = record(protocol.identificationModule);
  const status = record(protocol.statusModule);
  const design = record(protocol.designModule);
  const armsModule = record(protocol.armsInterventionsModule);
  const outcomesModule = record(protocol.outcomesModule);
  const conditionsModule = record(protocol.conditionsModule);
  const sponsorModule = record(protocol.sponsorCollaboratorsModule);
  const referencesModule = record(protocol.referencesModule);
  const enrollmentInfo = record(design.enrollmentInfo);
  const leadSponsor = record(sponsorModule.leadSponsor);
  const interventions = list(armsModule.interventions).map(record);
  const outcomes = list(outcomesModule.primaryOutcomes).map(record);
  const publications = list(referencesModule.references).map(record).map((reference) => {
    const rawPmid = reference.pmid;
    const pmid = typeof rawPmid === "number" && Number.isInteger(rawPmid) && rawPmid > 0
      ? String(rawPmid)
      : asString(rawPmid);
    const rawType = asString(reference.type)?.toUpperCase() ?? null;
    const referenceType = toReferenceType(rawType);
    const relationshipLabel = referenceType === "RESULT"
      ? "Registry-designated results reference" as const
      : referenceType === "BACKGROUND"
        ? "Registry-listed background citation" as const
        : referenceType === "DERIVED"
          ? "Registry-listed derived citation" as const
          : "Registry-listed related citation" as const;
    const retractions = list(reference.retractions).map(record).map((retraction) => {
      const rawRetractionPmid = retraction.pmid;
      const retractionPmid = typeof rawRetractionPmid === "number" && Number.isInteger(rawRetractionPmid) && rawRetractionPmid > 0
        ? String(rawRetractionPmid)
        : asString(rawRetractionPmid);
      return {
        pmid: retractionPmid,
        source: asString(retraction.source),
        pubmedUrl: retractionPmid ? "https://pubmed.ncbi.nlm.nih.gov/" + encodeURIComponent(retractionPmid) + "/" : null,
      };
    });
    return {
      pmid,
      citation: asString(reference.citation),
      referenceType,
      pubmedUrl: pmid ? "https://pubmed.ncbi.nlm.nih.gov/" + encodeURIComponent(pmid) + "/" : null,
      relationshipLabel,
      retractions,
    };
  }).filter((reference) => reference.pmid || reference.citation);
  const classification = classifyPlatform(study);
  const nctId = asString(identification.nctId);
  if (!nctId || !/^NCT\d{8}$/.test(nctId)) return null;

  return {
    nctId,
    title: asString(identification.briefTitle) ?? asString(identification.officialTitle) ?? nctId,
    officialTitle: asString(identification.officialTitle),
    status: asString(status.overallStatus) ?? "UNKNOWN",
    studyType: asString(design.studyType) ?? "Not reported",
    phase: list(design.phases).filter((item): item is string => typeof item === "string"),
    conditions: list(conditionsModule.conditions).filter((item): item is string => typeof item === "string"),
    interventions: interventions.map((item) => asString(item.name)).filter((item): item is string => Boolean(item)),
    primaryOutcomes: outcomes.map((item) => asString(item.measure)).filter((item): item is string => Boolean(item)),
    publications,
    sponsor: asString(leadSponsor.name),
    enrollment: typeof enrollmentInfo.count === "number" ? enrollmentInfo.count : null,
    enrollmentType: asString(enrollmentInfo.type),
    firstPosted: asDate(status.studyFirstPostDateStruct)?.date ?? null,
    lastUpdated: asDate(status.studyLastUpdatePostDateStruct)?.date ?? null,
    startDate: asDate(status.startDateStruct),
    primaryCompletionDate: asDate(status.primaryCompletionDateStruct),
    completionDate: asDate(status.completionDateStruct),
    hasResults: study.hasResults === true,
    platform: classification.platform,
    platformRationale: classification.rationale,
    design: classifyDesign(study),
    sourceUrl: "https://clinicaltrials.gov/study/" + nctId,
  };
}

async function fetchJson<T>(url: URL): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 21600 },
  });
  if (!response.ok) throw new Error("ClinicalTrials.gov returned HTTP " + response.status);
  return response.json() as Promise<T>;
}

async function searchTerm(term: string): Promise<SearchBatch> {
  const studies: JsonRecord[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < MAX_PAGES_PER_QUERY; page += 1) {
    const url = new URL(API + "/studies");
    url.searchParams.set("format", "json");
    url.searchParams.set("pageSize", String(PAGE_SIZE));
    url.searchParams.set("sort", "LastUpdatePostDate:desc");
    url.searchParams.set("query.intr", term);
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const result = record(await fetchJson<unknown>(url));
    studies.push(...list(result.studies).map(record));
    pageToken = asString(result.nextPageToken) ?? undefined;
    if (!pageToken) break;
  }
  return { studies, truncated: Boolean(pageToken) };
}

export async function getTrialRegistrySnapshot(): Promise<TrialRegistrySnapshot> {
  const warnings: string[] = [];
  const checkedAt = new Date().toISOString();
  let dataTimestamp: string | null = null;

  try {
    const version = record(await fetchJson<unknown>(new URL(API + "/version")));
    dataTimestamp = asString(version.dataTimestamp);
  } catch {
    warnings.push("The ClinicalTrials.gov dataset timestamp could not be retrieved.");
  }

  const settled = await Promise.allSettled(SEARCH_TERMS.map(searchTerm));
  const successful = settled.filter((result) => result.status === "fulfilled");
  if (successful.length === 0) {
    throw new Error("All ClinicalTrials.gov discovery queries failed.");
  }

  const rawStudies: JsonRecord[] = [];
  settled.forEach((result, index) => {
    if (result.status === "fulfilled") {
      rawStudies.push(...result.value.studies);
      if (result.value.truncated) {
        warnings.push("The discovery query for " + SEARCH_TERMS[index] + " reached the per-query page limit; additional matching records may exist.");
      }
    } else {
      warnings.push("A discovery query could not be refreshed: " + SEARCH_TERMS[index] + ".");
    }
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
  const study = record(await fetchJson<unknown>(new URL(API + "/studies/" + nctId)));
  return normalizeStudy(study);
}
