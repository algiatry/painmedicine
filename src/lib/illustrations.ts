import slugs from "./figureSlugs.json";
import type { Region } from "./conditionRegions";

export const categories = {
  conditions: "Conditions",
  "understanding-pain": "Pain science",
  treatments: "Treatments",
  "future-of-pain-medicine": "Research",
  "what-is-pain-medicine": "Finding care",
};

export type Illustration = {
  title: string;
  description: string;
  caption: string;
  legend: string;
  image: string;
  guide: string;
  slug: string;
  hub: keyof typeof categories;
  review: string;
  sources: { label: string; href: string }[];
};

export function matchesFigure(item: Illustration, query: string) {
  const text = [item.title, item.description, item.caption, item.legend, item.guide,
    item.slug.replaceAll("-", " ")].join(" ").toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every((word) => text.includes(word));
}

// The Atlas associates guides with an area. A particular figure may explain
// a mechanism or treatment rather than depict the area itself.
export function fromRegion(item: Illustration, region: Region) {
  return item.hub === "conditions" && region.slugs.includes(item.slug);
}

export function filterFigures(pool: Illustration[], filters: {
  topic: string;
  region?: Region;
  saved?: string[];
  query: string;
  alphabetical: boolean;
}) {
  const { topic, region, saved, query, alphabetical } = filters;
  const results = pool.filter(item =>
    (!region || fromRegion(item, region)) &&
    (!saved || saved.includes(item.title)) &&
    (!topic || item.hub === topic) &&
    (!query.trim() || matchesFigure(item, query)),
  );
  return alphabetical ? results.sort((a,b) => a.title.localeCompare(b.title, "en")) : results;
}

// Count within the current search, guide, collection, body area and saved set.
// A topic selection must not zero out its siblings.
export function galleryTopics(pool: Illustration[], topic: string) {
  const topics = [
    { key: "", label: "All topics", count: pool.length },
    ...Object.entries(categories).map(([key, label]) => ({
      key, label, count: pool.filter(item => item.hub === key).length,
    })),
  ];
  return { topics, results: topic ? pool.filter(item => item.hub === topic) : pool };
}

export function guidePath(item: Illustration) {
  return `/${item.hub}/${item.slug}`;
}

// Use original figure titles so reordering guides cannot change a collection.
export const collections = [
  {
    question: "Why does pain travel down my leg?",
    titles: [
      "Where sciatica starts and where it hurts",
      "What can hurt in the lower back",
      "Healthy nerve vs. damaged nerve",
      "Piriformis and the sciatic nerve, posterior view",
      "The four features of piriformis syndrome",
    ],
  },
  {
    question: "How does migraine work?",
    titles: [
      "The trigeminal nerve in migraine",
      "The four phases of a migraine attack",
      "How CGRP drugs interrupt a migraine attack",
      "Acute, preventive, and dual headache drugs",
    ],
  },
  {
    question: "How does the body sense pain?",
    titles: [
      "Peripheral-to-central pain signaling pathway",
      "The three mechanism-based types of pain",
      "The same input, felt by a typical and a sensitized pain system",
      "Shared brain circuitry of pain and emotion",
    ],
  },
  {
    question: "How can I prepare for care?",
    titles: [
      "The four stages of a first pain evaluation",
      "The multidisciplinary pain team",
      "Five signals of a credentialed pain practice",
      "The training pathway to pain medicine",
    ],
  },
  {
    question: "How does pain change over time?",
    titles: [
      "Acute versus chronic pain over time",
      "The transition from acute to persistent postsurgical pain",
      "The pain and sleep cycle",
      "The pain system, rested vs. sleep-deprived",
    ],
  },
  {
    question: "How is pain measured?",
    titles: [
      "The dol scale, 1947 – a retired unit of pain",
      "The 0 to 10 pain rating scale",
      "Same pain number, different lives",
    ],
  },
  {
    question: "How do expectations affect pain?",
    titles: [
      "How expectation becomes pain relief",
      "The same opioid dose under three expectations",
      "Honest placebo vs. usual care in chronic low back pain",
      "How expecting harm becomes more pain",
      "Symptom intensity on no tablet, placebo, and statin",
    ],
  },
  {
    question: "What can change the experience of pain?",
    titles: [
      "Attention as a dial on the descending pain-control pathway",
      "CBT and mindfulness",
      "Retraining the brain that builds pain",
      "How mirror therapy works",
    ],
  },
  {
    question: "How do activity and rest fit together?",
    titles: [
      "The fear-avoidance loop",
      "The boom-bust cycle versus pacing",
      "Boom-bust versus pacing",
      "Progressive loading",
    ],
  },
  {
    question: "How can nerve pain appear?",
    titles: [
      "The glove-and-stocking pattern",
      "The stocking-glove pattern of diabetic neuropathy",
      "From shingles to postherpetic neuralgia",
      "Allodynia and hyperalgesia",
      "The four sign categories of CRPS",
    ],
  },
  {
    question: "What pain patterns are studied after stroke and in fibromyalgia?",
    titles: [
      "Where the injury sits in central post-stroke pain",
      "When central post-stroke pain begins",
      "The widespread pain pattern of fibromyalgia",
      "The measurable evidence in fibromyalgia",
    ],
  },
  {
    question: "What can cause head and facial pain?",
    titles: [
      "Tension-type headache and cluster headache compared",
      "The three branches of the trigeminal nerve",
      "Where temporomandibular pain comes from",
      "The click and the pain are different things",
    ],
  },
  {
    question: "How do pelvic pain patterns overlap?",
    titles: [
      "Six domains of chronic pelvic pain",
      "Why pelvic pain rarely has a single source",
      "Four layers of endometriosis-associated pain",
    ],
  },
  {
    question: "What can affect the spine?",
    titles: [
      "Three clinical patterns of neck pain",
      "Posture pattern in lumbar spinal stenosis",
      "Spontaneous regression of herniated discs, by type",
      "Vertebroplasty versus sham",
    ],
  },
  {
    question: "How do joint symptoms and treatments compare?",
    titles: [
      "Healthy joint, osteoarthritis, and inflammatory arthritis",
      "Mechanical vs. inflammatory pain through the day",
      "The treatment ladder for knee and hip osteoarthritis",
      "Where shoulder pain can come from",
      "Relief over time: injection versus exercise",
    ],
  },
  {
    question: "How are treatments compared?",
    titles: [
      "Pain treatments by evidence certainty and typical benefit",
      "Serial single fixes versus stacked modest wins",
      "Two levers on the same pain system",
      "Acupuncture, TENS, manipulation",
    ],
  },
  {
    question: "How do pain medicines differ?",
    titles: [
      "Where pain medications act",
      "Acetaminophen versus NSAIDs",
      "Organ-by-organ safety map for common pain medications",
      "Two jobs sharing one name",
      "Three evidence snapshots",
    ],
  },
  {
    question: "Where do nerve and topical medicines act?",
    titles: [
      "Two mechanisms of nerve-pain medication",
      "Where these drugs help, and where they do not",
      "Three topical pain treatments",
      "Where topical drugs can reach",
    ],
  },
  {
    question: "How do opioid effects vary?",
    titles: [
      "Opioid benefit versus placebo by acute condition",
      "CYP2D6 and codeine – the metabolizer spectrum",
      "Full-agonist opioid versus buprenorphine: effect on breathing as the amount rises",
      "Dependence versus opioid use disorder",
      "A gradual taper compared with an abrupt stop",
    ],
  },
  {
    question: "What medication risks are studied?",
    titles: [
      "Sedative combinations and breathing",
      "Three dangerous combination patterns",
      "Kratom leaf products versus concentrated 7-OH products",
      "Monitored ketamine infusion versus at-home ketamine",
      "Benefits and side effects of non-inhaled cannabinoids for chronic pain",
    ],
  },
  {
    question: "Where do injections and procedures act?",
    titles: [
      "Where interventional procedures aim",
      "Joint injection versus epidural",
      "Where an epidural steroid injection is aimed",
      "How long the benefit lasts",
      "How long relief might last",
    ],
  },
  {
    question: "How are nerve procedures evaluated?",
    titles: [
      "Test, then treat",
      "MINT versus NICE",
      "The trial-first pathway",
      "What stimulator trials have found",
    ],
  },
  {
    question: "How can specialists address complex pain?",
    titles: [
      "The three sources of cancer pain",
      "Early palliative care in the Temel trial",
      "Intrathecal pump",
      "Where neuromodulation acts",
    ],
  },
  {
    question: "How are new pain treatments developed?",
    titles: [
      "The precision ladder of pain treatments",
      "Non-opioid and Nav1.8 development stages",
      "Where suzetrigine acts",
    ],
  },
];

export function learningPath(items: Illustration[], current: Illustration) {
  const series = collections.find(entry => entry.titles.includes(current.title));
  if (!series) throw new Error("No learning path for " + current.title);
  const steps = series.titles.map(title => {
    const item = items.find(entry => entry.title === title);
    if (!item) throw new Error("Unknown learning path figure " + title);
    return item;
  });
  const index = series.titles.indexOf(current.title);
  const related = items.filter(entry =>
    entry.slug === current.slug && !series.titles.includes(entry.title));
  return { question: series.question, steps, index, related };
}

export function guideAnchor(slug: string) {
  return `guide-${slug}`;
}

export function guideFromHash(items: Illustration[], hash: string) {
  return items.find((item) => hash === "#" + guideAnchor(item.slug));
}

// Published paths survive changes to ordering and copy. When renaming a
// figure, update its title key in figureSlugs.json and keep the slug.
export const figureSlugs: Readonly<Record<string, string>> = slugs;

export function figurePath(item: Pick<Illustration, "title">) {
  const slug = figureSlugs[item.title];
  if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Missing or invalid figure slug for " + item.title);
  }
  return "/illustrations/" + slug;
}

export function figureImage(item: Pick<Illustration, "title">) {
  return figurePath(item) + ".png";
}

export function figureDownload(item: Pick<Illustration, "title">) {
  return figurePath(item) + "-print.png";
}
