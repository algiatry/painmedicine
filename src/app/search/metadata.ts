import { pageMetadata } from "../../lib/metadata";

export function searchMetadata(q: string) {
  return {
    ...pageMetadata({
      path: q ? `/search?${new URLSearchParams({ q })}` : "/search",
      title: "Search Pain Guides and Definitions",
      description:
        "Search by symptom, condition, treatment or medical term to find patient guides and glossary definitions on PainMedicine.com.",
    }),
    robots: { index: !q, follow: true },
  };
}
