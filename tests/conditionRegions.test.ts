import assert from "node:assert/strict";
import { test } from "node:test";
import { regions } from "../src/lib/conditionRegions";
import { CONDITION_ARTICLES } from "../src/lib/conditions";
import { getHub } from "../src/lib/hubs";

// Pin the passages used for navigation so edits require checking the mapping again.
// These are excerpts from existing summaries and FAQs, not diagnostic criteria.
const evidence: Record<string, Record<string, string>> = {
  "Head & face": {
    migraine: "headache is one phase",
    "tension-and-cluster-headache": "both sides of the head",
    "tmj-disorders": "jaw joint",
    "trigeminal-neuralgia": "one side of the face",
  },
  "Neck & shoulder": { "neck-pain": "cervical spine", "shoulder-pain": "shoulder pain" },
  "Back & spine": {
    "low-back-pain": "low back pain",
    sciatica: "lower back or buttock",
    "spinal-stenosis": "lower spine",
    "arthritis-pain": "hands, and spine",
  },
  "Arms & hands": {
    "neck-pain": "nerve running into an arm",
    "arthritis-pain": "small joints of both hands",
    "neuropathic-pain": "hands joining later",
    "diabetic-neuropathy": "hands may become involved",
    crps: "wrist fracture",
  },
  "Hips & pelvis": {
    "chronic-pelvic-pain": "pelvic pain",
    endometriosis: "persistent pelvic pain",
    "knee-and-hip-osteoarthritis": "hip osteoarthritis",
    "arthritis-pain": "knees, hips",
  },
  "Legs & feet": {
    "knee-and-hip-osteoarthritis": "knee and hip",
    sciatica: "down the leg",
    "diabetic-neuropathy": "toes or feet",
    "neuropathic-pain": "burning feet",
    "spinal-stenosis": "buttocks or legs",
    "arthritis-pain": "knees, hips",
  },
  "Widespread pain": { fibromyalgia: "chronic widespread pain" },
};

test("atlas topics link to live guides with explicit regional context", () => {
  const links = getHub("conditions")!.planned.map((item) => item.href);
  assert.deepEqual(regions.map((r) => r.label), Object.keys(evidence));
  for (const { label, slugs } of regions) {
    assert.deepEqual([...slugs].sort(), Object.keys(evidence[label]).sort());
    for (const slug of slugs) {
      assert.ok(links.includes(`/conditions/${slug}`), slug);
      const guide = CONDITION_ARTICLES.find((a) => a.slug === slug);
      assert.ok(guide, slug);
      const text = [guide.answer, ...guide.faqs.map((f) => f.answer)];
      assert.ok(text.some((t) => t.toLowerCase().includes(evidence[label][slug])), slug);
    }
  }
});
