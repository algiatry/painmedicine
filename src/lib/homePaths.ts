export const areas = [
  ["Back", "low-back-pain", "Low back pain"],
  ["Head", "migraine", "Migraine"],
  ["Shoulder", "shoulder-pain", "Shoulder pain"],
  ["Knee", "knee-and-hip-osteoarthritis", "Knee and hip osteoarthritis"],
] as const;

export const treatmentLinks = [
  ["Compare two guides", "/treatments#compare"],
  ["Explore by approach", "/treatments#approaches"],
  ["Medications for pain", "/treatments/medications-for-pain"],
  ["Physical and behavioral therapies", "/treatments/physical-and-behavioral-therapies"],
  ["Interventional procedures", "/treatments/interventional-procedures"],
] as const;

export const homeGoals = [
  {
    name: "Understand",
    links: [
      ["Low back pain", "/conditions/low-back-pain"],
      ["Migraine", "/conditions/migraine"],
      ["Nerve pain", "/conditions/neuropathic-pain"],
      ["All conditions", "/conditions"],
    ],
  },
  {
    name: "Compare",
    links: [
      ["Treatments", "/treatments#compare"],
      ["Pain medicines", "/treatments/medications-for-pain"],
      ["Procedures", "/treatments/interventional-procedures"],
      ["New research", "/future-of-pain-medicine/pipeline"],
    ],
  },
  {
    name: "Prepare",
    links: [
      ["First visit", "/what-is-pain-medicine/your-first-visit"],
      ["Visit checklist", "/visit-checklist"],
      ["Pain diary", "/pain-diary"],
      ["Headache diary", "/headache-diary"],
    ],
  },
] as const;
