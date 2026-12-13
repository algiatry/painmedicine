// Navigation topics only. Each entry has a supporting passage in the guide
// (see conditionRegions.test.ts). Guides without a specific area stay in A–Z.
export type Region = {
  label: string;
  slugs: string[];
  points: [number, number][]; // coordinates in the atlas's 420 × 470 viewBox
};

export const regions: Region[] = [
  {
    label: "Head & face",
    slugs: ["migraine", "tension-and-cluster-headache", "tmj-disorders", "trigeminal-neuralgia"],
    points: [[113, 40]],
  },
  {
    label: "Neck & shoulder",
    slugs: ["neck-pain", "shoulder-pain"],
    points: [[307, 81], [157, 99]],
  },
  {
    label: "Back & spine",
    slugs: ["low-back-pain", "sciatica", "spinal-stenosis", "arthritis-pain"],
    points: [[307, 181]],
  },
  {
    label: "Arms & hands",
    slugs: ["neck-pain", "arthritis-pain", "neuropathic-pain", "diabetic-neuropathy", "crps"],
    points: [[36, 234]],
  },
  {
    label: "Hips & pelvis",
    slugs: ["chronic-pelvic-pain", "endometriosis", "knee-and-hip-osteoarthritis", "arthritis-pain"],
    points: [[113, 211]],
  },
  {
    label: "Legs & feet",
    slugs: ["knee-and-hip-osteoarthritis", "sciatica", "diabetic-neuropathy", "neuropathic-pain", "spinal-stenosis", "arthritis-pain"],
    points: [[90, 318], [328, 433]],
  },
  { label: "Widespread pain", slugs: ["fibromyalgia"], points: [] },
];
