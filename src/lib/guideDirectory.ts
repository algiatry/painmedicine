import { ALL_ARTICLES } from "./articles";
import { HUBS } from "./hubs";
import { observatory } from "./observatory";
import { researchTopics } from "./researchTopics";
import { medications, procedures } from "./treatmentTopics";

type Guide = { title: string; href: string };
type Section = { id: string; title: string; art: string; guides: Guide[] };

// Share the existing treatment taxonomy. A guide has one home in this directory
// even when it appears in several of the treatment explorer's reading lists.
function sectionFor(hub: string, slug: string) {
  if (hub !== "treatments") return hub;
  if (medications.slugs.includes(slug)) return "medicines";
  if (procedures.slugs.includes(slug)) return "procedures";
  return hub;
}

const topics = [
  ["conditions", "Conditions", "spine"],
  ["medicines", "Medicines and safety", "medication"],
  ["procedures", "Procedures and injections", "lumbar"],
  ["treatments", "Other treatment options", "therapy"],
  ["understanding-pain", "How pain works", "neuron"],
  ["what-is-pain-medicine", "Specialist care", "visit"],
  ["future-of-pain-medicine", "Emerging treatments", "research"],
  [observatory.slug, "Clinical trials", "pathway"],
];

export const guideDirectory: Section[] = topics.map(([id, title, art]) => {
  const hub = HUBS.find(page => page.slug === id);
  const guides = id === observatory.slug
    ? researchTopics.map(page => ({ title: page.title, href: page.path }))
    : ALL_ARTICLES.filter(page => sectionFor(page.hub, page.slug) === id)
        .map(page => ({ title: page.title, href: `/${page.hub}/${page.slug}` }));
  guides.sort((a, b) => a.title.localeCompare(b.title, "en"));
  if (hub) guides.unshift({ title: hub.title, href: "/" + hub.slug });
  if (id === observatory.slug) guides.unshift({ title: observatory.title, href: "/" + id });
  return { id, title, art, guides };
});
