import { pageMetadata } from "../../lib/metadata";

export function searchMetadata(view: "directory" | "results") {
  const results = view === "results";
  return {
    ...pageMetadata({
      path: "/search",
      title: results ? "Search Pain Guides and Definitions" : "Pain Guides by Condition, Treatment and Research Topic",
      description: results
        ? "Search for patient guides and definitions on PainMedicine.com."
        : "Find guides to pain conditions, medicines, injections, rehabilitation and clinical trials. Browse by topic or search for a symptom or medical term.",
    }),
    robots: { index: !results, follow: true },
  };
}
