import type { NeuromodulationPlatform, StudyDesign, TrialRecord } from "./types";

type RawStudy = Record<string, any>;

const text = (value: unknown): string =>
  typeof value === "string" ? value : "";

export function classifyPlatform(study: RawStudy): {
  platform: NeuromodulationPlatform;
  rationale: string;
} {
  const interventions = study.protocolSection?.armsInterventionsModule?.interventions ?? [];
  const conditions = study.protocolSection?.conditionsModule?.conditions ?? [];
  const identification = study.protocolSection?.identificationModule ?? {};
  const haystack = [
    text(identification.briefTitle),
    text(identification.officialTitle),
    ...interventions.flatMap((item: RawStudy) => [text(item.name), text(item.description)]),
    ...conditions.map(text),
  ].join(" ").toLowerCase();

  if (/dorsal root ganglion|\bdrg stimulation\b/.test(haystack)) {
    return { platform: "DRG", rationale: "Editorial classification: the title or intervention text identifies dorsal root ganglion stimulation." };
  }
  if (/peripheral nerve stimulation|\bpns\b|peripheral neuromodulation/.test(haystack)) {
    return { platform: "PNS", rationale: "Editorial classification: the title or intervention text identifies peripheral nerve stimulation." };
  }
  if (/spinal cord stimulation|\bscs\b|dorsal column stimulation/.test(haystack)) {
    return { platform: "SCS", rationale: "Editorial classification: the title or intervention text identifies spinal cord stimulation." };
  }
  if (/neuromodulat|nerve stimulation|neurostimulation/.test(haystack)) {
    return { platform: "Other", rationale: "Editorial classification: neuromodulation is mentioned, but the platform needs more specific review." };
  }
  return { platform: "Unclassified", rationale: "No sufficiently specific neural-target phrase was found in the retrieved title, condition or intervention fields." };
}

export function classifyDesign(study: RawStudy): StudyDesign[] {
  const protocol = study.protocolSection ?? {};
  const design = protocol.designModule ?? {};
  const arms = protocol.armsInterventionsModule?.armGroups ?? [];
  const interventions = protocol.armsInterventionsModule?.interventions ?? [];
  const summary = [
    text(design.studyType),
    text(design.designInfo?.allocation),
    text(design.designInfo?.interventionModel),
    text(design.designInfo?.maskingInfo?.masking),
    ...arms.map((item: RawStudy) => text(item.label) + " " + text(item.description)),
    ...interventions.map((item: RawStudy) => text(item.name) + " " + text(item.description)),
  ].join(" ").toLowerCase();

  const labels: StudyDesign[] = [];
  if (/randomized/.test(summary)) labels.push("Randomized");
  if (/sham|placebo/.test(summary)) labels.push("Sham-controlled");
  if (/active comparator|active control|usual care|standard of care/.test(summary)) labels.push("Active-comparator");
  if (/single group|single arm|single-arm/.test(summary)) labels.push("Single-arm");
  if (/observational/.test(summary) || text(design.studyType).toUpperCase() === "OBSERVATIONAL") labels.push("Observational");
  if (/mechanistic|physiolog|neuroimaging|biomarker/.test(summary)) labels.push("Mechanistic");
  if (/feasibility|pilot/.test(summary)) labels.push("Feasibility");
  return labels.length ? [...new Set(labels)] : ["Not classified"];
}
