import type { StudyTable } from "./evidence";
import { CANDIDATES } from "./pipeline";
import type { Reference } from "./understanding";

const gabapentin: Reference = {
  source: "Blum et al. (1994)",
  title: "Pharmacokinetics of gabapentin in subjects with various degrees of renal function",
  url: "https://pubmed.ncbi.nlm.nih.gov/8062491/",
};
const nsaids: Reference = {
  source: "Dreischulte et al. (2015)",
  title: "Combined use of nonsteroidal anti-inflammatory drugs with diuretics and/or renin-angiotensin system inhibitors in the community increases the risk of acute kidney injury",
  url: "https://pubmed.ncbi.nlm.nih.gov/25874600/",
};
const overdose: Reference = {
  source: "Larson et al. (2005)",
  title: "Acetaminophen-induced acute liver failure: results of a United States multicenter, prospective study",
  url: "https://pubmed.ncbi.nlm.nih.gov/16317692/",
};
const cirrhosis: Reference = {
  source: "McGill et al. (2022)",
  title: "Short-term safety of repeated acetaminophen use in patients with compensated cirrhosis",
  url: "https://pubmed.ncbi.nlm.nih.gov/34558847/",
};

export const kidneyReferences = [gabapentin, nsaids];
export const liverReferences = [overdose, cirrhosis];

export const kidneyStudies: StudyTable = {
  kind: "studies",
  id: "kidney-studies",
  caption: "Kidney studies of gabapentin clearance and NSAID use",
  rows: [
    {
      topic: "Gabapentin clearance",
      measure: "Researchers tracked gabapentin in blood and urine in 60 people. Those with lower kidney function cleared the medicine more slowly.",
      limit: "Nobody in the study was receiving hemodialysis. The study cannot tell you which dose to take.",
      source: gabapentin.url,
    },
    {
      topic: "NSAIDs and acute kidney injury",
      measure: "Among people taking diuretics or certain blood pressure medicines, NSAID use was associated with more acute kidney injuries.",
      limit: "This observational study found higher risk in people with reduced kidney function. It cannot predict your individual risk.",
      source: nsaids.url,
    },
  ],
};

export const liverStudies: StudyTable = {
  kind: "studies",
  id: "liver-studies",
  caption: "What two studies tell us about acetaminophen and the liver",
  rows: [
    {
      topic: "Overlapping products",
      measure: "Among 131 patients with acute liver failure after an unintentional acetaminophen overdose, 38% had taken two or more acetaminophen products together.",
      limit: "The study started with patients who already had liver failure. It cannot estimate the risk for everyone who takes acetaminophen.",
      source: overdose.url,
    },
    {
      topic: "Compensated cirrhosis",
      measure: "Researchers tracked blood markers of liver injury over five days in 12 people with compensated cirrhosis and 12 people without cirrhosis.",
      limit: "This small pilot study cannot establish safety for long-term use or for people with decompensated cirrhosis.",
      source: cirrhosis.url,
    },
  ],
};

export const vxSurgery: Reference = {
  source: "Vertex",
  title: "Phase 2 results for VX-993 after bunion surgery (August 4, 2025)",
  url: "https://news.vrtx.com/news-releases/news-release-details/vertex-announces-results-phase-2-study-vx-993-treatment-acute",
};

const poster = CANDIDATES.find(c => c.name === "Cebranopadol")?.access?.source;
if (!poster) throw new Error("Missing ALLEVIATE poster reference");

export const alleviatePoster: Reference = {
  source: "Sponsor-funded conference poster",
  title: "ALLEVIATE 1 and 2 surgical pain trials of cebranopadol (PDF)",
  url: poster.url,
};
