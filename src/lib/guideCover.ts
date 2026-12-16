import type { Article } from "./understanding";

// Decorative artwork only. Use a general cover for broad topics, and
// reserve regional anatomy for guides specifically about that region.
const covers = {
  lumbar: ["low-back-pain", "spinal-stenosis", "sciatica", "epidural-steroid-injections"],
  brain: ["migraine", "tension-and-cluster-headache", "central-post-stroke-pain",
    "cgrp-and-headache-treatments", "mind-and-brain", "attention-and-distraction"],
  knee: ["knee-and-hip-osteoarthritis", "arthritis-pain", "joint-steroid-injections"],
  shoulder: ["shoulder-pain"],
  nerve: ["neuropathic-pain", "trigeminal-neuralgia", "diabetic-neuropathy", "shingles-pain",
    "crps", "nerve-blocks-and-rfa", "how-pain-works", "suzetrigine"],
  neuron: ["neuromodulation", "central-sensitization", "spinal-cord-stimulation"],
  medication: ["acetaminophen-and-nsaids", "antidepressants-and-anticonvulsants",
    "medications-for-pain", "medication-organ-safety", "muscle-relaxants-for-pain",
    "opioid-stewardship", "opioids-for-acute-pain", "pain-medicines-and-kidney-disease",
    "pain-medicines-and-liver-disease", "tapering-opioids"],
  therapy: ["movement-as-medicine", "physical-and-behavioral-therapies"],
  pool: ["cbt-and-mindfulness-for-pain", "pain-and-sleep", "complementary-pain-treatments"],
  walk: ["pacing-for-pain", "pain-and-emotion"],
  visit: ["your-first-visit", "measuring-pain", "comparing-your-options"],
};

const byTopic = new Map(Object.entries(covers).flatMap(([name, slugs]) =>
  slugs.map(slug => [slug, name] as const)));

const byHub = new Map([
  ["future-of-pain-medicine", "research"],
  ["what-is-pain-medicine", "visit"],
  ["treatments", "medicine"],
]);

export function guideCover({ hub, slug }: Pick<Article, "hub" | "slug">) {
  return `/clinical/${byTopic.get(slug) ?? byHub.get(hub) ?? "pathway"}.webp`;
}
