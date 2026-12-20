import { researchTopics, type Study } from "../src/lib/researchTopics";

type RegistryRecord = {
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

async function check(study: Study) {
  const response = await fetch("https://clinicaltrials.gov/api/v2/studies/" + study.id,
    { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const { protocolSection: record, hasResults } = await response.json() as RegistryRecord;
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
