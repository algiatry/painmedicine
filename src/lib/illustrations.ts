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
      "Same pain number, different lives",
    ],
  },
];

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
