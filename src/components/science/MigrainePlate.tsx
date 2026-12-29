"use client";

import { useId, useState } from "react";
import { PlateControls } from "./PlateControls";
import { HeadProfile } from "../anatomy/HeadProfile";
import { engraving as ink, Leader, NerveTrace } from "../anatomy/Engraving";
import { FIG } from "@/lib/fig";

export const migraineTitle = "The trigeminal nerve in migraine";

export const layers = {
  Overview: "Rings mark two possible pain sites. Lines trace the three main nerve branches.",
  Pain: "Pain may be felt at the temple or behind the eye. The rings show examples.",
  Nerve: "The three branches serve the forehead, cheek and lower jaw.",
  CGRP: "Calcitonin gene-related peptide (CGRP) can bind to a receptor and help transmit pain signals.",
};
export type Layer = keyof typeof layers;

// Keep the teaching key inside the SVG. The library exports the first SVG alone.
export function MigrainePlate({ layer }: { layer: Layer }) {
  const id = useId();
  const focus = (name: Layer) => layer === "Overview" || layer === name ? 1 : 0.2;
  return (
    <svg viewBox="0 0 380 302" role="img" data-clinical-plate="" aria-labelledby={id + "-title"}
      aria-describedby={id + "-desc"} className="block h-full w-full" fontFamily="Arial, sans-serif"
      strokeLinejoin="round" strokeLinecap="round">
      <title id={id + "-title"}>{migraineTitle}</title>
      <desc id={id + "-desc"}>
        A left-facing profile with amber rings at the temple and behind the eye.
        Three teal lines represent branches of the trigeminal nerve toward the
        forehead, cheek and lower jaw. A separate inset shows CGRP binding to a receptor.
      </desc>
      <g transform="translate(72 2) scale(.89 .92)">
        <HeadProfile />
      </g>
      <g fill="none" stroke={FIG.nerveDark} opacity={focus("Nerve")} className="print:opacity-100">
        <NerveTrace width={3.6} d="M220 99 L195 108 Q155 92 141 59 M195 108 Q169 113 136 129 M195 108 Q196 152 144 161"/>
        <path strokeWidth="1.8" d="M154 79 L133 73 M170 91 L143 96 M168 116 L150 136 M173 151 L150 150"/>
        <circle cx="195" cy="108" r="5" fill={FIG.nerveTint}/>
        <Leader tone="nerve" d="M220 99 L264 83 H275"/>
      </g>
      <g opacity={focus("Pain")} className="print:opacity-100">
        <Leader tone="pain" d="M12 64 H93 L151 51 L167 69 M12 136 H83 L132 105"/>
        {[[174, 77], [141, 102]].map(([x, y]) => (
          <g key={x} fill={FIG.signalGround} stroke={FIG.signalText} strokeWidth="1.6">
            <circle cx={x} cy={y} r="10" fillOpacity=".83"/>
            <circle cx={x} cy={y} r="4" fill={FIG.signal}/>
          </g>
        ))}
      </g>
      <g fontSize="15" fontWeight="bold" fill={FIG.signalTextDark}>
        <text x="12" y="57">Temple</text>
        <text x="12" y="153">Behind</text><text x="12" y="170">the eye</text>
        <text x="282" y="80" fill={FIG.nerveDark}>Trigeminal</text>
        <text x="282" y="98" fill={FIG.nerveDark}>nerve</text>
      </g>
      <g fontSize="14" fill={FIG.text}>
        <circle cx="95" cy="201" r="6" fill={FIG.signalTint} stroke={FIG.signalText} strokeWidth="2"/>
        <text x="12" y="206">Pain site</text>
        <path d="M276 201 H292" stroke={FIG.nerveDark} strokeWidth="3"/>
        <text x="300" y="206">Branch</text>
      </g>
      <rect x="6" y="230" width="368" height="66" rx="9" fill={ink.paper}
        stroke={layer === "CGRP" ? FIG.nerveDark : ink.light}/>
      <g transform="translate(54 264)" fill="none" strokeWidth="1.4">
        {/* Schematic membrane and binding pocket, separate from the face map. */}
        <path d="M-39 5 H39 V17 H-39 Z" fill={ink.shade}/>
        {[-35, -27, -19, 19, 27, 35].map(x => (
          <g key={x} transform={`translate(${x} 0)`} stroke={ink.contour}>
            <path d="M-1 7 V10 M1 7 V10 M-1 15 V12 M1 15 V12"/>
            <circle cy="5" r="2.4" fill={ink.paper}/>
            <circle cy="17" r="2.4" fill={ink.paper}/>
          </g>
        ))}
        <path d="M-10 23 Q-8 10 -15 1 Q-21 -10 -12 -13 Q-9 -13 -7 -7
          Q0 1 7 -7 Q11 -17 16 -12 Q20 -7 14 2 Q8 10 10 23
          Q5 27 1 22 Q-4 27 -10 23 Z" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="2"/>
        <path d="M-13 -6 Q-5 3 -5 20 M13 -6 Q5 3 5 20 M0 3 V19" stroke={FIG.nerve}/>
        <path d="M-7 -14 Q-9 -20 -2 -19 Q5 -23 7 -16 Q10 -10 2 -7 Q-5 -6 -7 -14Z"
          fill={FIG.nerveDark} stroke={FIG.nerveDark}/>
        <path d="M-4 -16 Q-1 -18 2 -16" stroke={FIG.nerveTint}/>
        <path d="M0 -29 V-23 M-3 -26 L0 -23 L3 -26" stroke={FIG.nerveDark}/>
      </g>
      <text x="107" y="257" fontSize="16" fontWeight="bold" fill={FIG.ink}>CGRP binds to a receptor</text>
      <text x="107" y="279" fontSize="14" fill={FIG.text}>This can help carry a pain signal.</text>
    </svg>
  );
}

export default function GuidePlate() {
  const [layer, select] = useState<Layer>("Overview");
  return (
    <>
      <div className="mx-auto rounded-xl bg-slate-50 p-1" style={{ width: "calc(min(100%, 32rem) * var(--diagram-scale, 1))" }}>
        <MigrainePlate layer={layer} />
      </div>
      <PlateControls layers={layers} layer={layer} select={select} />
    </>
  );
}
