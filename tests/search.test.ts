import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildSearchIndex,
  prepare,
  search,
  suggestSpelling,
  type SearchEntry,
  type PreparedEntry,
} from "../src/lib/search";

/**
 * Tests for the browser-side search ranking in src/lib/search.ts. The ranking
 * is pure and easy to break silently, so these pin down the behaviour the
 * ranking comment promises: title beats summary beats body, exact title wins,
 * every query term must match, and the last term is a prefix.
 */

function entry(e: Partial<SearchEntry> & { title: string; href: string }): SearchEntry {
  return {
    section: "Conditions",
    summary: "",
    body: "",
    ...e,
  };
}

function rank(entries: SearchEntry[], query: string, limit = 8): PreparedEntry[] {
  return search(prepare(entries), query, limit);
}

test("empty or whitespace query returns nothing", () => {
  const prepared = prepare([entry({ title: "Sciatica", href: "/conditions/sciatica" })]);
  assert.deepEqual(search(prepared, ""), []);
  assert.deepEqual(search(prepared, "   "), []);
  assert.deepEqual(search(prepared, "!!!"), []);
});

test("an entry is dropped unless every query term matches somewhere", () => {
  const entries = [
    entry({ title: "Low back pain", href: "/conditions/low-back-pain", body: "lumbar spine" }),
  ];
  // Both terms present (title + body): matches.
  assert.equal(rank(entries, "back lumbar").length, 1);
  // "kidney" appears nowhere: the whole entry is excluded.
  assert.equal(rank(entries, "back kidney").length, 0);
});

test("a title match outranks a summary match, which outranks a body match", () => {
  const entries = [
    entry({ title: "Migraine", href: "/a", summary: "x", body: "x" }),
    entry({ title: "Headache help", href: "/b", summary: "migraine triggers", body: "x" }),
    entry({ title: "Other", href: "/c", summary: "x", body: "migraine mentioned once" }),
  ];
  const got = rank(entries, "migraine").map((e) => e.href);
  assert.deepEqual(got, ["/a", "/b", "/c"]);
});

test("an exact title match beats a title that merely starts with the query", () => {
  const entries = [
    entry({ title: "Neck pain and stiffness", href: "/long" }),
    entry({ title: "Neck pain", href: "/exact" }),
  ];
  const got = rank(entries, "neck pain").map((e) => e.href);
  assert.deepEqual(got, ["/exact", "/long"]);
});

test("aliases are ranked like the title, so everyday words find the page", () => {
  const entries = [
    entry({ title: "Low back pain", href: "/conditions/low-back-pain", aliases: "backache lumbar" }),
    entry({ title: "Something else", href: "/other", body: "backache" }),
  ];
  const got = rank(entries, "backache").map((e) => e.href);
  // Alias match (weighted like title) should sit above a body-only match.
  assert.equal(got[0], "/conditions/low-back-pain");
});

test("the last term is treated as a prefix so results update as you type", () => {
  const entries = [entry({ title: "Fibromyalgia", href: "/conditions/fibromyalgia" })];
  assert.equal(rank(entries, "fibro").length, 1);
  assert.equal(rank(entries, "fibromy").length, 1);
});

test("a short fragment only matches word starts, not the middle of a word", () => {
  // termScore: a term under 4 chars never matches inside a word.
  const entries = [entry({ title: "Arthritis", href: "/conditions/arthritis-pain" })];
  assert.equal(rank(entries, "thr").length, 0); // inside "arthritis", too short
  const long = [entry({ title: "Osteoarthritis", href: "/x" })];
  assert.equal(rank(long, "arthritis").length, 1); // 4+ chars may match inside a word
});

test("a full guide outranks a one-line glossary entry on an equal match", () => {
  const entries = [
    entry({ title: "Sciatica", href: "/glossary#sciatica", section: "Glossary" }),
    entry({ title: "Sciatica", href: "/conditions/sciatica", section: "Conditions" }),
  ];
  const got = rank(entries, "sciatica").map((e) => e.href);
  assert.equal(got[0], "/conditions/sciatica");
});

test("the limit caps how many results come back", () => {
  const entries = Array.from({ length: 12 }, (_, i) =>
    entry({ title: `Pain topic ${i}`, href: `/p/${i}`, body: "pain" }),
  );
  assert.equal(rank(entries, "pain", 5).length, 5);
});

test("ties break alphabetically by title", () => {
  const entries = [
    entry({ title: "Zoster pain", href: "/z", body: "nerve" }),
    entry({ title: "Ankle pain", href: "/a", body: "nerve" }),
  ];
  const got = rank(entries, "nerve").map((e) => e.title);
  assert.deepEqual(got, ["Ankle pain", "Zoster pain"]);
});

test("the real site index builds and is searchable end to end", () => {
  const index = prepare(buildSearchIndex());
  assert.ok(index.length > 20, "expected the real index to hold many entries");
  const results = search(index, "sciatica");
  assert.ok(results.length > 0, "a core condition should be findable");
  assert.ok(
    results.some((r) => r.href === "/conditions/sciatica"),
    "the sciatica guide should appear for its own name",
  );
});

test("everyday questions lead to relevant guides and care navigation", () => {
  const index = prepare(buildSearchIndex());
  for (const [query, href] of [
    ["heavy legs when walking", "/conditions/spinal-stenosis"],
    ["back pain vs sciatica", "/conditions/low-back-pain"],
    ["sciatica emergency signs", "/conditions/sciatica"],
    ["pain down my leg", "/conditions/sciatica"],
    ["which doctor for pain", "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain"],
    ["pain management referral", "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain"],
    ["neurologist or pain doctor", "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain"],
    ["physiatrist", "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain"],
    ["what does a pain management doctor do", "/what-is-pain-medicine/what-does-a-pain-management-doctor-do"],
    ["what does a pain doctor do", "/what-is-pain-medicine/what-does-a-pain-management-doctor-do"],
    ["pain specialist tests", "/what-is-pain-medicine/what-does-a-pain-management-doctor-do"],
    ["pain doctor prescriptions", "/what-is-pain-medicine/what-does-a-pain-management-doctor-do"],
    ["when should I see a pain specialist", "/what-is-pain-medicine/when-to-see-a-pain-specialist"],
    ["when to see a pain management doctor", "/what-is-pain-medicine/when-to-see-a-pain-specialist"],
    ["pain referral timing", "/what-is-pain-medicine/when-to-see-a-pain-specialist"],
    ["how long to wait pain specialist", "/what-is-pain-medicine/when-to-see-a-pain-specialist"],
    ["pain doctor near me", "/find-help"],
    ["nerve pain", "/conditions/neuropathic-pain"],
    ["medicines for nerve pain", "/treatments/antidepressants-and-anticonvulsants"],
    ["nerve pain medication names", "/treatments/antidepressants-and-anticonvulsants"],
    ["ibuprofen vs naproxen", "/treatments/acetaminophen-and-nsaids"],
    ["tylenol vs advil vs aleve", "/treatments/acetaminophen-and-nsaids"],
    ["ibuprofen vs acetaminophen", "/treatments/acetaminophen-and-nsaids"],
    ["gabapentin vs pregabalin", "/treatments/antidepressants-and-anticonvulsants"],
    ["pregabalin vs duloxetine", "/treatments/antidepressants-and-anticonvulsants"],
    ["gabapentin vs duloxetine", "/treatments/antidepressants-and-anticonvulsants"],
    ["nerve pain meds", "/treatments/antidepressants-and-anticonvulsants"],
    ["nerve pain trials", "/research-observatory/nerve-pain"],
    ["diabetic foot exam", "/conditions/diabetic-neuropathy"],
    ["knee replacement questions", "/conditions/knee-and-hip-osteoarthritis"],
    ["knee osteoarthritis", "/conditions/knee-and-hip-osteoarthritis"],
    ["knee osteoarthritis trials", "/research-observatory/knee-osteoarthritis"],
    ["NCT06980948", "/research-observatory/nerve-pain"],
    ["egfr", "/treatments/pain-medicines-and-kidney-disease"],
    ["cirrhosis", "/treatments/pain-medicines-and-liver-disease"],
    ["APAP", "/treatments/pain-medicines-and-liver-disease"],
    ["pain in my knees", "/conditions/knee-and-hip-osteoarthritis"],
    ["pain management", "/what-is-pain-medicine"],
    ["where do I start", "/pain-relief-by-situation"],
    ["guide library", "/search#directory"],
    ["editorial board", "/reviewers"],
    ["medical review", "/reviewers"],
    ["reading paths", "/pain-relief-by-situation"],
    ["pain relief today", "/pain-relief-by-situation"],
    ["migraine diary", "/headache-diary"],
    ["printable headache tracker", "/headache-diary"],
    ["migraine", "/conditions/migraine"],
    ["migraine clinical trials", "/research-observatory/migraine"],
    ["duplicate ingredients", "/treatments/medication-organ-safety"],
    ["interventional pain specialist", "/treatments/interventional-procedures"],
    ["interventional pain medicine", "/treatments/interventional-procedures"],
    ["DRG stimulation", "/future-of-pain-medicine/neuromodulation"],
    ["PNS", "/future-of-pain-medicine/neuromodulation"],
    ["rTMS", "/future-of-pain-medicine/neuromodulation"],
    ["closed loop stimulation", "/glossary#closed-loop-stimulation"],
    ["closed loop spinal cord stimulation", "/future-of-pain-medicine/neuromodulation"],
    ["PRP", "/future-of-pain-medicine/regenerative-medicine"],
    ["exosomes", "/future-of-pain-medicine/regenerative-medicine"],
    ["stem cell injections", "/future-of-pain-medicine/regenerative-medicine"],
    ["prolotherapy", "/future-of-pain-medicine/regenerative-medicine"],
    ["psilocybin", "/future-of-pain-medicine/psychedelics"],
    ["LSD cluster headache", "/future-of-pain-medicine/psychedelics"],
    ["psychedelics for chronic pain", "/future-of-pain-medicine/psychedelics"],
    ["ketamine", "/treatments/ketamine"],
    ["metformin knee pain", "/future-of-pain-medicine/longevity"],
    ["LDN", "/future-of-pain-medicine/longevity"],
    ["NAD+", "/future-of-pain-medicine/longevity"],
    ["senolytics", "/future-of-pain-medicine/longevity"],
    ["low dose naltrexone", "/future-of-pain-medicine/longevity"],
    ["semaglutide knee pain", "/future-of-pain-medicine/glp-1"],
    ["GLP-1", "/future-of-pain-medicine/glp-1"],
    ["GLP1", "/future-of-pain-medicine/glp-1"],
    ["tirzepatide", "/future-of-pain-medicine/glp-1"],
    ["Wegovy", "/future-of-pain-medicine/glp-1"],
    ["Zepbound", "/future-of-pain-medicine/glp-1"],
    ["CBD oil", "/treatments/cannabis-and-cannabinoids"],
    ["THC", "/treatments/cannabis-and-cannabinoids"],
    ["cannabis for nerve pain", "/treatments/cannabis-and-cannabinoids"],
    ["cannabidiol", "/treatments/cannabis-and-cannabinoids"],
    ["CBG", "/treatments/cannabis-and-cannabinoids"],
    ["CBN", "/treatments/cannabis-and-cannabinoids"],
    ["gut microbiome", "/future-of-pain-medicine/microbiome"],
    ["probiotics migraine", "/future-of-pain-medicine/microbiome"],
    ["prebiotics", "/future-of-pain-medicine/microbiome"],
    ["low FODMAP", "/future-of-pain-medicine/microbiome"],
    ["microglia", "/future-of-pain-medicine/neuroinflammation"],
    ["neuroinflammation", "/future-of-pain-medicine/neuroinflammation"],
    ["brain inflammation", "/future-of-pain-medicine/neuroinflammation"],
    ["TSPO PET", "/future-of-pain-medicine/neuroinflammation"],
    ["ibudilast", "/future-of-pain-medicine/neuroinflammation"],
    ["CoQ10", "/future-of-pain-medicine/mitochondria"],
    ["coenzyme Q10", "/future-of-pain-medicine/mitochondria"],
    ["mitochondrial dysfunction", "/future-of-pain-medicine/mitochondria"],
    ["mitochondria", "/future-of-pain-medicine/mitochondria"],
    ["pharmacogenomics", "/glossary#pharmacogenomics"],
    ["pharmacogenomics pain", "/future-of-pain-medicine/precision-pain-medicine"],
    ["CYP2D6", "/glossary#cyp2d6"],
    ["CYP2D6 codeine", "/future-of-pain-medicine/precision-pain-medicine"],
    ["precision pain medicine", "/future-of-pain-medicine/precision-pain-medicine"],
    ["PGx", "/future-of-pain-medicine/precision-pain-medicine"],
    ["epigenetics", "/future-of-pain-medicine/epigenetics"],
    ["DNA methylation", "/future-of-pain-medicine/epigenetics"],
    ["epigenetic clocks", "/future-of-pain-medicine/epigenetics"],
    ["BPC-157", "/future-of-pain-medicine/peptides"],
    ["TB500", "/future-of-pain-medicine/peptides"],
    ["ipamorelin", "/future-of-pain-medicine/peptides"],
    ["CJC-1295", "/future-of-pain-medicine/peptides"],
    ["HGH for pain", "/future-of-pain-medicine/growth-hormone"],
    ["somatropin", "/future-of-pain-medicine/growth-hormone"],
    ["placebo effect example", "/understanding-pain/the-placebo-effect"],
    ["placebo effect psychology", "/understanding-pain/the-placebo-effect"],
    ["placebo conditioning", "/understanding-pain/the-placebo-effect"],
    ["placebo analgesia", "/understanding-pain/the-placebo-effect"],
    ["pain management without opioids", "/treatments/pain-management-without-opioids"],
    ["nonopioid pain relief", "/treatments/pain-management-without-opioids"],
    ["non opioid pain medications", "/treatments/pain-management-without-opioids"],
    ["alternatives to opioids", "/treatments/pain-management-without-opioids"],
    ["classes of pain relievers", "/treatments/medications-for-pain"],
    ["common painkillers", "/treatments/medications-for-pain"],
    ["pain journal", "/pain-toolkit"],
    ["how to read clinical trial results", "/future-of-pain-medicine/reading-clinical-trials"],
    ["NCT05553366", "/research-observatory/pain-after-surgery"],
    ["mavatrep", "/future-of-pain-medicine/pipeline"],
    ["JNJ-39439335", "/future-of-pain-medicine/pipeline"],
    ["vertex pain pipeline", "/future-of-pain-medicine/pipeline"],
    ["vx-993", "/future-of-pain-medicine/vx-993"],
    ["NCT06619860", "/future-of-pain-medicine/vx-993"],
    ["cebranopadol", "/future-of-pain-medicine/cebranopadol"],
    ["what is pain", "/understanding-pain"],
    ["what is pain medicine", "/what-is-pain-medicine"],
    ["printable pain diary", "/pain-diary"],
    ["pain log pdf", "/pain-diary"],
    ["numeric rating scale", "/glossary#numeric-rating-scale"],
    ["pain comes and goes", "/understanding-pain/why-does-pain-come-and-go"],
    ["intermittent pain", "/understanding-pain/why-does-pain-come-and-go"],
    ["pain flare ups", "/understanding-pain/why-does-pain-come-and-go"],
    ["pain free days", "/understanding-pain/why-does-pain-come-and-go"],
    ["pain with normal scan", "/understanding-pain/pain-despite-normal-tests"],
    ["normal MRI still hurts", "/understanding-pain/pain-despite-normal-tests"],
    ["normal blood tests pain", "/understanding-pain/pain-despite-normal-tests"],
    ["unexplained pain", "/understanding-pain/pain-despite-normal-tests"],
    ["central sensitization", "/understanding-pain/central-sensitization"],
    ["how long does pain last", "/understanding-pain/acute-vs-chronic-pain"],
    ["pain after healing", "/understanding-pain/acute-vs-chronic-pain"],
    ["healed injury still hurts", "/understanding-pain/acute-vs-chronic-pain"],
    ["neuroplasticity pain", "/understanding-pain/acute-vs-chronic-pain"],
    ["skin hurts to touch", "/understanding-pain/why-does-my-skin-hurt-to-touch"],
    ["skin hurts without rash", "/understanding-pain/why-does-my-skin-hurt-to-touch"],
    ["hair hurts", "/understanding-pain/why-does-my-skin-hurt-to-touch"],
    ["allodynia vs hyperalgesia", "/understanding-pain/why-does-my-skin-hurt-to-touch"],
    ["left side pain", "/understanding-pain/pain-on-one-side-of-the-body"],
    ["right side pain", "/understanding-pain/pain-on-one-side-of-the-body"],
    ["unilateral pain", "/understanding-pain/pain-on-one-side-of-the-body"],
    ["pain on one side of the body", "/understanding-pain/pain-on-one-side-of-the-body"],
    ["why do my legs hurt at night", "/understanding-pain/pain-and-sleep"],
    ["restless legs", "/understanding-pain/pain-and-sleep"],
    ["calf cramps at night", "/understanding-pain/pain-and-sleep"],
    ["why is pain worse at night", "/understanding-pain/pain-and-sleep"],
    ["pain wakes me up", "/understanding-pain/pain-and-sleep"],
    ["nerve pain at bedtime", "/understanding-pain/pain-and-sleep"],
    ["CBT-I", "/glossary#cbt-i"],
    ["morning stiffness", "/understanding-pain/why-do-i-wake-up-in-pain"],
    ["why do I wake up in pain", "/understanding-pain/why-do-i-wake-up-in-pain"],
    ["stiff hands on waking", "/understanding-pain/why-do-i-wake-up-in-pain"],
    ["heel pain first steps", "/understanding-pain/why-do-i-wake-up-in-pain"],
    ["CBT-I pain", "/understanding-pain/pain-and-sleep"],
    ["body aches without fever", "/understanding-pain/why-does-my-body-ache-all-over"],
    ["whole body hurts", "/understanding-pain/why-does-my-body-ache-all-over"],
    ["aching all over", "/understanding-pain/why-does-my-body-ache-all-over"],
    ["polymyalgia rheumatica", "/understanding-pain/why-does-my-body-ache-all-over"],
    ["pins and needles", "/understanding-pain/burning-tingling-pins-and-needles"],
    ["tingling hands", "/understanding-pain/burning-tingling-pins-and-needles"],
    ["numb fingers", "/understanding-pain/burning-tingling-pins-and-needles"],
    ["paresthesia", "/glossary#paresthesia"],
    ["paresthesia hands", "/understanding-pain/burning-tingling-pins-and-needles"],
    ["nerve pain vs muscle pain", "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain"],
    ["muscle pain vs joint pain", "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain"],
    ["myalgia arthralgia", "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain"],
    ["nerve vs joint pain", "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain"],
    ["migratory joint pain", "/understanding-pain/why-does-pain-move-around-my-body"],
    ["pain moves around", "/understanding-pain/why-does-pain-move-around-my-body"],
    ["pain moves from joint to joint", "/understanding-pain/why-does-pain-move-around-my-body"],
    ["palindromic rheumatism", "/understanding-pain/why-does-pain-move-around-my-body"],
    ["pain score chart", "/understanding-pain/measuring-pain"],
    ["pain scale", "/understanding-pain/measuring-pain"],
    ["printable appointment checklist", "/visit-checklist"],
    ["first appointment", "/what-is-pain-medicine/your-first-visit"],
  ]) assert.equal(search(index, query)[0]?.href, href, query);
});

test("comparison searches find the guide while broad searches find the treatments hub", () => {
  const index = prepare(buildSearchIndex());
  for (const query of [
    "compare treatments",
    "compare pain treatments",
    "compare pain treatment options",
    "treatment comparison",
    "how do I compare my options",
  ]) {
    assert.equal(search(index, query)[0]?.href, "/treatments/comparing-your-options", query);
  }
  for (const query of ["pain treatments", "pain treatment options", "treatment options", "treatment explorer"]) {
    assert.equal(search(index, query)[0]?.href, "/treatments", query);
  }
});

test("spelling suggestions are optional and preserve other terms", () => {
  const index = prepare(buildSearchIndex());
  for (const [query, suggestion] of [
    ["migrane symptoms", "migraine symptoms"],
    ["sciatcia", "sciatica"],
    ["migrainne", "migraine"],
    ["fibromylagia", "fibromyalgia"],
  ]) {
    assert.deepEqual(search(index, query), []);
    assert.equal(suggestSpelling(index, query), suggestion);
  }
  assert.equal(suggestSpelling(index, "migrane unrelatedword"), undefined);
  assert.equal(suggestSpelling(index, "migraine"), undefined);
  assert.equal(suggestSpelling(index, "cbt"), undefined);
  assert.equal(suggestSpelling(prepare([
    entry({ title: "Spine", href: "/a" }),
    entry({ title: "Shine", href: "/b" }),
  ]), "sline"), undefined);
});
