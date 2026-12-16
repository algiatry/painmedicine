// Navigation topics only. Each entry has a supporting passage in the guide
// (see conditionRegions.test.ts). Guides without a specific area stay in A–Z.
export type Region = {
  label: string;
  slugs: string[];
  featured: string;
  // Each half of body.svg occupies 330 × 470 units.
  front?: [number, number];
  back?: [number, number];
};

export const regions: Region[] = [
  {
    label: "Head & face",
    slugs: ["migraine", "tension-and-cluster-headache", "tmj-disorders", "trigeminal-neuralgia"],
    featured: "migraine", front: [165, 40], back: [165, 40],
  },
  {
    label: "Neck & shoulder",
    slugs: ["neck-pain", "shoulder-pain"],
    featured: "shoulder-pain", front: [217, 99], back: [218, 102],
  },
  {
    label: "Back & spine",
    slugs: ["low-back-pain", "sciatica", "spinal-stenosis", "arthritis-pain"],
    featured: "sciatica", back: [165, 176],
  },
  {
    label: "Arms & hands",
    slugs: ["neck-pain", "arthritis-pain", "neuropathic-pain", "diabetic-neuropathy", "crps"],
    featured: "neuropathic-pain", front: [88, 234], back: [87, 234],
  },
  {
    label: "Hips & pelvis",
    slugs: ["chronic-pelvic-pain", "endometriosis", "knee-and-hip-osteoarthritis", "arthritis-pain"],
    featured: "chronic-pelvic-pain", front: [165, 211], back: [193, 239],
  },
  {
    label: "Legs & feet",
    slugs: ["knee-and-hip-osteoarthritis", "sciatica", "diabetic-neuropathy", "neuropathic-pain", "spinal-stenosis", "arthritis-pain"],
    featured: "sciatica", front: [142, 318], back: [186, 358],
  },
  { label: "Widespread pain", slugs: ["fibromyalgia"], featured: "fibromyalgia" },
];
