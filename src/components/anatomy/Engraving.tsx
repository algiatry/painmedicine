import { FIG } from "@/lib/fig";

// Static fills and linework travel with each exported SVG. No global IDs or
// external styles are required when several views appear in the same figure.
export const engraving = {
  paper: "#fbfcfa",
  shade: "#dde7e9",
  edge: "#516a79",
  contour: "#839ba6",
  light: "#b1c3ca",
} as const;

export function NerveTrace({ d, width }: { d: string; width: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={engraving.paper} strokeWidth={width * 1.6} />
      <path d={d} stroke={FIG.nerveDark} strokeWidth={width} />
      <path d={d} stroke={FIG.nerveBright} strokeWidth={width * .32} />
    </g>
  );
}

export function Leader({ d, tone }: { d: string; tone: "pain" | "nerve" }) {
  return (
    <path d={d} fill="none" stroke={tone === "pain" ? FIG.signalText : FIG.nerveDark}
      strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
  );
}
