"use client";

import { useId, useState } from "react";
import { FIG } from "@/lib/fig";

export const migraineTitle = "The trigeminal nerve in migraine";
const layers = {
  Overview: "Rings mark two possible pain sites. Lines trace the three main nerve branches.",
  Pain: "Pain may be felt at the temple or behind the eye. The rings show examples.",
  Nerve: "The three branches serve the forehead, cheek and lower jaw.",
  CGRP: "Calcitonin gene-related peptide (CGRP) can bind to a receptor and help transmit pain signals.",
};
export type Layer = keyof typeof layers;

export function PlateControls({ layer, select }: {
  layer: Layer;
  select: (value: Layer) => void;
}) {
  return (
    <div className="px-2 py-2 text-center text-sm text-slate-800 print:hidden">
      <div role="group" aria-label="Highlight a feature" className="flex flex-wrap justify-center gap-1">
        {(Object.keys(layers) as Layer[]).map((name) => (
          <button key={name} type="button" aria-pressed={layer === name}
            onClick={() => select(name)}
            className="min-h-11 rounded-md border border-slate-400 bg-white px-2 font-semibold hover:underline aria-pressed:border-teal-800 aria-pressed:bg-teal-800 aria-pressed:text-white">
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mx-auto mt-2 max-w-lg text-pretty">{layers[layer]}</p>
    </div>
  );
}

// Keep the teaching key inside the SVG. The library exports the first SVG alone.
export function MigrainePlate({ layer }: { layer: Layer }) {
  const id = useId();
  const focus = (name: Layer) => layer === "Overview" || layer === name ? 1 : 0.2;
  return (
    <svg viewBox="0 0 380 302" role="img" aria-labelledby={id + "-title"}
      aria-describedby={id + "-desc"} className="block h-full w-full" fontFamily="Arial, sans-serif"
      strokeLinejoin="round" strokeLinecap="round">
      <title id={id + "-title"}>{migraineTitle}</title>
      <desc id={id + "-desc"}>
        A left-facing profile with amber rings at the temple and behind the eye.
        Three teal lines represent branches of the trigeminal nerve toward the
        forehead, cheek and lower jaw. A separate inset shows CGRP binding to a receptor.
      </desc>
      <g stroke={FIG.muted} strokeWidth="1.6" fill={FIG.white}>
        <path d="M169 215 Q178 193 166 172 L139 175 Q123 176 125 163
          L127 156 Q119 153 124 148 Q117 145 121 137 L111 134 Q106 132 110 126
          L122 105 Q125 100 120 93 Q118 61 139 38 C164 9 223 8 251 37
          Q284 72 266 120 C259 141 242 147 241 171 Q240 193 256 215 Z"/>
        <g fill="none" stroke={FIG.faint} strokeWidth="1.4">
          <path d="M126 92 Q138 85 151 91 M128 102 Q138 97 146 104 Q137 108 128 102
            M121 137 Q126 134 130 136 M124 148 L134 148 M166 172 Q193 162 199 137
            M211 113 C225 101 231 119 220 135 Q211 145 207 134 M214 128 Q224 113 214 118"/>
          <path d="M134 82 Q165 77 159 102 Q154 119 135 116 M145 123 Q168 116 185 124"/>
        </g>
      </g>
      <g fill="none" stroke={FIG.nerveDark} strokeWidth="3.4" opacity={focus("Nerve")} className="print:opacity-100">
        <path d="M220 99 L195 108 Q155 92 141 59 M195 108 Q169 113 136 129 M195 108 Q196 152 144 161"/>
        <path strokeWidth="1.8" d="M154 79 L133 73 M170 91 L143 96 M168 116 L150 136 M173 151 L150 150"/>
        <circle cx="195" cy="108" r="5" fill={FIG.nerveTint}/>
        <path strokeWidth="1.4" d="M220 99 L264 83 H275"/>
      </g>
      <g opacity={focus("Pain")} className="print:opacity-100">
        <path fill="none" stroke={FIG.signalText} strokeWidth="1.3" d="M12 64 H93 L151 51 L167 69 M12 136 H83 L132 105"/>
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
      <rect x="6" y="230" width="368" height="66" rx="9" fill={FIG.white} stroke={layer === "CGRP" ? FIG.nerveDark : FIG.line}/>
      <g fill="none" stroke={FIG.nerveDark} strokeWidth="2">
        <path d="M19 276 H92 M19 282 H92" stroke={FIG.line}/>
        <path d="M49 287 V277 Q38 271 41 258 H47 Q54 272 61 258 H67 Q70 271 59 277 V287" fill={FIG.nerveTint}/>
        <circle cx="54" cy="254" r="7" fill={FIG.nerveDark}/>
        <path d="M54 236 V242 M51 239 L54 242 L57 239" strokeWidth="1.5"/>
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
      <PlateControls layer={layer} select={select} />
    </>
  );
}
