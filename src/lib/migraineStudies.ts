import type { StudyTable } from "./evidence";
import { researchTopics, studySource } from "./researchTopics";

const limits = {
  NCT03461757: "Two-hour relief does not measure prevention.",
  NCT03732638: "Monthly migraine days do not tell you how quickly an attack will ease.",
};
const topic = researchTopics.find(topic => topic.slug === "migraine");
const studies = Object.entries(limits).map(([id, limit]) => {
  const study = topic?.studies.find(item => item.id === id);
  if (!study?.focus || study.name !== "Rimegepant") throw new Error("Missing rimegepant study " + id);
  return { study, focus: study.focus, limit };
});

export const migraineReferences = studies.map(({ study }) => ({
  source: "ClinicalTrials.gov",
  ...studySource(study),
}));

export const migraineStudies: StudyTable = {
  kind: "studies",
  id: "rimegepant-studies",
  caption: "Two different questions about rimegepant in adults",
  rows: studies.map(({ study, focus, limit }) => ({
    topic: focus,
    measure: study.question,
    limit,
    source: studySource(study).url,
  })),
};
