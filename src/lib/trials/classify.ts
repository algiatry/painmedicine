import type { NeuromodulationPlatform, StudyDesign } from "./types";

type JsonRecord = Record<string, unknown>;

function record(value: unknown): JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as JsonRecord
    : {};
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function classifyPlatform(study: JsonRecord): {
  platform: NeuromodulationPlatform;
  rationale: string;
} {
  const protocol = record(study.protocolSection);
  const interventions = list(record(protocol.armsInterventionsModule).interventions).map(record);
  const identification = record(protocol.identificationModule);
  // Conditions are deliberately excluded: a diagnosis mentioning a nerve or
  // spinal condition is not evidence that the intervention uses that platform.
  const haystack = [
    text(identification.briefTitle),
    text(identification.officialTitle),
    ...interventions.flatMap((item) => [text(item.name), text(item.description)]),
  ].join(" ").toLowerCase();

  if (/dorsal root ganglion|\\bdrg stimulation\\b/.test(haystack)) {
    return { platform: "DRG", rationale: "Editorial classification based on the study title or intervention text identifying dorsal root ganglion stimulation." };
  }
  if (/peripheral nerve stimulation|\\bpns\\b|peripheral neuromodulation/.test(haystack)) {
    return { platform: "PNS", rationale: "Editorial classification based on the study title or intervention text identifying peripheral nerve stimulation." };
  }
  if (/spinal cord stimulation|\\bscs\\b|dorsal column stimulation/.test(haystack)) {
    return { platform: "SCS", rationale: "Editorial classification based on the study title or intervention text identifying spinal cord stimulation." };
  }
  if (/neuromodulat|nerve stimulation|neurostimulation/.test(haystack)) {
    return { platform: "Other", rationale: "Editorial classification: the intervention describes neuromodulation, but its platform requires more specific review." };
  }
  return { platform: "Unclassified", rationale: "The retrieved title and intervention fields do not identify a sufficiently specific neural stimulation platform." };
}

export function classifyDesign(study: JsonRecord): StudyDesign[] {
  const protocol = record(study.protocolSection);
  const design = record(protocol.designModule);
  const designInfo = record(design.designInfo);
  const maskingInfo = record(designInfo.maskingInfo);
  const armsModule = record(protocol.armsInterventionsModule);
  const arms = list(armsModule.armGroups).map(record);
  const interventions = list(armsModule.interventions).map(record);
  const summary = [
    text(design.studyType),
    text(designInfo.allocation),
    text(designInfo.interventionModel),
    text(maskingInfo.masking),
    ...arms.map((item) => `${text(item.label)} ${text(item.description)}`),
    ...interventions.map((item) => `${text(item.name)} ${text(item.description)}`),
  ].join(" ").toLowerCase();

  const labels: StudyDesign[] = [];
  if (/randomized|randomised/.test(summary)) labels.push("Randomized");
  if (/sham|placebo/.test(summary)) labels.push("Sham-controlled");
  if (/active comparator|active control|usual care|standard of care/.test(summary)) labels.push("Active-comparator");
  if (/single group|single arm|single-arm/.test(summary)) labels.push("Single-arm");
  if (text(design.studyType).toUpperCase() === "OBSERVATIONAL") labels.push("Observational");
  if (/mechanistic|physiolog|neuroimaging|biomarker/.test(summary)) labels.push("Mechanistic");
  if (/feasibility|pilot/.test(summary)) labels.push("Feasibility");
  return labels.length ? [...new Set(labels)] : ["Not classified"];
}
