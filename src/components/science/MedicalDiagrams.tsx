import { MedicalFigure } from "./MedicalFigure";
import type { FigureSource } from "./Figure";

const MARKS = {
  tissue: "M4 13h5l3-8 4 14 3-6h5",
  nerve: "M4 19h7l5-14m0 0 2 8h6m-8-8h7",
  processing: "M8 9a7 7 0 1 1 0 10m3-8a4 4 0 1 1 0 6m3-3h.1",
  gate: "M5 6v16m18-16v16M5 14h18m-11-4 4 4-4 4",
  early: "M7 6h14M7 14h9M7 22h5",
  later: "M7 6h14M7 14h14M7 22h9",
  review: "M7 5h14v18H7zm3 9 3 3 5-6",
} as const;

type Row = {
  name: string;
  lines: readonly string[];
  examples?: string;
  mark: keyof typeof MARKS;
  tone?: "nociceptive" | "neuropathic" | "nociplastic" | "interventional" | "study" | "review";
};

function Plate({
  title,
  caption,
  sources,
  rows,
  sequence = false,
}: {
  title: string;
  caption: string;
  sources: readonly FigureSource[];
  rows: readonly Row[];
  sequence?: boolean;
}) {
  const List = sequence ? "ol" : "ul";
  return (
    <MedicalFigure
      title={title}
      description={rows.map(({ name, lines }) => `${name}. ${lines.join(" ")}`).join(" ")}
      caption={caption}
      sources={sources}
      transcript={
        <List className={`space-y-2 ps-6 ${sequence ? "list-decimal" : "list-disc"}`}>
          {rows.map(({ name, lines, examples }) => (
            <li key={name}><strong>{name}.</strong> {lines.join(" ")}{examples && ` Examples: ${examples}.`}</li>
          ))}
        </List>
      }
      media={{
        kind: "svg",
        viewBox: `0 0 300 ${rows.length * 94}`,
        children: rows.map(({ name, lines, mark, tone }, index) => (
          <g key={name} transform={`translate(0 ${index * 94})`} data-graphic-tone={tone}>
            {sequence && index < rows.length - 1 && (
              <path className="medical-rule" d="M23 55v43m-4-6 4 6 4-6" />
            )}
            <rect className="medical-medallion" x="4" y="12" width="38" height="42" rx="5" />
            <path className="medical-mark" transform="translate(9 19)" d={MARKS[mark]} />
            <text className="medical-label" x="56" y="27">{sequence ? `${index + 1}. ` : ""}{name}</text>
            {lines.map((line, lineIndex) => (
              <text key={line} className="medical-detail" x="56" y={51 + lineIndex * 20}>{line}</text>
            ))}
          </g>
        )),
      }}
    />
  );
}

export function PainSignalingFigure() {
  return (
    <Plate
      title="Peripheral-to-central pain signaling pathway"
      caption="A simplified pathway from detection in the tissues to processing in the brain."
      sources={[{ label: "Source: gate control review", href: "#refs-heading" }]}
      sequence
      rows={[
        { name: "Nociceptors", lines: ["Detect a possible threat."], mark: "tissue", tone: "nociceptive" },
        { name: "Peripheral nerve", lines: ["Carries the signal to the", "spinal cord."], mark: "nerve" },
        { name: "Spinal gate", lines: ["Filters the signal."], mark: "gate" },
        { name: "Brain", lines: ["Builds the experience of pain."], mark: "processing" },
      ]}
    />
  );
}

export function PainMechanismsFigure() {
  return (
    <Plate
      title="The three mechanism-based types of pain"
      caption="Pain mechanisms can overlap. The three categories describe how pain arises."
      sources={[{ label: "Sources: pain terminology and mechanism references", href: "#refs-heading" }]}
      rows={[
        { name: "Nociceptive", lines: ["Actual or threatened harm", "to non-neural tissue."], mark: "tissue", tone: "nociceptive", examples: "sprains, arthritis, and cuts" },
        { name: "Neuropathic", lines: ["A lesion or disease of the", "somatosensory system."], mark: "nerve", tone: "neuropathic", examples: "sciatica and diabetic neuropathy" },
        { name: "Nociplastic", lines: ["Altered nociception without", "clear tissue or nerve damage."], mark: "processing", tone: "nociplastic", examples: "fibromyalgia and some widespread pain" },
      ]}
    />
  );
}

export function NonOpioidPipelineFigure({ sources }: { sources: readonly FigureSource[] }) {
  return (
    <Plate
      title="Non-opioid and Nav1.8 development stages"
      caption="NaV1.8 programs can be at different stages for different indications. For example, the FDA approved suzetrigine for moderate-to-severe acute pain. A trial can stop at any stage, and approval applies to the indication on the label."
      sources={sources}
      sequence
      rows={[
        { name: "Phase 1", lines: ["First-in-human studies."], mark: "early", tone: "study" },
        { name: "Phase 2", lines: ["Further clinical study."], mark: "later", tone: "study" },
        { name: "Phase 3", lines: ["Pivotal trials."], mark: "later", tone: "study" },
        { name: "FDA approval", lines: ["Approval for a specific", "indication."], mark: "review", tone: "review" },
      ]}
    />
  );
}
