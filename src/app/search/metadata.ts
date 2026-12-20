import { pageMetadata } from "../../lib/metadata";

export function searchMetadata(q: string) {
  return {
    ...pageMetadata({
      path: q ? `/search?${new URLSearchParams({ q })}` : "/search",
      title: q ? "Search Pain Guides and Definitions" : "Pain Guides by Condition, Treatment and Research Topic",
      description: q
        ? "Search for patient guides and definitions on PainMedicine.com."
        : "Find guides to pain conditions, medicines, injections, rehabilitation and clinical trials. Browse by topic or search for a symptom or medical term.",
    }),
    robots: { index: !q, follow: true },
  };
}
