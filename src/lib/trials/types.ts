export type NeuromodulationPlatform = "SCS" | "DRG" | "PNS" | "Other" | "Unclassified";
export type StudyDesign =
  | "Randomized"
  | "Sham-controlled"
  | "Active-comparator"
  | "Single-arm"
  | "Observational"
  | "Mechanistic"
  | "Feasibility"
  | "Not classified";

export type TrialDate = { date: string; type: "ACTUAL" | "ESTIMATED" | null };

export type TrialRecord = {
  nctId: string;
  title: string;
  officialTitle: string | null;
  status: string;
  studyType: string;
  phase: string[];
  conditions: string[];
  interventions: string[];
  primaryOutcomes: string[];
  sponsor: string | null;
  enrollment: number | null;
  enrollmentType: string | null;
  firstPosted: string | null;
  lastUpdated: string | null;
  startDate: TrialDate | null;
  primaryCompletionDate: TrialDate | null;
  completionDate: TrialDate | null;
  hasResults: boolean;
  platform: NeuromodulationPlatform;
  platformRationale: string;
  design: StudyDesign[];
  sourceUrl: string;
};

export type TrialRegistrySnapshot = {
  trials: TrialRecord[];
  dataTimestamp: string | null;
  checkedAt: string;
  source: "ClinicalTrials.gov API v2";
  warnings: string[];
};
