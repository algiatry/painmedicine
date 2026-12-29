import { NAV, SUPPORT_LINKS, TREATMENT_COMPARISON } from "./site";

const patientTools = [
  { label: "Browse all guides", href: "/search#directory" },
  { label: "Pain relief by situation", href: "/pain-relief-by-situation" },
  { label: "Pain toolkit", href: "/pain-toolkit" },
  { label: "Visit checklist", href: "/visit-checklist" },
  { label: "Compare treatments", href: TREATMENT_COMPARISON.href },
];

export const FOOTER_NAV = {
  Explore: NAV,
  "Patient tools": patientTools,
  // The disclaimer has a dedicated link beside the copyright.
  Site: SUPPORT_LINKS.filter(({ href }) => href !== "/medical-disclaimer"),
} as const;
