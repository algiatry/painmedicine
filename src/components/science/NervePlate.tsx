"use client";

import { useId, useState } from "react";
import { FIG } from "@/lib/fig";
import { engraving as ink, Hatching, Leader, NerveTrace } from "../anatomy/Engraving";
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
          <g stroke={ink.contour} strokeWidth="1.2" fill={ink.paper}>
            <path d="M104 94 Q108 141 100 185 L110 200 L120 185 Q112 141 116 94" fill={ink.shade}/>
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} transform={`translate(110 ${98 + 9 * i}) scale(${.8 + i * .045} 1)`}
                d="M-6 -3 Q0 -1 6 -3 L7 2 L2 3 L0 5 L-2 3 L-7 2Z"/>
            ))}
          </g>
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
          strokeWidth="3.5" strokeDasharray="5 7" opacity={emphasis(layer,"Pain")} className="print:opacity-100"/>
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
            <g stroke={ink.edge} strokeWidth="1.65" fill={ink.paper}>
              <path d="M-14 134 Q-16 145 -8 163 C-15 175 -7 182 -9 198
                L17 198 Q20 196 12 193 L2 189 L6 163 Q12 142 10 134Z"/>
              <path d="M-9 142 Q-6 155 -4 163 Q-9 172 -5 183 M-2 167 L-4 187
                M1 157 Q7 161 3 165" stroke={ink.contour} strokeWidth="1" fill="none"/>
              <g transform={i ? "rotate(32 0 133)" : undefined}>
                <path d="M-14 141 Q-22 136 -15 119 Q-10 105 -17 86
                  Q-21 70 -8 64 L-6 54 H6 V64 Q23 78 14 98
                  Q12 111 15 120 L10 136 Q1 142 -14 141Z"/>
                <path d="M-6 58 C-20 43 -8 30 6 36 Q14 38 13 47
                  L17 51 L14 52 L12 59 L4 59 L2 62"/>
                <path d="M8 46 h4 M-3 48 q-5 -3 -2 4 M-11 70 Q4 61 11 79
                  M-13 130 Q-6 124 3 129" stroke={ink.contour} strokeWidth="1" fill="none"/>
                <path d={i ? "M-5 79 Q-4 72 3 74 L16 97 L35 111 Q40 119 33 118 L10 103Z"
                  : "M-4 79 Q-4 70 4 74 L8 102 L15 131 L12 138 L8 131 L0 104Z"} fill={ink.shade}/>
                <path d="M-12 77 Q-6 100 -11 124" fill="none" stroke={FIG.nerveDark}
                  strokeWidth="3.5" strokeDasharray="2 4"/>
                <circle cx="-10" cy="118" r="7" fill={i ? FIG.nerveTint : FIG.signalTint}
                  stroke={i ? FIG.nerveDark : FIG.signalText}/>
              </g>
            </g>
            <path d={i ? "M-6 120 L-46 158 V213" : "M-18 118 L-46 158 V213"} fill="none" stroke={FIG.muted} strokeDasharray="3 4"/>
            <rect x="-70" y="214" width="140" height="51" rx="9" fill={ink.paper} stroke={ink.light}/>
            {[-1, 1].map(side => (
              <g key={side} transform={`translate(${side * (i ? 24 : 9)} 239) scale(${side} 1)`}>
                <path d="M7 -20 H39 Q33 -8 40 0 Q33 9 39 20 H7 Q-4 4 7 -20Z"
                  fill={ink.shade} stroke={ink.edge} strokeWidth="1.3"/>
                <path d="M10 -16 Q1 0 10 16 M15 -16 Q7 0 15 16" fill="none" stroke={ink.contour}/>
                <Hatching x={17} y={-12} width={15} height={24}/>
              </g>
            ))}
            {[-5, 0, 5].map(x => (
              <NerveTrace key={x} d={`M${x * 2} 219 Q${i ? x * 2 : x * .5} 239 ${x * 2} 260`} width={3}/>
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
            <NerveTrace d="M20 75 H359" width={5}/>
            {[30, 85, 140, 195, 250, 305].map((x) =>
              i && (x === 140 || x === 250) ? null : (
                <g key={x} transform={`translate(${x} 75)`}>
                  <path d="M5 -12 Q22 -15 40 -12 C47 -10 47 10 40 12
                    Q22 15 5 12 C-2 10 -2 -10 5 -12Z"
                    fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeWidth="1.6"/>
                  <path d="M5 3 Q21 6 40 3 L39 11 Q21 14 5 11Z" fill={FIG.nerveTint}/>
                  <path d="M5 -8 Q23 -11 40 -8 M5 8 Q22 11 40 8" fill="none" stroke={FIG.nerve}/>
                  <ellipse cx="39" rx="5.5" ry="11.5" fill={FIG.nerveTint} stroke={FIG.nerveDark}/>
                  <ellipse cx="39" rx="3" ry="7.5" fill={ink.paper} stroke={FIG.nerve}/>
                  <path d="M0 0 H45" stroke={FIG.nerveDark} strokeWidth="3"/>
                </g>
              )
            )}
            {i ? [160, 273].map(x => (
              <path key={x} d={`M${x-15} 64 l8 -10 7 7 5 -24 6 24 7 -8`}
                stroke={FIG.signalText} strokeWidth="3" fill="none"/>
            )) : <path d="M158 45 H222 L214 39 M222 45 L214 51" fill="none" stroke={FIG.nerveDark} strokeWidth="2.5"/>}
            <Leader d={i ? "M162 82 V103 H19" : "M54 90 V103 H19"} tone={i ? "pain" : "nerve"}/>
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
        <Hatching x={159} y={39} width={11} height={8} color={ink.paper}/>
        <text x="178" y="48">Complete disappearance</text>
      </g>
      {[0, 50, 100].map(value => (
        <g key={value} transform={`translate(${125 + 2 * value} 0)`}>
          <path d={value === 50 ? "M0 76 V82 M0 118 V126 M0 163 V171 M0 208 V216 M0 253 V261" : "M0 78 V256"} stroke={ink.light} strokeDasharray={value ? "2 4" : undefined}/>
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
                <Hatching x={127} y={21} width={2 * gone - 4} height={10} color={ink.paper}/>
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
          {spread && (
            <g>
              <path d="M78 418 C82 389 69 367 77 338 Q88 333 99 338 C103 365 91 389 92 418Z"
                fill={FIG.signal} fillOpacity=".32" stroke={FIG.signalText} strokeWidth="1.8"/>
              <path d="M77 353 l20 -8 M77 366 l20 -8 M79 378 l16 -7 M80 390 l12 -5 M80 401 l11 -5 M80 412 l11 -5"
                fill="none" stroke={FIG.signalText} strokeWidth="1.7"/>
            </g>
          )}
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
      <g transform="translate(168 89)" stroke={ink.edge} strokeWidth="1.5" fill={ink.paper}>
        <path d="M8 40 C4 18 51 16 55 34 C63 59 43 66 48 88 C58 120 19 127 16 103 C13 82 21 77 8 40 Z"/>
        <path d="M11 44 Q25 78 19 97 Q20 111 32 113 Q24 99 30 78 Q34 60 11 44Z"
          stroke="none" fill={ink.shade}/>
        <path d="M14 32 Q21 24 31 28 M15 46 Q33 56 51 46 M19 55 Q30 61 28 75
          M46 55 Q36 72 44 84 M20 86 Q31 78 42 85 M20 108 Q28 117 41 111"
          stroke={ink.contour} strokeWidth="1" fill="none"/>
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
    <svg viewBox="0 0 380 306" role="img" data-clinical-plate="" aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}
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
