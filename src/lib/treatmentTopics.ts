import type { readingLinks } from "./treatmentReading";

export const comparisonDefaults = ["movement-as-medicine", "cbt-and-mindfulness-for-pain"];

export type Topic = { label: string; slugs: string[] };
export type TreatmentGuide = {
  title: string;
  slug: string;
  href: string;
  blurb: string;
  questions: string[];
  review: string;
  reading: ReturnType<typeof readingLinks>;
};

// Overlapping reading lists, independent of directory order.
const movement = ["physical-and-behavioral-therapies", "movement-as-medicine", "pacing-for-pain"];
export const procedures = {
  label: "Procedures & injections",
  art: "lumbar",
  slugs: [
    "interventional-procedures", "nerve-blocks-and-rfa", "epidural-steroid-injections",
    "joint-steroid-injections", "vertebroplasty-and-kyphoplasty", "intrathecal-pumps",
    "spinal-cord-stimulation",
  ],
};
export const medications = {
  label: "Medications", art: "medication",
  slugs: [
    "pain-management-without-opioids", "medications-for-pain", "cgrp-and-headache-treatments", "antidepressants-and-anticonvulsants",
    "topicals-for-pain", "muscle-relaxants-for-pain", "suzetrigine", "acetaminophen-and-nsaids",
    "medication-organ-safety", "pain-medicines-and-kidney-disease", "pain-medicines-and-liver-disease", "opioid-stewardship", "opioids-for-acute-pain", "ketamine",
    "buprenorphine-for-pain", "tapering-opioids",
  ],
};
export const approaches = [
  { label: "Movement & rehabilitation", art: "therapy", slugs: [...movement, "piriformis-syndrome"] },
  medications,
  procedures,
  { label: "Mind & body", art: "pool", slugs: ["physical-and-behavioral-therapies", "cbt-and-mindfulness-for-pain"] },
  { label: "Neuromodulation", art: "neuron", slugs: ["spinal-cord-stimulation"] },
  { label: "Complementary approaches", art: "walk", slugs: ["complementary-pain-treatments", "kratom", "cannabis-and-cannabinoids"] },
];
export const beyondMedication = {
  label: "Beyond medication",
  slugs: ["pain-management-without-opioids", ...movement, "cbt-and-mindfulness-for-pain", "complementary-pain-treatments"],
};
export const safety = {
  label: "Safety & side effects",
  slugs: ["medications-for-pain", "acetaminophen-and-nsaids", "medication-organ-safety", "pain-medicines-and-kidney-disease", "pain-medicines-and-liver-disease", "opioid-stewardship", "tapering-opioids", "comparing-your-options"],
};

export function filterGuides(guides: TreatmentGuide[], topic: Topic | null, query: string) {
  const term = query.trim().toLowerCase();
  return guides.filter(({ title, slug, blurb }) =>
    (!topic || topic.slugs.includes(slug)) &&
    (title.toLowerCase().includes(term) || blurb.toLowerCase().includes(term) || slug.replaceAll("-", " ").includes(term)),
  );
}
