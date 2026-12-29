// Navigation topics only. Each entry has a supporting passage in the guide
// (see conditionRegions.test.ts). Guides without a specific area stay in A–Z.
export type Region = {
  label: string;
  marker?: { label: string; edge: "left" | "right" };
  art: string;
  slugs: string[];
  featured: string;
  // Each half of body.svg occupies 330 × 470 units.
  front?: [number, number];
  back?: [number, number];
};

export const regions: Region[] = [
  {
    label: "Head & face", marker: { label: "Head", edge: "left" }, art: "brain",
    slugs: ["migraine", "tension-and-cluster-headache", "tmj-disorders", "trigeminal-neuralgia"],
    featured: "migraine", front: [165, 40], back: [165, 40],
  },
  {
    label: "Neck & shoulder", marker: { label: "Neck", edge: "right" }, art: "shoulder",
    slugs: ["neck-pain", "shoulder-pain"],
    featured: "shoulder-pain", front: [217, 99], back: [218, 102],
  },
  {
    label: "Back & spine", marker: { label: "Back", edge: "left" }, art: "lumbar",
    slugs: ["low-back-pain", "sciatica", "spinal-stenosis", "arthritis-pain"],
    featured: "sciatica", back: [165, 176],
  },
  {
    label: "Arms & hands", marker: { label: "Arm", edge: "left" }, art: "nerve",
    slugs: ["neck-pain", "arthritis-pain", "neuropathic-pain", "diabetic-neuropathy", "crps"],
    featured: "neuropathic-pain", front: [88, 234], back: [87, 234],
  },
  {
    label: "Hips & pelvis", marker: { label: "Hip", edge: "right" }, art: "spine",
    slugs: ["chronic-pelvic-pain", "endometriosis", "knee-and-hip-osteoarthritis", "arthritis-pain"],
    featured: "chronic-pelvic-pain", front: [165, 211], back: [193, 239],
  },
  {
    label: "Legs & feet", marker: { label: "Leg", edge: "left" }, art: "knee",
    slugs: ["knee-and-hip-osteoarthritis", "sciatica", "diabetic-neuropathy", "neuropathic-pain", "spinal-stenosis", "arthritis-pain"],
    featured: "sciatica", front: [142, 318], back: [186, 358],
  },
  { label: "Widespread pain", art: "pathway", slugs: ["fibromyalgia"], featured: "fibromyalgia" },
];

// Only published body areas can be opened from an illustration page.
export function atlasAnchor(region: Region) {
  return "atlas-" + region.label.toLowerCase().replace(/[^a-z]+/g, "-");
}

export function atlasRegion(hash: string) {
  return regions.find(region => hash === "#" + atlasAnchor(region));
}
