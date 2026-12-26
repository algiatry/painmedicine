import { candidate, observatory, topics } from "./observatory";
import { medicalTrial } from "./schema";

export type Study = {
  name: string;
  focus?: string;
  outcomes?: {
    label: string;
    unit: "percent" | "monthly-days";
    treatment: number;
    placebo: number;
  }[];
  hasResults: boolean;
  id: string;
  phase: string;
  status: "Completed" | "Suspended" | "Recruiting" | "Active, not recruiting";
  started: string;
  completed?: string;
  posted: string;
  question: string;
};

function researchTopic(slug: string, group: string, title: string, description: string,
  context: string, studies: Study[]) {
  const topic = topics.find(item => item.name === group);
  if (!topic) throw new Error("Missing Observatory group: " + group);
  return {
    slug, title, description, context, topic, studies,
    path: `/${observatory.slug}/${slug}`,
    status: "sourced" as const,
    lastUpdated: "2026-12-20",
  };
}

export const researchTopics = [
  researchTopic("nerve-pain", "Nerve pain", "Clinical trials for nerve pain",
    "Compare four nerve pain studies by cause, trial phase and outcome. Check the original records for diabetic, chemotherapy-related and small fiber neuropathy.",
    "Two studies looked at pain from diabetic neuropathy, but they measured pain at different times. The chemotherapy study followed a different group of people. The small fiber study focused first on safety. These differences matter when you read a headline about nerve pain relief.",
    [
      { name: "Pilavapadin", id: "NCT06203002", hasResults: false, phase: "2", status: "Completed",
        started: "2023-11-29", completed: "2025-02-24", posted: "2025-10-10",
        question: "How much did the average daily pain score change from the start of the study to week 8?" },
      { name: "VX-993", id: "NCT06619860", hasResults: false, phase: "2", status: "Recruiting",
        started: "2024-10-18", posted: "2026-06-01",
        question: "At week 12, how did a week’s average of daily pain ratings compare with the starting score?" },
      { name: "Halneuron", id: "NCT06848348", hasResults: false, phase: "2", status: "Active, not recruiting",
        started: "2025-02-21", posted: "2026-09-16",
        question: "What did pain ratings and safety checks show over four weeks in people with nerve pain after chemotherapy?" },
      { name: "ST-503", id: "NCT06980948", hasResults: false, phase: "1/2", status: "Suspended",
        started: "2025-12-04", posted: "2026-11-03",
        question: "Over 12 weeks, how often did new or worsening health problems occur and how severe were they?" },
    ]),
  researchTopic("knee-osteoarthritis", "Knee arthritis", "Clinical trials for knee osteoarthritis",
    "Compare two completed knee arthritis trials of resiniferatoxin and LEVI-04. Learn when researchers measured pain and how to check the study records.",
    "Both trials measured knee pain using the pain section of an arthritis questionnaire called WOMAC. One compared scores after 12 weeks and the other after 17 weeks. The studies did not compare the two treatments directly, so these records cannot tell you which works better.",
    [
      { name: "Resiniferatoxin", id: "NCT05449132", hasResults: true, phase: "3", status: "Completed",
        started: "2022-09-26", completed: "2024-08-15", posted: "2026-03-18",
        question: "How much did knee pain scores change from the start of the study to week 12 after an injection of RTX or placebo?" },
      { name: "LEVI-04", id: "NCT05618782", hasResults: true, phase: "2", status: "Completed",
        started: "2022-10-19", completed: "2024-05-20", posted: "2025-11-20",
        question: "How much did the WOMAC pain score change from the start of the study to week 17?" },
    ]),
  researchTopic("migraine", "Migraine", "Rimegepant trials for migraine attacks and prevention",
    "Compare two rimegepant trials in adults. See how many people were pain-free after two hours and how monthly migraine days changed versus placebo.",
    "Can a medicine relieve a migraine attack that has already started? Can it reduce how often migraine happens? Researchers tested rimegepant (Nurtec ODT) against placebo in two separate adult trials. The first measured freedom from pain and freedom from the most bothersome symptom separately at two hours. The second counted migraine days over several weeks.",
    [
      { name: "Rimegepant", focus: "Treating an attack", id: "NCT03461757", hasResults: true, phase: "3", status: "Completed",
        started: "2018-02-27", completed: "2018-10-15", posted: "2023-02-16",
        question: "Two hours after treatment, who was pain-free? Separately, who was free of their most bothersome symptom, such as nausea or sensitivity to light or sound?",
        outcomes: [
          { label: "Pain-free at two hours", unit: "percent", treatment: 21.2, placebo: 10.9 },
          { label: "Most bothersome symptom gone at two hours", unit: "percent", treatment: 35.1, placebo: 26.8 },
        ] },
      { name: "Rimegepant", focus: "Preventing attacks", id: "NCT03732638", hasResults: true, phase: "2/3", status: "Completed",
        started: "2018-11-14", completed: "2021-02-02", posted: "2024-06-07",
        question: "During weeks 9 to 12, how did the average number of migraine days per month change from the start of the study?",
        outcomes: [
          { label: "Average change in monthly migraine days", unit: "monthly-days", treatment: -4.3, placebo: -3.5 },
        ] },
    ]),
  researchTopic("pain-after-surgery", "Acute pain", "Pain after surgery: four clinical trials compared",
    "Compare suzetrigine and cebranopadol studies after abdominal and bunion surgery. Check timing, pain measurements and results on ClinicalTrials.gov.",
    "These studies asked how much pain people felt during the first two days after surgery. The suzetrigine trials measured changes from a starting score. The cebranopadol trials combined pain ratings starting two or four hours after treatment. The trials did not compare these two drugs directly, so their scores cannot tell us which works better.",
    [
      { name: "Suzetrigine", focus: "Abdominal surgery", id: "NCT05558410", hasResults: true, phase: "3", status: "Completed",
        started: "2022-10-10", completed: "2023-09-11", posted: "2025-07-01",
        question: "How much did pain change from the starting score over 48 hours after the first dose following abdominoplasty?" },
      { name: "Cebranopadol", focus: "Abdominal surgery", id: "NCT06545097", hasResults: false, phase: "3", status: "Completed",
        started: "2024-09-03", completed: "2024-12-30", posted: "2026-01-22",
        question: "How much pain did people report from hour 4 through hour 48 after abdominoplasty?" },
      { name: "Suzetrigine", focus: "Bunion surgery", id: "NCT05553366", hasResults: true, phase: "3", status: "Completed",
        started: "2022-10-03", completed: "2023-12-15", posted: "2025-08-01",
        question: "How much did pain change from the starting score over 48 hours after the first dose following bunion removal?" },
      { name: "Cebranopadol", focus: "Bunion surgery", id: "NCT06423703", hasResults: false, phase: "3", status: "Completed",
        started: "2024-07-18", completed: "2025-01-31", posted: "2026-01-26",
        question: "How did pain ratings from hour 2 through hour 48 compare with placebo after bunion removal?" },
    ]),
];

export function studyTitle(study: Study) {
  return study.focus ? study.name + " · " + study.focus : study.name;
}

// Keep registry identifiers out of the URL and match only the curated records.
export function findRegisteredStudy(input: string) {
  const id = input.toUpperCase().replace(/[ -]/g, "");
  if (!/^NCT[0-9]{8}$/.test(id)) return;
  for (const page of researchTopics) {
    const study = page.studies.find(item => item.id === id);
    if (study) return { study, path: page.path + "#" + id, item: candidate(study.name) };
  }
}

export const registryLabel = (study: Study) => `ClinicalTrials.gov · ${study.id}`;

export function studySource(study: Study) {
  return {
    title: `${studyTitle(study)} · ${registryLabel(study)}`,
    url: "https://clinicaltrials.gov/study/" + study.id,
  };
}

/** One MedicalTrial per study card, using only what the card shows. */
export function trialNodes(page: (typeof researchTopics)[number]) {
  return page.studies.map(study => medicalTrial(page.path, {
    ...study,
    title: studyTitle(study),
    subject: study.name,
    condition: page.topic.name,
    url: studySource(study).url,
  }));
}
