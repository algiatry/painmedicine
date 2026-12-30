import type { Article, Reference } from "./understanding";
import { CANDIDATES } from "./pipeline";

function registry(id: string, title: string): Reference {
  return { source: "ClinicalTrials.gov", title: id + " · " + title, url: "https://clinicaltrials.gov/study/" + id };
}

function announcement(name: string): Reference {
  const candidate = CANDIDATES.find(c => c.name === name)!;
  return { source: candidate.sponsor, title: candidate.source.label, url: candidate.source.url };
}

const pipeline = {
  title: "Pain treatment pipeline", href: "/future-of-pain-medicine/pipeline",
  blurb: "Compare development stages and approved uses across drugs and devices.",
};

export const drugProfiles: Article[] = [
  {
    hub: "future-of-pain-medicine",
    slug: "vx-993",
    title: "VX-993 and diabetic nerve pain",
    seoTitle: "VX-993 Clinical Trials and Diabetic Nerve Pain Research",
    description: "Compare the VX-993 surgery and diabetic neuropathy trials. See what Vertex reported, how researchers measure pain and what remains unknown.",
    lastUpdated: "2026-12-20",
    status: "sourced",
    answer: "VX-993 is an experimental medicine that targets a channel on nerves that carry pain signals. Vertex stopped pursuing it on its own for acute pain. A separate Phase 2 trial is studying painful diabetic neuropathy. As of December 20, 2026, the trial registry has no results posted for that study.",
    answerFirst: [{
      id: "trials",
      question: "Can the surgery study tell us whether VX-993 helps diabetic nerve pain?",
      answer: "The surgery study measured pain over 48 hours after a bunion operation. The diabetic neuropathy study measures changes in pain over 12 weeks in a different group of people. The first study cannot establish whether VX-993 relieves diabetic nerve pain or is safe for longer use.",
      requiredQualifiers: ["cannot establish", "12 weeks"],
    }],
    studyTable: {
      kind: "studies",
      id: "vx-studies",
      caption: "What the two VX-993 studies measured",
      rows: [
        { topic: "Bunion surgery", measure: "Changes in pain scores over 48 hours in 367 participants.", limit: "Vertex stopped development as a stand-alone acute pain treatment.", source: "https://clinicaltrials.gov/study/NCT06619847" },
        { topic: "Painful diabetic neuropathy", measure: "A week of daily ratings at week 12 compared with the starting average.", limit: "Planned enrollment of 300 was an estimate.", source: "https://clinicaltrials.gov/study/NCT06619860" },
      ],
    },
    faqs: [
      { question: "Is VX-993 FDA approved?", answer: "As of December 20, 2026, VX-993 remains investigational in the US. The FDA approval of suzetrigine applies to a different medicine." },
      { question: "When might the nerve pain results be available?", answer: "In its November 2, 2026 update, Vertex said it expected to share results in mid-2027. Timing can change. The study record is NCT06619860." },
      { question: "Can the surgery trial tell me whether VX-993 will help nerve pain?", answer: "The surgery study measured pain over 48 hours. The diabetic neuropathy study measures change over 12 weeks in a different group of people. Each question needs its own evidence." },
    ],
    references: [
      registry("NCT06619860", "Pain associated with diabetic peripheral neuropathy"),
      registry("NCT06619847", "Acute pain after bunion surgery"),
      announcement("VX-993"),
      { source: "FDA", title: "Drug Trials Snapshots for Journavx", url: "https://www.fda.gov/drugs/drug-trials-snapshots/drug-trials-snapshots-journavx" },
    ],
    related: [
      pipeline,
      { title: "Diabetic neuropathy", href: "/conditions/diabetic-neuropathy", blurb: "Learn how nerve damage affects the feet and what care is available." },
      { title: "Suzetrigine", href: "/treatments/suzetrigine", blurb: "Check the approved use and evidence for another NaV1.8 blocker." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "cebranopadol",
    title: "Cebranopadol for acute pain",
    seoTitle: "Cebranopadol FDA Status and Phase 3 Trial Results",
    description: "Check the US application status for cebranopadol, compare two surgical pain trials and learn why opioid safety questions still matter.",
    lastUpdated: "2026-12-20",
    status: "sourced",
    answer: "Cebranopadol is an investigational pain medicine that acts on two receptors, including the mu-opioid receptor. On November 9, 2026, Adneuris announced a US application for moderate to severe acute pain in adults. As of December 20, 2026, we found no FDA approval for this medicine.",
    answerFirst: [{
      id: "trials",
      question: "What did the surgical trials find?",
      answer: "In a sponsor-funded conference poster, investigators reported that cebranopadol reduced pain more than placebo on the main measure in both trials. The studies combined pain ratings over the first two days after surgery. They cannot establish long-term safety or tell us how quickly people returned to normal activities.",
      requiredQualifiers: ["sponsor-funded", "cannot establish"],
    }],
    studyTable: {
      kind: "studies",
      id: "surgical-studies",
      caption: "Cebranopadol study records and sponsor poster counts",
      rows: [
        { topic: "Abdominal surgery", measure: "Pain ratings from hour 4 through hour 48.", limit: "The registry lists 279 participants. The poster reports 303 randomized.", source: "https://clinicaltrials.gov/study/NCT06545097" },
        { topic: "Bunion surgery", measure: "Pain ratings from hour 2 through hour 48.", limit: "The registry lists 240 participants. The poster reports 242 enrolled.", source: "https://clinicaltrials.gov/study/NCT06423703" },
      ],
    },
    faqs: [
      { question: "Is cebranopadol FDA approved?", answer: "No US approval was identified in our December 20, 2026 check. The sponsor reported submitting an application. The FDA still has to evaluate the evidence before it can authorize marketing." },
      { question: "Is cebranopadol opioid-free?", answer: "No. It activates the mu-opioid receptor as well as the nociceptin receptor. The second target alone cannot establish how often serious opioid-related harms occur." },
      { question: "Did these studies test long-term back pain?", answer: "The two trials described here studied short-term pain after surgery. They cannot establish the benefits or risks of months of treatment for back pain." },
    ],
    references: [
      announcement("Cebranopadol"),
      registry("NCT06545097", "Pain after abdominoplasty"),
      registry("NCT06423703", "Pain after bunion surgery"),
      { source: "Sponsor-funded conference poster", title: "Phase 3 surgical pain trials (PDF)", url: CANDIDATES.find(c => c.name === "Cebranopadol")!.access!.source.url },
    ],
    related: [
      pipeline,
      { title: "Opioids for acute pain", href: "/treatments/opioids-for-acute-pain", blurb: "Questions about short-term pain control after an operation." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "How pain ratings relate to daily activity." },
    ],
  },
];
