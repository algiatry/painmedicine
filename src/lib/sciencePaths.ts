import { ARTICLES } from "./understanding";

export const paths = [
  { question: "How does pain work?", art: "treatments/movement", guides: ["how-pain-works", "types-of-pain"] },
  { question: "Why can pain persist?", art: "treatments/stimulation", guides: ["acute-vs-chronic-pain", "central-sensitization"] },
  { question: "What kinds of pain are there?", art: "treatments/medicines", guides: ["types-of-pain", "central-sensitization"] },
  { question: "How does sleep affect pain?", art: "atlas/sleep", guides: ["pain-and-sleep", "acute-vs-chronic-pain"] },
  { question: "Can feelings change pain?", art: "treatments/mind", guides: ["pain-and-emotion", "attention-and-distraction", "the-placebo-effect", "the-nocebo-effect"] },
  { question: "How can I describe my pain?", art: "treatments/complementary", guides: ["measuring-pain", "how-pain-works"] },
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
