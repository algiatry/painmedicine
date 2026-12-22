import { ARTICLES } from "./understanding";

export const paths = [
  { question: "How does pain work?", guides: ["how-pain-works", "types-of-pain"] },
  { question: "Why can pain persist?", guides: ["why-does-my-skin-hurt-to-touch", "why-does-pain-come-and-go", "pain-despite-normal-tests", "acute-vs-chronic-pain", "central-sensitization"] },
  { question: "What kinds of pain are there?", guides: ["types-of-pain", "pain-on-one-side-of-the-body", "nerve-pain-vs-muscle-pain-vs-joint-pain", "central-sensitization"] },
  { question: "How does sleep affect pain?", guides: ["why-do-i-wake-up-in-pain", "pain-and-sleep", "acute-vs-chronic-pain"] },
  { question: "Can feelings change pain?", guides: ["pain-and-emotion", "attention-and-distraction", "the-placebo-effect", "the-nocebo-effect"] },
  { question: "How can I describe my pain?", guides: ["why-does-my-body-ache-all-over", "burning-tingling-pins-and-needles", "measuring-pain", "why-does-pain-move-around-my-body", "how-pain-works"] },
];

export function scienceGuide(slug: string) {
  const guide = ARTICLES.find((article) => article.slug === slug);
  if (!guide) throw new Error(`Missing pain science guide: ${slug}`);
  return guide;
}

// Keep the original guide as the single source for each answer and FAQ schema.
const selections = [
  ["how-pain-works", "Does more pain always mean more damage?"],
  ["acute-vs-chronic-pain", "Does chronic pain mean something is still damaged?"],
  ["pain-and-emotion", "Is my pain just depression in disguise?"],
  ["central-sensitization", "Does central sensitization mean the pain is in my head?"],
  ["attention-and-distraction", "Does distraction really reduce pain?"],
];

export const excerpts = selections.map(([slug, question]) => {
  const guide = scienceGuide(slug);
  const index = guide.faqs.findIndex((faq) => faq.question === question);
  if (index < 0) throw new Error(`Missing FAQ in ${slug}: ${question}`);
  return { ...guide.faqs[index], title: guide.title, href: `/understanding-pain/${slug}#guide-question-${index + 1}` };
});
