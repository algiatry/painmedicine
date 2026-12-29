"use client";

import { useId, useState } from "react";
import { FIG } from "@/lib/fig";
import { Leader, NerveTrace } from "../anatomy/Engraving";
import { BodyBack, BodyFront } from "../anatomy/BodyOutline";
import { PlateControls } from "./PlateControls";

export const plates = {
  disc: {
    title: "Spontaneous regression of herniated discs, by type",
    description: "Follow-up imaging showed shrinkage in 13% of bulges, 41% of protrusions, 70% of extrusions and 96% of free fragments. Complete disappearance occurred in 15% of extrusions and 43% of free fragments.",
    layers: {
      Overview: "Each bar uses the same scale. Complete disappearance counts as shrinkage.",
      Shrinkage: "The teal bars include both partial shrinkage and complete disappearance.",
      Disappearance: "The abstract gives complete disappearance rates for extrusions and free fragments only. Missing bars do not mean zero.",
    },
  },
  diabetes: {
    title: "The stocking-glove pattern of diabetic neuropathy",
    description: "A front view highlights both feet and, with dashed rings, the hands. A detail of the sole shows how burning and reduced sensation can occur together.",
    layers: {
      Overview: "The feet are often affected first. The hands can be affected later.",
      Burning: "Nerve damage can cause burning or tingling even when the skin looks normal.",
      Numbness: "Reduced sensation can make a blister or cut hard to notice. Check both feet daily, including the soles.",
    },
  },
  distribution: {
    title: "The glove-and-stocking pattern",
    description: "Two front views show symptoms in both feet, then a possible wider pattern affecting the lower legs and hands. The areas are examples, not fixed boundaries.",
    layers: {
      Overview: "The longest nerve fibers often show symptoms first, beginning in the toes.",
      Feet: "Symptoms such as tingling or numbness often begin in the toes and soles of both feet.",
      Spread: "Symptoms may move up the lower legs and later affect the fingers. This progression varies.",
    },
  },

  sciatica: {
    title: "Where sciatica starts and where it hurts",
    description: "Rear view. An amber ring marks a lower back nerve root. A teal path follows the back of one leg. Amber dashes indicate possible pain along that path.",
    layers: {
      Overview: "A nerve problem in the back can cause pain in the leg.",
      Root: "An irritated nerve root in the lower back can cause pain farther down the leg.",
      Path: "The teal line follows the sciatic nerve and a branch below the knee.",
      Pain: "Amber dashes show one possible pattern. The location varies.",
    },
  },
  stenosis: {
    title: "Posture pattern in lumbar spinal stenosis",
    description: "Side views compare standing upright with leaning forward. Insets show how space around lumbar nerves can change with posture. The drawings are schematic.",
    layers: {
      Overview: "Compare the space around the nerves in two positions.",
      Upright: "Narrowing can crowd the lumbar nerves. Leg symptoms may build during standing or walking.",
      Forward: "Leaning forward may increase the space around the nerves and ease leg symptoms.",
    },
  },
  neuropathy: {
    title: "Healthy nerve vs. damaged nerve",
    description: "Two nerve fibers. The upper fiber has regularly spaced insulation. In the lower example, gaps in the covering and amber spikes illustrate damage and spontaneous activity.",
    layers: {
      Overview: "Compare the insulation and signals along each nerve fiber.",
      Healthy: "Myelin is the insulating covering around many nerve fibers. Small gaps between segments are normal.",
      Damaged: "An injured nerve can generate signals without a new stimulus. Amber spikes represent this activity.",
    },
  },
};

type Kind = keyof typeof plates;
export function plateFor(title: string) {
  return (Object.keys(plates) as Kind[]).find((key) => plates[key].title === title);
}

function emphasis(active: string, name: string) {
  return active === "Overview" || active === name ? 1 : 0.28;
}

function SciaticPath({ layer }: { layer: string }) {
  return (
    <>
      <g transform="translate(105 6) scale(.63)">
        <BodyBack>
          <path d="M110 94 V190" stroke={FIG.line} strokeWidth="7" strokeDasharray="5 4"/>
          <g opacity={emphasis(layer, "Path")} className="print:opacity-100">
            <NerveTrace d="M106 190 C99 207 93 219 93 242 L88 324 L85 410 M88 324 L81 356"
              width={6}/>
          </g>
          <g opacity={emphasis(layer, "Root")} className="print:opacity-100">
            <circle cx="106" cy="190" r="15" stroke={FIG.signalText} strokeWidth="3" fill={FIG.signalGround}/>
            <circle cx="106" cy="190" r="7" fill={FIG.signalDark}/>
          </g>
        </BodyBack>
      </g>
      <g fill="none" strokeWidth="1.4">
        <Leader tone="pain" d="M181 126 L232 84 H367"/>
        <Leader tone="nerve" d="M164 158 L106 124 H13"/>
        <Leader tone="pain" d="M166 215 L228 195 H367"/>
        <path d="M169 141 Q170 153 168 179 L165 243" stroke={FIG.signalText}
          strokeWidth="4" strokeDasharray="5 7" opacity={emphasis(layer,"Pain")} className="print:opacity-100"/>
      </g>
      <g fontWeight="bold" fill={FIG.signalTextDark}>
        <text x="236" y="76">Nerve root</text>
        <text x="13" y="100" fill={FIG.nerveDark}>Sciatic</text>
        <text x="13" y="117" fill={FIG.nerveDark}>nerve</text>
        <text x="232" y="187">Radiating pain</text>
      </g>
      <g fontSize="14" fill={FIG.text}>
        <text x="236" y="103">Lower back</text>
        <text x="232" y="214">One possible</text><text x="232" y="231">pain pattern</text>
        <text x="174" y="298" textAnchor="middle">Back view</text>
      </g>
    </>
  );
}

function Posture({ layer }: { layer: string }) {
  return (
    <>
      <path d="M190 12 V290" stroke={FIG.line}/>
      {["Upright", "Forward"].map((name, i) => (
        <g key={name} transform={`translate(${95 + i * 190} 0)`} textAnchor="middle">
          <text y="24" fontWeight="bold">{i ? "Leaning forward" : "Standing upright"}</text>
          <g opacity={emphasis(layer, name)} className="print:opacity-100">
            <g stroke={FIG.muted} strokeWidth="2" fill={FIG.white}>
              <path d="M-13 134 L-7 176 L-11 199 H16 Q18 194 6 191 L10 137 Z"/>
              <g transform={i ? "rotate(32 0 133)" : undefined}>
                <path d="M-12 143 Q-21 137 -14 114 Q-10 104 -17 84 Q-20 68 -6 64 L-5 54 H7 V64 Q21 79 15 98 L12 140 Z"/>
                <path d={i ? "M-4 77 L12 102 L33 120" : "M-4 77 L2 104 L12 133"} fill="none" strokeWidth="7"/>
                <path d="M-6 58 C-21 35 13 25 14 46 L18 52 H14 L12 60 L3 61 Z"/>
                <path d="M-11 80 Q-6 100 -11 124" fill="none" stroke={FIG.nerveDark} strokeWidth="4" strokeDasharray="3 4"/>
                <circle cx="-10" cy="118" r="8" fill={i ? FIG.nerveTint : FIG.signalTint} stroke={i ? FIG.nerveDark : FIG.signalText}/>
              </g>
            </g>
            <path d={i ? "M-1 119 L-46 158 V213" : "M-18 118 L-46 158 V213"} fill="none" stroke={FIG.muted} strokeDasharray="3 4"/>
            <rect x="-70" y="214" width="140" height="51" rx="12" fill={FIG.white} stroke={FIG.line}/>
            {[-1, 1].map(side => (
              <rect key={side} x={side < 0 ? -65 : i ? 25 : 10} y="219" width={i ? 40 : 55}
                height="41" rx="9" fill={FIG.soft} stroke={FIG.faint}/>
            ))}
            {[-5, 0, 5].map(x => (
              <path key={x} d={`M${x * 2} 219 Q${i ? x * 2 : x * .5} 239 ${x * 2} 260`}
                fill="none" stroke={FIG.nerveDark} strokeWidth="3"/>
            ))}
          </g>
          <text y="286" fontSize="14" fill={i ? FIG.nerveDark : FIG.signalTextDark}>
            {i ? "More room for nerves" : "Less room for nerves"}
          </text>
        </g>
      ))}
    </>
  );
}

function NerveFiber({ layer }: { layer: string }) {
  return (
    <>
      <path d="M14 150 H366" stroke={FIG.line}/>
      {["Healthy", "Damaged"].map((name, i) => (
        <g key={name} transform={`translate(0 ${i * 150})`}>
          <text x="18" y="26" fontWeight="bold">{i ? "Damaged nerve fiber" : "Healthy nerve fiber"}</text>
          <g opacity={emphasis(layer, name)} className="print:opacity-100">
            <path d="M20 75 H359" stroke={FIG.nerveDark} strokeWidth="5"/>
            {[30, 85, 140, 195, 250, 305].map((x) =>
              i && (x === 140 || x === 250) ? null : (
                <g key={x}>
                  <rect x={x} y="62" width="45" height="26" rx="12" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="1.6"/>
                  <path d={`M${x+7} 75 h31`} stroke={FIG.nerveDark} strokeWidth="3"/>
                </g>
              )
            )}
            {i ? [160, 273].map(x => (
              <path key={x} d={`M${x-15} 64 l8 -10 7 7 5 -24 6 24 7 -8`}
                stroke={FIG.signalText} strokeWidth="3" fill="none"/>
            )) : <path d="M158 45 H222 L214 39 M222 45 L214 51" fill="none" stroke={FIG.nerveDark} strokeWidth="2.5"/>}
            <path d={i ? "M162 82 V103 H19" : "M54 90 V103 H19"} fill="none" stroke={FIG.muted}/>
          </g>
          <text x="18" y="124" fontSize="14" fill={i ? FIG.signalTextDark : FIG.nerveDark}>
            {i ? "Insulation loss and possible extra signals" : "Myelin insulates the nerve fiber"}
          </text>
        </g>
      ))}
    </>
  );
}

function DiscChart({ layer }: { layer: string }) {
  const rows = [
    ["Bulge", 13, null], ["Protrusion", 41, null],
    ["Extrusion", 70, 15], ["Free fragment", 96, 43],
  ] as const;
  return (
    <>
      <text x="12" y="23" fontWeight="bold">Changes on follow-up scans</text>
      <g fontSize="14" fill={FIG.text}>
        <rect x="12" y="38" width="15" height="10" rx="2" fill={FIG.nerveDark}/>
        <text x="33" y="48">Any shrinkage</text>
        <rect x="157" y="38" width="15" height="10" rx="2" fill={FIG.ink}/>
        <text x="178" y="48">Complete disappearance</text>
      </g>
      {[0, 50, 100].map(value => (
        <g key={value} transform={`translate(${125 + 2 * value} 0)`}>
          <path d="M0 78 V256" stroke={FIG.line}/>
          <text y="71" fontSize="13" textAnchor="middle" fill={FIG.textMid}>{value}%</text>
        </g>
      ))}
      {rows.map(([label, shrink, gone], i) => (
        <g key={label} transform={`translate(0 ${82 + 45 * i})`}>
          <text x="12" y="13" fontSize="15" fontWeight="bold">{label}</text>
          <g className="print:opacity-100" opacity={emphasis(layer, "Shrinkage")}>
            <rect x="125" width={2 * shrink} height="15" rx="2" fill={FIG.nerveDark}/>
            <text x={131 + 2 * shrink} y="13" fontSize="15" fontWeight="bold">{shrink}%</text>
          </g>
          <g className="print:opacity-100" opacity={emphasis(layer, "Disappearance")}>
            {gone === null ? <text x="131" y="32" fontSize="13" fill={FIG.textMid}>Not in abstract</text> : (
              <>
                <rect x="125" y="20" width={2 * gone} height="12" rx="2" fill={FIG.ink}/>
                <text x={131 + 2 * gone} y="32" fontSize="14">{gone}%</text>
              </>
            )}
          </g>
        </g>
      ))}
      <text x="12" y="280" fontSize="14" fill={FIG.text}>Complete disappearance is part of shrinkage.</text>
      <text x="12" y="299" fontSize="13" fill={FIG.textMid}>Chiu et al. (2015) · Nonsurgical care</text>
    </>
  );
}

function SymptomMap({ spread = false, hands = false }: { spread?: boolean; hands?: boolean }) {
  return (
    <BodyFront>
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(220 0) scale(-1 1)" : undefined}>
          <path d="M77 418 L68 431 Q66 437 74 438 L87 439 Q94 439 93 431 L92 418 Z"
            strokeWidth="2.5" fill={FIG.signalTint} stroke={FIG.signalText}/>
          {spread && <path d="M85 411 L87 340" strokeWidth="15" stroke={FIG.signalDark} opacity=".75"/>}
          {(hands || spread) && (
            <ellipse cx="46" cy="253" rx="17" ry="20" fill={spread ? FIG.signal : "none"} fillOpacity=".28"
              stroke={FIG.signalText} strokeDasharray={hands ? "5 6" : undefined} strokeWidth="3"/>
          )}
        </g>
      ))}
    </BodyFront>
  );
}

function Distribution({ layer }: { layer: string }) {
  return (
    <>
      <path d="M190 10 V295" stroke={FIG.line}/>
      {["Feet", "Spread"].map((name, i) => (
        <g key={name} transform={`translate(${95 + i * 190} 0)`} textAnchor="middle">
          <text y="22" fontWeight="bold">{i ? "Possible spread" : "Feet first"}</text>
          <g transform="translate(-59.4 29) scale(.54)" opacity={emphasis(layer, name)} className="print:opacity-100">
            <SymptomMap spread={i === 1} />
          </g>
          <text y="291" fontSize="14" fill={FIG.signalTextDark}>{i ? "Lower legs and hands" : "Toes and soles"}</text>
        </g>
      ))}
    </>
  );
}

function Diabetes({ layer }: { layer: string }) {
  return (
    <>
      <g transform="translate(5 9) scale(.6)"><SymptomMap hands/></g>
      <path d="M120 160 H143 V82 H158 M98 268 H149 V246 H162" fill="none" stroke={FIG.muted} strokeDasharray="3 4"/>
      <text x="166" y="25" fontWeight="bold">Hands may follow</text>
      <text x="166" y="46" fontSize="14" fill={FIG.text}>Dashed rings mark a</text>
      <text x="166" y="64" fontSize="14" fill={FIG.text}>possible later pattern.</text>
      <g transform="translate(168 89)" stroke={FIG.muted} strokeWidth="1.5" fill={FIG.white}>
        <path d="M8 40 C4 18 51 16 55 34 C63 59 43 66 48 88 C58 120 19 127 16 103 C13 82 21 77 8 40 Z"/>
        {[[10,12,9],[27,8,6],[40,9,5],[51,13,4],[60,19,4]].map(([x,y,r]) =>
          <circle key={x} cx={x} cy={y} r={r}/>)}
        <g opacity={emphasis(layer,"Burning")} className="print:opacity-100" stroke={FIG.signalText} fill="none">
          <path d="M19 43 L25 31 L31 44 L38 30 L44 42" strokeWidth="3"/>
          <path d="M49 39 H84"/>
        </g>
        <g opacity={emphasis(layer,"Numbness")} className="print:opacity-100" stroke={FIG.nerveDark}>
          <circle cx="33" cy="98" r="12" fill={FIG.nerveGround} strokeDasharray="3 3" strokeWidth="2"/>
          <path d="M46 98 H84"/>
        </g>
      </g>
      <text x="260" y="133" fontWeight="bold" fill={FIG.signalTextDark}>Burning</text>
      <text x="260" y="192" fontWeight="bold" fill={FIG.nerveDark}>Numbness</text>
      <text x="166" y="240" fontWeight="bold">Feet often come first</text>
      <text x="166" y="264" fontSize="14" fill={FIG.text}>Both sensations can occur</text>
      <text x="166" y="283" fontSize="14" fill={FIG.text}>in the same foot.</text>
    </>
  );
}

const drawings = { disc: DiscChart, diabetes: Diabetes, distribution: Distribution, sciatica: SciaticPath, stenosis: Posture, neuropathy: NerveFiber };
export function NervePlate({ kind, layer }: { kind: Kind; layer: string }) {
  const id = useId();
  const Drawing = drawings[kind];
  return (
    <svg viewBox="0 0 380 306" role="img" aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}
      className="block h-full w-full" fontFamily="Arial, sans-serif" fontSize="16" fill={FIG.ink}
      strokeLinecap="round" strokeLinejoin="round">
      <title id={id + "-title"}>{plates[kind].title}</title>
      <desc id={id + "-desc"}>{plates[kind].description}</desc>
      <Drawing layer={layer} />
    </svg>
  );
}

export function NerveGuide({ kind }: { kind: Kind }) {
  const [layer, select] = useState("Overview");
  const { layers } = plates[kind];
  return (
    <>
      <div className="mx-auto rounded-xl bg-slate-50 p-1" style={{ width: "calc(min(100%, 32rem) * var(--diagram-scale, 1))" }}>
        <NervePlate kind={kind} layer={layer} />
      </div>
      <PlateControls<string> layers={layers} layer={layer} select={select} />
      <dl className="sr-only print:not-sr-only">
        {Object.entries(layers).slice(1).map(([name, explanation]) => (
          <div key={name}><dt>{name}</dt>{" "}<dd>{explanation}</dd>{" "}</div>
        ))}
      </dl>
    </>
  );
}
