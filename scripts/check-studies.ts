import { researchTopics, type Study } from "../src/lib/researchTopics";

type OutcomeMeasure = {
  type: string;
  unitOfMeasure: string;
  groups: { id: string; title: string }[];
  classes: { categories: { measurements: { groupId: string; value: string }[] }[] }[];
};

type RegistryRecord = {
  resultsSection?: { outcomeMeasuresModule: { outcomeMeasures: OutcomeMeasure[] } };
  hasResults: boolean;
  protocolSection: {
    identificationModule: { nctId: string };
    designModule: { phases: string[] };
    statusModule: {
      overallStatus: string;
      startDateStruct: { date: string; type: string };
      completionDateStruct?: { date: string; type: string };
      lastUpdatePostDateStruct: { date: string };
    };
  };
};

// Published comparisons follow registry primary outcome order. Match the arms
// by name and ID because the measurement order can differ between outcomes.
function checkOutcomes(study: Study, measures: OutcomeMeasure[]) {
  if (!study.outcomes) return;
  const primary = measures.filter(m => m.type === "PRIMARY");
  if (primary.length !== study.outcomes.length) throw new Error("Review primary outcome count");
  for (const [index, outcome] of study.outcomes.entries()) {
    const measure = primary[index];
    const unit = outcome.unit === "percent" ? "percentage of participants" : "Total Migraine Days per Month";
    const values = measure.classes.flatMap(c => c.categories.flatMap(category => category.measurements));
    const matches = (name: string, expected: number) => {
      const groups = measure.groups.filter(g => g.title.startsWith(name));
      const rows = values.filter(v => v.groupId === groups[0]?.id);
      return groups.length === 1 && rows.length === 1 && rows[0].value.trim() !== "" && Number(rows[0].value) === expected;
    };
    if (measure.unitOfMeasure !== unit || !matches(study.name, outcome.treatment) || !matches("Placebo", outcome.placebo)) {
      throw new Error("Review reported results for " + outcome.label);
    }
  }
}

async function check(study: Study) {
  const response = await fetch("https://clinicaltrials.gov/api/v2/studies/" + study.id,
    { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const { protocolSection: record, hasResults, resultsSection } = await response.json() as RegistryRecord;
  const status = record.statusModule;
  const completion = status.completionDateStruct;
  const fields = {
    hasResults,
    id: record.identificationModule.nctId,
    phase: record.designModule.phases.map(value => value.replace("PHASE", "")).join("/"),
    status: status.overallStatus.toLowerCase().replaceAll("_", " "),
    started: status.startDateStruct.type === "ACTUAL" ? status.startDateStruct.date : undefined,
    completed: completion?.type === "ACTUAL" ? completion.date : undefined,
    posted: status.lastUpdatePostDateStruct.date,
  };
  const expected = { ...study, status: study.status.toLowerCase().replace(",", "") };
  const changed = (Object.keys(fields) as Array<keyof typeof fields>).filter(key => fields[key] !== expected[key]);
  if (changed.length) throw new Error("Review registry changes in " + changed.join(", "));
  checkOutcomes(study, resultsSection?.outcomeMeasuresModule.outcomeMeasures ?? []);
  console.log(study.id, "matches");
}

async function main() {
  for (const study of researchTopics.flatMap(page => page.studies)) {
    try {
      await check(study);
    } catch (error) {
      console.error(study.id, error);
      process.exitCode = 1;
    }
  }
}

void main();
