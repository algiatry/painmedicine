import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { atlasAnchor, atlasRegion, regions } from "../src/lib/conditionRegions";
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

test("featured figures belong to the selected area and map targets stay separate", () => {
  for (const region of regions) assert.ok(region.slugs.includes(region.featured));
  for (const side of ["front", "back"] as const) {
    const pins = regions.flatMap((region) => region[side] ? [region[side]] : []);
    // A 320px viewport leaves at least 236px for the 330-unit map.
    const target = 44 * 330 / 236;
    pins.forEach(([x, y], index) => {
      assert.ok(Math.min(x, y, 330 - x, 470 - y) >= target / 2);
      for (const [otherX, otherY] of pins.slice(index + 1)) {
        assert.ok(Math.hypot(otherX - x, otherY - y) >= target);
      }
    });
  }
});

test("atlas callouts have distinct labels, artwork and a position for every mapped area", () => {
  const labels = new Set<string>();
  for (const region of regions) {
    assert.ok(existsSync(`public/clinical/${region.art}.webp`), region.art);
    assert.equal(Boolean(region.marker), Boolean(region.front || region.back));
    if (!region.marker) continue;
    assert.ok(!labels.has(region.marker.label));
    labels.add(region.marker.label);
  }
  // At minimum width, callouts from the same edge must not cover each other's markers.
  for (const side of ["front", "back"] as const) {
    for (const edge of ["left", "right"] as const) {
      const heights = regions.flatMap(region =>
        region.marker?.edge === edge && region[side] ? [region[side][1]] : [],
      ).sort((a, b) => a - b);
      for (let i = 1; i < heights.length; i++) {
        assert.ok((heights[i] - heights[i - 1]) * 236 / 330 > 22, side + " " + edge);
      }
    }
  }
});

test("atlas links open only known, unique body area fragments", () => {
  assert.equal(new Set(regions.map(atlasAnchor)).size, regions.length);
  for (const region of regions) {
    assert.match(atlasAnchor(region), /^atlas-[a-z-]+$/);
    assert.equal(atlasRegion("#" + atlasAnchor(region)), region);
  }
  assert.equal(atlasRegion("#atlas-head-face")?.label, "Head & face");
  for (const hash of ["", "#atlas", "#atlas-results", "#atlas-head-face-extra", "#areas"]) {
    assert.equal(atlasRegion(hash), undefined);
  }
});
