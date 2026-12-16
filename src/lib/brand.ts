export const BRAND = {
  teal: "#006762",
  tealDark: "#115e59",
  ink: "#0f172a",
  muted: "#475569",
  paper: "#f4f8f7",
  white: "#ffffff",
} as const;

// Two pathways and a point of light. Keep the 32-unit
// geometry aligned with scripts/render-brand-assets.py.
export const MARK = {
  tile: "#006762",
  lines: "#ffffff",
  point: "#b8eadc",
  path: "M6 24C6 10 25 21 25 7M12 26C12 17 27 24 27 14",
  stroke: 2.9,
} as const;
