export const SITE = {
  name: "PainMedicine.com",
  shortName: "PainMedicine.com",
  url: "https://painmedicine.com",
  tagline: "Understand your pain. Explore your options.",
  description:
    "Explore independent guides to pain symptoms, medications and relief options. Compare treatments, print a pain diary and prepare for a specialist visit.",
  /**
   * Entity definition: shown under the homepage hero AND used as the
   * Organization node's JSON-LD description, so the two never drift.
   */
  definition:
    "PainMedicine.com is an independent, ad-free guide to pain medicine for patients and caregivers. We explain symptoms, treatment options and research in plain language and link to the evidence behind each guide.",
  /** Public inbox for reviewer applications and corrections. Empty = not shown. */
  editorialEmail: process.env.EDITORIAL_EMAIL?.trim() ?? "",
} as const;

/** Prepare a report without submitting it. GitHub is the documented public fallback. */
export function correctionHref(path?: string): string {
  const page = path ? `${SITE.url}${path}` : "";
  const title = page ? `Correction: ${page}` : "PainMedicine.com correction";
  const body = `Page: ${page}\n\nWhat needs correcting?\n\nSupporting source (if available):\n`;

  if (SITE.editorialEmail) {
    return `mailto:${SITE.editorialEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
  return `https://github.com/algiatry/painmedicine/issues/new?${new URLSearchParams({ title, body })}`;
}

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export const TREATMENT_COMPARISON = {
  href: "/treatments/comparing-your-options",
  label: "Compare pain treatment options",
} as const;

export const NAV: NavItem[] = [
  {
    label: "What is pain medicine",
    href: "/what-is-pain-medicine",
    description:
      "The medical specialty dedicated to diagnosing and treating pain – who pain specialists are and how they work.",
  },
  {
    label: "Understanding pain",
    href: "/understanding-pain",
    description:
      "How pain works: acute vs. chronic, the three types of pain, and why pain is more than tissue damage.",
  },
  {
    label: "Treatments",
    href: "/treatments",
    description:
      "The full landscape of pain treatment today: medications, interventional procedures, physical and behavioral therapies.",
  },
  {
    label: "Conditions",
    href: "/conditions",
    description:
      "Condition-by-condition guides: why it hurts, what helps, and when to see a specialist.",
  },
  {
    label: "Future of pain medicine",
    href: "/future-of-pain-medicine",
    description:
      "The next generation of pain relief: non-opioid drug pipelines, neuromodulation, precision medicine, and more.",
  },
];

export const SUPPORT_LINKS = [
  { label: "Find help", href: "/find-help" },
  { label: "Glossary", href: "/glossary" },
  { label: "About & editorial policy", href: "/about" },
  { label: "Research briefing", href: "/briefing" },
  { label: "Professional resources", href: "/resources" },
  { label: "Research dossier: neuromodulation", href: "/research-dossiers/neuromodulation" },
  { label: "Neuromodulation trial registry", href: "/trial-registry" },
  { label: "Trial-to-publication evidence graph", href: "/trial-registry/evidence-graph" },
  { label: "Neuromodulation research change ledger", href: "/trial-registry/change-ledger" },
  { label: "Neuromodulation evidence update briefing", href: "/research-briefings/neuromodulation-updates" },
  { label: "Neuromodulation publication watch", href: "/trial-registry/publication-watch" },
  { label: "Neuromodulation evidence provenance report", href: "/research-briefings/neuromodulation-provenance" },
  { label: "Professional collaboration", href: "/collaborate" },
  { label: "Medical review", href: "/reviewers" },
  { label: "Medical disclaimer", href: "/medical-disclaimer" },
  { label: "Terms of use", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
] as const;

/**
 * Crisis and help lines shown site-wide. These are national US resources.
 */
export const HELP_LINES = [
  {
    name: "988 Suicide & Crisis Lifeline",
    summary: "Free, confidential support, 24/7",
    actions: [
      { label: "Call 988", href: "tel:988" },
      { label: "Text 988", href: "sms:988" },
    ],
    detail: "Call or text 988 – free, confidential, 24/7",
  },
  {
    name: "SAMHSA National Helpline",
    summary: "Substance use and mental health treatment referrals, 24/7",
    actions: [{ label: "1-800-662-HELP (4357)", href: "tel:+18006624357" }],
    detail:
      "1-800-662-HELP (4357) – treatment referral for substance use and mental health, 24/7",
  },
] as const;
