import type { Article } from "./understanding";

const categories = [
  { id: "understanding-pain", title: "How pain works" },
  { id: "treatments", title: "Treatment options" },
  { id: "future-of-pain-medicine", title: "Research in progress" },
  { id: "conditions", title: "Related conditions" },
  { id: "what-is-pain-medicine", title: "More guides" },
];

// Follow each article's editorial order, keeping the first related guide first.
export function relatedGroups(related: Article["related"]) {
  const groups = new Map<string, { id: string; title: string; items: Article["related"] }>();
  for (const item of related) {
    const section = item.href.split("/")[1];
    const id = section === "research-observatory" ? "future-of-pain-medicine" : section;
    const category = categories.find(c => c.id === id) ?? categories[categories.length - 1];
    const group = groups.get(category.id);
    if (group) group.items.push(item);
    else groups.set(category.id, { ...category, items: [item] });
  }
  return [...groups.values()];
}
