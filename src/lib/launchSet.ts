import type { Article } from "./understanding";
import { getArticle } from "./articles";

/**
 * The guides a first medical reviewer starts with, in reading order.
 * /reviewers renders this list; REVIEWER-BRIEF.md repeats it for candidates and
 * tests/launchSet.test.ts keeps the two in step.
 */
export const LAUNCH_SET = [
  "conditions/low-back-pain",
  "conditions/neuropathic-pain",
  "conditions/sciatica",
  "conditions/migraine",
  "conditions/arthritis-pain",
  "conditions/fibromyalgia",
  "conditions/cancer-pain",
  "conditions/crps",
  "treatments/medications-for-pain",
  "treatments/opioid-stewardship",
  "treatments/medication-organ-safety",
  "treatments/interventional-procedures",
  "treatments/physical-and-behavioral-therapies",
] as const;

export function launchArticles(): Article[] {
  return LAUNCH_SET.map((path) => {
    const [hub, slug] = path.split("/");
    const article = getArticle(hub, slug);
    if (!article) throw new Error(`Launch set guide not found: ${path}`);
    return article;
  });
}
