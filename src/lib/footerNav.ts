import { NAV, SUPPORT_LINKS, TREATMENT_COMPARISON } from "./site";

const patientTools = [
  { label: "Browse all guides", href: "/search#directory" },
  { label: "Pain relief today", href: "/pain-relief-today" },
  { label: "Pain relief by situation", href: "/pain-relief-by-situation" },
  { label: "Pain toolkit", href: "/pain-toolkit" },
  { label: "Reading paths", href: "/reading-paths" },
  { label: "Visit checklist", href: "/visit-checklist" },
  { label: "Compare treatments", href: TREATMENT_COMPARISON.href },
];

export const FOOTER_NAV = {
  Explore: NAV,
  "Patient tools": patientTools,
  Site: SUPPORT_LINKS,
} as const;
