import { observatory, topics } from "./observatory";

export type Study = {
  name: string;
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
    lastUpdated: "2026-12-16",
  };
}

export const researchTopics = [
  researchTopic("nerve-pain", "Nerve pain", "Clinical trials for nerve pain",
    "Compare four nerve pain studies by cause, trial phase and outcome. Check the original records for diabetic, chemotherapy-related and small fiber neuropathy.",
    "Two studies looked at pain from diabetic neuropathy, but they measured pain at different times. The chemotherapy study followed a different group of people. The small fiber study focused first on safety. These differences matter when you read a headline about nerve pain relief.",
    [
      { name: "Pilavapadin", id: "NCT06203002", phase: "2", status: "Completed",
        started: "2023-11-29", completed: "2025-02-24", posted: "2025-10-10",
        question: "How much did the average daily pain score change from the start of the study to week 8?" },
      { name: "VX-993", id: "NCT06619860", phase: "2", status: "Recruiting",
        started: "2024-10-18", posted: "2026-06-01",
        question: "At week 12, how did a week’s average of daily pain ratings compare with the starting score?" },
      { name: "Halneuron", id: "NCT06848348", phase: "2", status: "Active, not recruiting",
        started: "2025-02-21", posted: "2026-09-16",
        question: "What did pain ratings and safety checks show over four weeks in people with nerve pain after chemotherapy?" },
      { name: "ST-503", id: "NCT06980948", phase: "1/2", status: "Suspended",
        started: "2025-12-04", posted: "2026-11-03",
        question: "Over 12 weeks, how often did new or worsening health problems occur and how severe were they?" },
    ]),
  researchTopic("knee-osteoarthritis", "Knee arthritis", "Clinical trials for knee osteoarthritis",
    "Compare two completed knee arthritis trials of resiniferatoxin and LEVI-04. Learn when researchers measured pain and how to check the study records.",
    "Both trials measured knee pain using the pain section of an arthritis questionnaire called WOMAC. One compared scores after 12 weeks and the other after 17 weeks. The studies did not compare the two treatments directly, so these records cannot tell you which works better.",
    [
      { name: "Resiniferatoxin", id: "NCT05449132", phase: "3", status: "Completed",
        started: "2022-09-26", completed: "2024-08-15", posted: "2026-03-18",
        question: "How much did knee pain scores change from the start of the study to week 12 after an injection of RTX or placebo?" },
      { name: "LEVI-04", id: "NCT05618782", phase: "2", status: "Completed",
        started: "2022-10-19", completed: "2024-05-20", posted: "2025-11-20",
        question: "How much did the WOMAC pain score change from the start of the study to week 17?" },
    ]),
];

export function studySource(study: Study) {
  return {
    title: `${study.name} · ClinicalTrials.gov · ${study.id}`,
    url: "https://clinicaltrials.gov/study/" + study.id,
  };
}
