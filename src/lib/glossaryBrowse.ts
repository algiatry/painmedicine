import { GLOSSARY, termSlug } from "./glossary";

export const topics = [
  { name: "Pain & symptoms", ids: [
    "acute-pain",
    "allodynia",
    "budapest-criteria",
    "cauda-equina-syndrome",
    "chronic-pain",
    "complex-regional-pain-syndrome",
    "hyperalgesia",
    "medication-overuse-headache",
    "neuropathic-pain",
    "nociceptive-pain",
    "nociplastic-pain",
    "paresthesia",
    "postherpetic-neuralgia",
    "radicular-pain",
    "trigeminal-neuralgia",
  ] },
  { name: "Medicines", ids: [
    "adjuvant-analgesic",
    "analgesic",
    "biologic",
    "cyp2d6",
    "dmard",
    "naloxone",
    "opioid",
    "pdmp",
    "pharmacogenomics",
    "suzetrigine",
  ] },
  { name: "Nerve signals", ids: [
    "central-sensitization",
    "cgrp",
    "conditioned-pain-modulation",
    "descending-modulation",
    "dorsal-horn",
    "dorsal-root-ganglion",
    "endogenous-opioids",
    "gate-control-theory",
    "nav1-7-nav1-8",
    "nociceptor",
    "slow-wave-sleep",
  ] },
  { name: "Care & therapy", ids: [
    "biopsychosocial-model",
    "board-certification",
    "boom-bust-cycle",
    "cbt-i",
    "closed-loop-stimulation",
    "fear-avoidance-model",
    "fellowship",
    "graded-motor-imagery",
    "interdisciplinary-pain-care",
    "interventional-pain-procedure",
    "mirror-therapy",
    "multidisciplinary-pain-care",
    "neuromodulation",
    "nocebo-effect",
    "numeric-rating-scale",
    "open-label-placebo",
    "pacing",
    "pain-catastrophizing",
    "pain-reprocessing-therapy",
    "placebo-effect",
    "quantitative-sensory-testing",
    "radiofrequency-ablation",
    "spinal-cord-stimulation",
    "tens",
  ] },
];

const clusters = [
  ["acute-pain", "chronic-pain", "nociceptive-pain", "nociplastic-pain"],
  ["allodynia", "hyperalgesia", "central-sensitization"],
  ["neuropathic-pain", "radicular-pain", "postherpetic-neuralgia", "trigeminal-neuralgia"],
  ["pacing", "boom-bust-cycle", "fear-avoidance-model"],
  ["adjuvant-analgesic", "analgesic", "opioid", "naloxone"],
  ["closed-loop-stimulation", "neuromodulation", "spinal-cord-stimulation", "tens"],
  ["interdisciplinary-pain-care", "multidisciplinary-pain-care", "board-certification", "fellowship"],
  ["budapest-criteria", "complex-regional-pain-syndrome", "graded-motor-imagery", "mirror-therapy"],
  ["nocebo-effect", "open-label-placebo", "placebo-effect"],
  ["conditioned-pain-modulation", "descending-modulation", "gate-control-theory"],
  ["dorsal-horn", "dorsal-root-ganglion", "nociceptor"],
  ["cbt-i", "slow-wave-sleep"],
  ["cyp2d6", "pharmacogenomics"],
  ["biologic", "dmard"],
  ["biopsychosocial-model", "pain-catastrophizing", "pain-reprocessing-therapy"],
  ["numeric-rating-scale", "quantitative-sensory-testing"],
];

export const entries = GLOSSARY.map(entry => ({
  ...entry, id: termSlug(entry.term),
}));

export function relatedTerms(id: string) {
  const cluster = clusters.find(group => group.includes(id));
  return entries.filter(entry => entry.id !== id && cluster?.includes(entry.id)).slice(0, 2);
}

const phrases = new Map([
  ["nerve pain", "neuropathic-pain"],
  ["light touch", "allodynia"],
  ["pins and needles", "paresthesia"],
  ["tingling", "paresthesia"],
  ["long term pain", "chronic-pain"],
  ["long-term pain", "chronic-pain"],
]);

export function browse(query: string, filter = "") {
  const q = query.trim().toLowerCase();
  const topic = topics.find(item => item.name === filter);
  if (!q) return entries.filter(item => topic ? topic.ids.includes(item.id) : item.term.startsWith(filter));

  const alias = phrases.get(q);
  function rank(item: typeof entries[number]) {
    const name = item.term.toLowerCase();
    if (name === q || item.id === alias) return 3;
    if (name.includes(q)) return 2;
    return item.definition.toLowerCase().includes(q) ? 1 : 0;
  }
  return entries.filter(rank).sort((a, b) => rank(b) - rank(a));
}
