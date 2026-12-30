import type { Reference } from "./understanding";
import type { FigureSource } from "../components/science/Figure";

// Keep the article bibliography and the shorter, scope-specific caption in sync.
function paper(pmid: string, source: string, title: string, scope: string) {
  const url = "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/";
  return {
    reference: { source, title, url } satisfies Reference,
    link: { label: scope + " · PMID " + pmid, href: url },
  };
}

export const papers = {
  gate: paper("5320816", "Melzack & Wall", "Pain mechanisms: a new theory",
    "Original gate control theory"),
  mechanisms: paper("26835783", "Kosek et al.", "Do we need a third mechanistic descriptor for chronic pain states?",
    "Proposal for a third pain descriptor"),
  touch: paper("10805332", "Burstein et al.", "An association between migraine and cutaneous allodynia",
    "Clinical example of allodynia in migraine"),
  affect: paper("9252330", "Rainville et al.", "Pain affect encoded in human anterior cingulate but not somatosensory cortex",
    "Brain imaging study of pain unpleasantness"),
  fear: paper("18242858", "Leeuw et al.", "Exposure in vivo versus operant graded activity in chronic low back pain patients: results of a randomized controlled trial",
    "Randomized trial of two approaches for chronic low back pain"),
  assessment: paper("15042521", "Tan et al.", "Validation of the Brief Pain Inventory for chronic nonmalignant pain",
    "Assessment example · Brief Pain Inventory validation study"),
  organ: paper("23726390", "Coxib and traditional NSAID Trialists’ Collaboration",
    "Vascular and upper gastrointestinal effects of non-steroidal anti-inflammatory drugs: meta-analyses of individual participant data from randomised trials",
    "Meta-analysis of NSAID trials on vascular and gastrointestinal risks"),
  combinations: paper("23299844", "Lapi et al.",
    "Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study",
    "Case-control study of NSAIDs, blood pressure medicines and kidney injury"),
};

export const sedativeWarning: Reference = {
  source: "FDA",
  title: "New safety measures for opioid analgesics, prescription opioid cough products and benzodiazepines",
  url: "https://www.fda.gov/drugs/food-and-drug-administration-overdose-prevention-framework/new-safety-measures-announced-opioid-analgesics-prescription-opioid-cough-products-and",
};

const terminology = { label: "IASP pain terminology", href: "https://www.iasp-pain.org/resources/terminology/" };
const acetaminophen = {
  label: "FDA guidance on acetaminophen and duplicate ingredients",
  href: "https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen",
};

export const figureSources = {
  signaling: [
    papers.gate.link,
    { label: "Review of gate control theory", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4676495/" },
  ],
  mechanisms: [terminology, papers.mechanisms.link],
  touch: [terminology, papers.touch.link],
  emotion: [
    { label: "Review of cognitive and emotional control of pain", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4465351/" },
    papers.affect.link,
  ],
  fear: [
    { label: "Review of the fear-avoidance model", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4383173/" },
    papers.fear.link,
  ],
  visit: [
    { label: "Stanford Medicine guide to planning a visit", href: "https://med.stanford.edu/pain/patients/planning-your-visit.html" },
    papers.assessment.link,
  ],
  practice: [
    { label: "ABMS guide to board certification and patient verification", href: "https://abms.org/board-certification/" },
    { label: "IASP guidance on pain treatment services", href: "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/" },
  ],
  organ: [
    acetaminophen,
    { label: "NIDDK guidance on kidney safety", href: "https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe" },
    papers.organ.link,
  ],
  combinations: [
    acetaminophen,
    { label: "FDA warning on opioids and benzodiazepines", href: sedativeWarning.url },
    papers.combinations.link,
  ],
} satisfies Record<string, FigureSource[]>;
