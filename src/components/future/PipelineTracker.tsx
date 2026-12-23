import ResearchReading from "@/components/ResearchReading";
import Link from "next/link";
import GuideCallout from "@/components/GuideCallout";
import { ORGANIZATION_ID, type JsonLdNode } from "@/lib/schema";
import { Figure, H2, KeyTakeaways, P, anim } from "@/components/science/Figure";
import { NonOpioidPipelineFigure } from "@/components/science/MedicalDiagrams";
import PipelineMatrix from "./PipelineMatrix";
import { SITE } from "@/lib/site";
import {
  CANDIDATES,
  LAST_REVIEWED,
  MODALITY_COLOR,
  PHASE_ORDER,
  candidatesByPhase,
  type Candidate,
  type Modality,
  type Phase,
} from "@/lib/pipeline";
import { FIG } from "@/lib/fig";

const MODALITY_TINT: Record<Modality, { fill: string; text: string }> = {
  "Small molecule": { fill: FIG.nerveTint, text: FIG.nerveDark },
  Biologic: { fill: FIG.indigoTint, text: FIG.indigoText },
  Device: { fill: FIG.cyanTint, text: FIG.cyanText },
  "Gene therapy": { fill: FIG.violetTint, text: FIG.violetText },
};

const PHASE_BADGE: Record<Phase, string> = {
  Approved: "bg-note text-note-ink",
  "Phase 3": "bg-note text-brand-strong",
  "Phase 2": "bg-caution text-caution-ink",
  "Phase 1": "bg-sunken text-body",
  Discontinued: "bg-sunken text-subtle line-through decoration-subtle",
};

const PHASE_GROUP_LABEL: Record<Phase, string> = {
  Approved: "Approved & available",
  "Phase 3": "In Phase 3 (pivotal trials)",
  "Phase 2": "In Phase 2",
  "Phase 1": "Phase 1 and combined Phase 1/2 studies",
  Discontinued: "Halted",
};

function chipLabel(name: string) {
  return name === "Evoke closed-loop SCS" ? "Evoke SCS" : name;
}

/**
 * The pipeline board, computed from lib/pipeline.ts so a quarterly data
 * refresh redraws the art. HTML, not a scaled SVG, so the type stays at
 * reading size. Rows are mechanism types, columns are stages, and the teal
 * rule is FDA approval. Halted candidates sit off the board.
 */
function BoardChip({
  c,
  halted = false,
}: {
  c: Candidate;
  halted?: boolean;
}) {
  const label = [chipLabel(c.name), c.studyStatus].filter(Boolean).join(" · ");
  const ink = MODALITY_TINT[c.modality].text;
  const rule = MODALITY_COLOR[c.modality];

  if (halted) {
    return (
      <span className="inline-flex items-baseline gap-1.5 rounded-md border border-dashed border-slate-300 bg-white px-2 py-1.5 text-[12.5px] font-semibold leading-none tracking-tight text-slate-500">
        {label}
        <span className="text-[11px] font-medium text-slate-500">
          {c.modality.toLowerCase()}
        </span>
      </span>
    );
  }

  if (c.phase === "Approved") {
    return (
      <span
        className="inline-flex rounded-md px-2 py-1.5 text-[12.5px] font-semibold leading-none tracking-tight text-white"
        style={{ backgroundColor: ink }}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-stretch overflow-hidden rounded-md bg-white"
      style={{ boxShadow: `inset 0 0 0 1px ${rule}66` }}
    >
      <span className="w-1 shrink-0" style={{ backgroundColor: rule }} aria-hidden="true" />
      <span
        className="px-2 py-1.5 text-[12.5px] font-semibold leading-none tracking-tight"
        style={{ color: ink }}
      >
        {label}
      </span>
    </span>
  );
}

function LandscapeFigure() {
  const STAGES: Phase[] = ["Phase 1", "Phase 2", "Phase 3", "Approved"];
  const MODALITIES = Object.keys(MODALITY_COLOR) as Modality[];
  const halted = candidatesByPhase("Discontinued");

  return (
    <Figure
      animate
      scrollLabel="Pipeline development stages"
      source={{ label: "Sources and verification method", href: "#method" }}
      caption="The board, drawn live from the tracker data. Each row is a mechanism type and each column a development stage. Approved candidates sit past the teal rule. Halted candidates are set aside below – tanezumab fell at that line."
    >
      <div className="min-w-[43rem]">
        <p
          className="fig-fade mb-3 text-right text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500"
          style={anim(0.05)}
        >
          closer to patients <span aria-hidden="true">→</span>
        </p>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Pain-treatment pipeline. Rows are mechanism types. Columns run from
            Phase 1 to Approved. The teal rule before Approved is FDA approval.
            Halted candidates are listed below the board.
          </caption>
          <thead>
            <tr className="fig-fade" style={anim(0.12)}>
              <th className="w-[7.25rem] pb-3" scope="col">
                <span className="sr-only">Mechanism type</span>
              </th>
              {STAGES.map((stage) => {
                const approved = stage === "Approved";
                const n = candidatesByPhase(stage).length;
                return (
                  <th
                    key={stage}
                    scope="col"
                    className="px-1.5 pb-3 text-center align-bottom"
                    style={
                      approved
                        ? {
                            borderLeft: `2px solid ${FIG.nerveDark}`,
                            backgroundColor: FIG.nerveGround,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: approved ? FIG.nerveDark : FIG.textMid }}
                    >
                      {stage}
                    </span>
                    {approved && (
                      <span
                        className="mt-1 block text-xs font-semibold uppercase tracking-[0.16em]"
                        style={{ color: FIG.nerveDark }}
                      >
                        FDA approval
                      </span>
                    )}
                    <span
                      className="mt-1 block text-[11px] font-medium tabular-nums"
                      style={{ color: FIG.textMid }}
                    >
                      {n}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {MODALITIES.map((m, li) => {
              const edge = `1px solid ${FIG.soft}`;
              const last = li === MODALITIES.length - 1;
              return (
                <tr key={m} className="fig-fade" style={anim(0.18 + li * 0.06)}>
                  <th
                    scope="row"
                    className="pr-3 text-right align-middle text-[12px] font-semibold leading-tight"
                    style={{
                      color: MODALITY_TINT[m].text,
                      borderTop: edge,
                      borderBottom: last ? edge : undefined,
                    }}
                  >
                    <span className="inline-flex items-center justify-end gap-2">
                      <span>{m}</span>
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: MODALITY_COLOR[m] }}
                        aria-hidden="true"
                      />
                    </span>
                  </th>
                  {STAGES.map((stage) => {
                    const cell = CANDIDATES.filter(
                      (c) => c.modality === m && c.phase === stage,
                    );
                    const approved = stage === "Approved";
                    return (
                      <td
                        key={stage}
                        className="px-1.5 py-2.5 text-center align-middle"
                        style={{
                          borderTop: edge,
                          borderBottom: last ? edge : undefined,
                          borderLeft: approved
                            ? `2px solid ${FIG.nerveDark}`
                            : edge,
                          backgroundColor: approved ? FIG.nerveGround : undefined,
                        }}
                      >
                        {cell.length > 0 && (
                          <ul className="flex flex-col items-center gap-1.5">
                            {cell.map((c) => (
                              <li key={c.name}>
                                <BoardChip c={c} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
          {halted.length > 0 && (
            <tbody>
              <tr className="fig-fade" style={anim(0.55)}>
                <th
                  scope="row"
                  className="pt-5 pr-3 text-right align-middle text-[12px] font-semibold text-slate-500"
                >
                  Halted
                </th>
                <td colSpan={4} className="pt-5">
                  <div
                    className="flex flex-wrap items-center gap-2 border-t border-dashed pt-3"
                    style={{ borderColor: FIG.line }}
                  >
                    {halted.map((c) => (
                      <BoardChip key={c.name} c={c} halted />
                    ))}
                  </div>
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
    </Figure>
  );
}
function CandidateCard({ c }: { c: Candidate }) {
  return (
    <li className="overflow-hidden rounded-xl border border-line">
      <div className="flex">
        <span
          aria-hidden="true"
          className="w-1 shrink-0"
          style={{
            backgroundColor:
              c.phase === "Discontinued" ? FIG.line : MODALITY_COLOR[c.modality],
          }}
        />
        <div className="min-w-0 flex-1 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-ink">{c.name}</h3>
          {c.code && (
            <p className="text-sm text-subtle">{c.code}</p>
          )}
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${PHASE_BADGE[c.phase]}`}
        >
          {c.phase}
        </span>
      </div>

      <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
        <div className="flex gap-2">
          <dt className="shrink-0 font-medium text-subtle">Mechanism</dt>
          <dd className="text-body">{c.mechanism}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="shrink-0 font-medium text-subtle">Type</dt>
          <dd className="text-body">{c.modality}</dd>
        </div>
        <div className="flex gap-2 sm:col-span-2">
          <dt className="shrink-0 font-medium text-subtle">For</dt>
          <dd className="text-body">{c.indication}</dd>
        </div>
        <div className="flex gap-2 sm:col-span-2">
          <dt className="shrink-0 font-medium text-subtle">Sponsor</dt>
          <dd className="text-body">{c.sponsor}</dd>
        </div>
      </dl>

      {c.registry && <a href={c.registry.url} className="mt-3 inline-block text-brand-strong underline">{c.registry.label}</a>}
      <p className="mt-3 text-body">{c.why}</p>
      {c.note && <p className="mt-2 text-sm text-subtle">{c.note}</p>}

      {c.access && (
        <div className="mt-4 rounded-lg border border-line bg-surface p-4 text-sm">
          <dl className="space-y-3">
            <div>
              <dt className="font-semibold text-ink">Who was studied?</dt>
              <dd className="mt-1 text-body">{c.access.studied}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">What could affect access?</dt>
              <dd className="mt-1 text-body">{c.access.barriers}</dd>
            </div>
          </dl>
          <a
            href={c.access.source.url}
            className="mt-3 inline-block text-brand underline underline-offset-2"
          >
            {c.access.source.label}
          </a>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <a
          href={c.source.url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          {c.source.label}
        </a>
        <span className="text-subtle">· status checked {c.updated}</span>
      </div>
        </div>
      </div>
    </li>
  );
}

/** Dataset node; emitted in the pipeline article's page-level @graph. */
export function pipelineDataset(): JsonLdNode {
  return {
    "@type": "Dataset",
    "@id": `${SITE.url}/future-of-pain-medicine/pipeline#dataset`,
    name: "Pain Treatment Pipeline Tracker",
    description:
      "A source-cited tracker of drugs and devices in development to treat pain, with mechanism, development phase, sponsor, and lead indication for each candidate.",
    url: `${SITE.url}/future-of-pain-medicine/pipeline`,
    dateModified: LAST_REVIEWED,
    isAccessibleForFree: true,
    license: `${SITE.url}/terms`,
    creator: { "@id": ORGANIZATION_ID },
    keywords: [
      "VX-993",
      "cebranopadol",
      "non-opioid analgesics",
      "pain drug pipeline",
      "NaV1.8 inhibitor",
      "neuromodulation",
      "gene therapy for pain",
      "clinical trials",
    ],
  };
}

export default function PipelineTracker() {
  const activePhases = PHASE_ORDER.filter(
    (p) => candidatesByPhase(p).length > 0,
  );

  return (
    <div>
      <KeyTakeaways
        items={[
          <>
            A candidate in a trial is <strong>not an available treatment</strong>.
          </>,
          <>
            Most investigational drugs <strong>never reach patients</strong>.
          </>,
          <>
            Only entries marked <strong>Approved</strong> are cleared for use,
            and only for the condition on their label.
          </>,
        ]}
      />

      <GuideCallout
        id="research-profiles"
        title="Two trial updates worth a closer look"
        tocLabel="Drug profiles"
        guides={[
          {
            href: "/future-of-pain-medicine/vx-993",
            title: "VX-993 and diabetic nerve pain",
            description: "Why a surgery study ended and what the nerve pain trial measures at week 12.",
          },
          {
            href: "/future-of-pain-medicine/cebranopadol",
            title: "Cebranopadol and the FDA application",
            description: "What two surgical trials found and which safety questions remain.",
          },
        ]}
      />

      <P>
        And because much of this pipeline exists to reduce reliance on opioids:
        if you or someone you love is struggling with opioid or other substance
        use, the SAMHSA National Helpline is free, confidential, and open 24/7
        at <strong>1-800-662-HELP (4357)</strong>.
      </P>

      <Link href="/research-observatory" className="no-print inline-flex min-h-11 items-center text-brand-strong underline">Explore research by condition in the Pain Research Observatory</Link>
      <ResearchReading />
      <H2 id="compare-candidates">Compare candidates</H2>
      <P>
        Search by treatment or company, then check the trial stage.
        To interpret a reported benefit, ask{" "}
        <Link className="text-brand-strong underline" href="/future-of-pain-medicine/reading-clinical-trials#headline">
          how many people improved compared with placebo
        </Link>.
      </P>
      <PipelineMatrix />

      <H2 id="pipeline-stage-board">Development stages</H2>
      <NonOpioidPipelineFigure sources={[
        { label: "FDA trial snapshot: suzetrigine for acute pain", href: "https://www.fda.gov/drugs/drug-trials-snapshots/drug-trials-snapshots-journavx" },
        { label: "Tracker sources and verification method", href: "#method" },
      ]} />
      <LandscapeFigure />

      <p className="mt-3 text-xs text-subtle">
        For substance-use support, contact the SAMHSA National Helpline at{" "}
        <a href="tel:18006624357" className="underline">
          1-800-662-4357
        </a>
        .
      </p>

      {activePhases.map((phase) => {
        const list = candidatesByPhase(phase);
        const headingId = `grp-${phase.replaceAll(" ", "-")}`;
        return (
          <section key={phase} aria-labelledby={headingId}>
            <H2 id={headingId}>
              {PHASE_GROUP_LABEL[phase]}
              <span data-toc-skip className="ml-2 text-base font-normal text-subtle">
                {list.length}
              </span>
            </H2>
            <ul className="mt-5 space-y-4">
              {list.map((c) => (
                <CandidateCard key={c.name} c={c} />
              ))}
            </ul>
          </section>
        );
      })}

      <H2 id="mavatrep">What did mavatrep studies find for knee pain?</H2>
      <P>
        Mavatrep (JNJ-39439335) blocks TRPV1, a receptor involved in sensing
        painful heat. Two early studies illustrate why researchers look at
        safety alongside pain relief. These historical results do not establish
        a current development stage, so mavatrep is separate from the tracker above.
      </P>
      <P>
        <strong>Pain on stairs.</strong> A{" "}
        <a className="text-brand-strong underline" href="https://pubmed.ncbi.nlm.nih.gov/28850367/">phase 1b crossover study</a>{" "}
        randomly assigned 33 people with knee osteoarthritis to different
        treatment sequences. Each person was scheduled to try mavatrep,
        naproxen and placebo in separate periods. Over four hours after
        treatment, stair climbing pain fell more with mavatrep than with
        placebo. This short test cannot tell us how walking would feel months later.
      </P>
      <P>
        <strong>Heat sensitivity.</strong> In that study, 9% of people who
        received mavatrep experienced minor burns. A{" "}
        <a className="text-brand-strong underline" href="https://pubmed.ncbi.nlm.nih.gov/29794306/">separate study of repeated doses</a>{" "}
        also reported minor burns. Reduced sensitivity to heat can make it
        harder to notice when something is hot enough to injure skin.
      </P>
      <P>
        <Link className="text-brand-strong underline" href="/research-observatory/knee-osteoarthritis">
          Compare other knee osteoarthritis trials
        </Link>{" "}to see which activities researchers measured and for how long.
      </P>

      <H2 id="method">How this tracker is maintained</H2>
      <P>
        Every entry is dated and linked to a primary source – a regulator, a
        trial registry, a peer-reviewed journal, or the sponsor&rsquo;s own
        release. Development is fast-moving, so entries are re-checked
        quarterly. Each card is dated with the month its status was last
        checked. The tracker data was last updated on{" "}
        <strong>{formatReviewed(LAST_REVIEWED)}</strong>. For anything you plan
        to act on, confirm the current status on{" "}
        <a
          href="https://clinicaltrials.gov/"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          ClinicalTrials.gov
        </a>{" "}
        and with your care team.
      </P>
      <p className="mt-4 text-sm text-subtle">
        This tracker covers {CANDIDATES.length} notable candidates and is not
        exhaustive – the full pain pipeline runs to hundreds of programs. It
        favors candidates that are late-stage, first-in-class, or otherwise
        signal where the field is heading.
      </p>
    </div>
  );
}

function formatReviewed(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
