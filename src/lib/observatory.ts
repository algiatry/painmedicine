import { CANDIDATES, type Candidate } from "./pipeline";
import type { PageMeta } from "./schema";

export const observatory = {
  slug: "research-observatory",
  title: "Pain Research Observatory",
  description: "Explore pain research by condition or trial stage. Read dated announcements, check original sources and see which uses have FDA approval.",
  status: "sourced",
  lastUpdated: "2026-12-20",
} satisfies PageMeta;

export const views = [
  { name: "Research digest", title: "What changed in pain research?",
    intro: "Read dated announcements alongside the tracker’s latest source check. Company reports can change as trials progress." },
  { name: "Development stages", title: "From early studies to approval",
    intro: "A program can stop at any stage. The phase describes the research design. Check the study status separately." },
  { name: "Browse by condition", title: "Research by condition",
    intro: "Choose a topic to see the uses covered in this tracker and related patient guides." },
] as const;

// Each announcement names the candidate whose primary source documents the event.
// Keep the announcement date independent of the tracker's verification date.
export const digest = [
  { name: "Halneuron", date: "2026-11-23", category: "Trial results", headline: "Dogwood reported Phase 2b results for Halneuron" },
  { name: "Cebranopadol", date: "2026-11-09", category: "FDA filing", headline: "Adneuris submitted an FDA application for cebranopadol" },
  { name: "Pilavapadin", date: "2026-11-05", category: "Study plans", headline: "Lexicon outlined plans for Phase 3 studies" },
  { name: "Suzetrigine", date: "2026-11-02", category: "Study plans", headline: "Vertex reported on suzetrigine trials in diabetic neuropathy", investigationalUse: "Diabetic neuropathy" },
  { name: "VX-993", date: "2026-11-02", category: "Study plans", headline: "Vertex reported on the VX-993 neuropathy study" },
  { name: "ST-503", date: "2026-10-13", category: "Program news", headline: "Sangamo announced an auction for ST-503" },
];

export const topics = [
  { name: "Nerve pain", guide: "/conditions/neuropathic-pain",
    names: ["Pilavapadin", "VX-993", "Halneuron", "ST-503"] },
  { name: "Knee arthritis", guide: "/conditions/knee-and-hip-osteoarthritis",
    names: ["Resiniferatoxin", "LEVI-04", "Tanezumab"] },
  { name: "Back pain", guide: "/conditions/low-back-pain",
    names: ["Evoke closed-loop SCS", "Tanezumab"] },
  { name: "Acute pain", guide: "/understanding-pain/acute-vs-chronic-pain",
    names: ["Suzetrigine", "Cebranopadol"] },
  { name: "Trunk & limb pain", guide: "/treatments/spinal-cord-stimulation",
    names: ["Evoke closed-loop SCS"] },
  { name: "Migraine", guide: "/conditions/migraine", names: ["Rimegepant"] },
];

export const limits: Record<string, string> = {
  Suzetrigine: "FDA approval covers moderate-to-severe acute pain in adults. Diabetic neuropathy is a separate investigational use.",
  "Evoke closed-loop SCS": "The FDA indication includes intractable low back pain and leg pain. It does not cover every type of back pain.",
  Rimegepant: "Acute relief and prevention of episodic migraine are separate approved uses in adults. The outcomes differ between studies.",
  Cebranopadol: "A submitted application does not establish FDA approval.",
  Resiniferatoxin: "The cited Grünenthal Phase 3 study is complete. Completion alone does not establish benefit or approval.",
  Pilavapadin: "The company described Phase 3 plans. Its announcement did not report that those studies had started.",
  "LEVI-04": "Levicept reports a completed Phase 2 study and no studies open to new participants.",
  "VX-993": "The listed phase applies to diabetic neuropathy. Development as a stand-alone acute pain treatment stopped.",
  Halneuron: "These are company-reported results. A trial finding does not establish approval.",
  "ST-503": "The registry lists the Phase 1/2 study as suspended while Sangamo seeks a new sponsor. A sale announcement alone cannot establish a restart.",
  Tanezumab: "Development stopped in 2021. This record provides historical context.",
};

export function candidate(name: string): Candidate {
  const item = CANDIDATES.find(entry => entry.name === name);
  if (!item) throw new Error("Unknown research record: " + name);
  return item;
}

export const stages = ["Phase 1", "Phase 2", "Phase 3", "Approved", "Discontinued"] as const;
export const stageNotes = [
  "Counts describe this tracker alone. They cannot predict approval or time to market.",
  "Early studies focus on safety. The combined Phase 1/2 study here is suspended.",
  "Researchers look for potential benefits and side effects.",
  "Larger studies test the findings. Regulators still need to assess the evidence.",
  "Check the exact FDA-approved use. Access and coverage vary.",
  "Development stopped. Reasons can differ across treatments.",
];

export const filters = [
  ["All updates", ...new Set(digest.map(event => event.category))],
  ["All stages", ...stages],
  topics.map(topic => topic.name),
];

export function results(view: number, filter: number) {
  if (view === 0) return digest.filter(event => !filter || event.category === filters[0][filter]).map(event => candidate(event.name));
  if (view === 1) return stages.filter(stage => !filter || stage === stages[filter - 1])
    .flatMap(stage => CANDIDATES.filter(item => item.phase === stage));
  return topics[filter].names.map(candidate);
}

// Search only the published tracker and its curated topic associations.
export function searchResearch(query: string) {
  const normalize = (text: string) => text.toLowerCase().replace(/[-\s]+/g, "");
  const term = normalize(query);
  const matches = (text: string) => !!term && normalize(text).includes(term);
  const groups = topics.filter(topic => matches(topic.name));
  const items = CANDIDATES.filter(item =>
    groups.some(group => group.names.includes(item.name)) ||
    [item.name, item.code ?? "", item.sponsor, item.mechanism, item.indication, item.phase, item.modality].some(matches) ||
    digest.some(event => event.name === item.name && matches(event.headline))
  );
  return { groups, items };
}
