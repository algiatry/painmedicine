import { getArticle } from "../../lib/articles";
import { buildSearchIndex } from "../../lib/search";
import { choices, urgentHref } from "./choices";


export type Preview = {
  title: string;
  summary: string;
  review?: string;
  questions: string[];
};

// Build on the server. Only send summaries and question labels for the linked
// guides, without serializing the search index or any clinical answers.
export function guidePreviews(): Record<string, Preview> {
  const index = buildSearchIndex();
  const previews: Record<string, Preview> = {};
  for (const { href } of choices.flatMap(choice => choice.guides)) {
    if (href === urgentHref || previews[href]) continue;
    const [path] = href.split("#");
    const entry = index.find(item => item.href === path);
    if (!entry) throw new Error("Missing Pain Relief Today preview for " + href);
    const [, hub, slug] = path.split("/");
    const article = slug && getArticle(hub, slug);
    previews[href] = {
      title: entry.title,
      summary: entry.summary,
      review: entry.reviewLabel,
      questions: article ? article.faqs.slice(0, 3).map(faq => faq.question) : [],
    };
  }
  return previews;
}
