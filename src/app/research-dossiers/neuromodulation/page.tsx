import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "The Neuromodulation Evidence Landscape",
  description:
    "A source-led research dossier on spinal cord stimulation: placebo-controlled evidence, study limitations, device-specific FDA indications and unanswered questions.",
  path: "/research-dossiers/neuromodulation",
});

const linkClass = "font-semibold text-brand-strong underline underline-offset-4";

const sources = [
  {
    label: "Cochrane review · Spinal cord stimulation for low back pain (2023)",
    detail:
      "Systematic review of 13 trials and 699 participants. Its placebo comparison at six months was based on one 50-participant study; long-term placebo-controlled evidence was absent.",
    href: "https://www.cochrane.org/evidence/CD014789_spinal-cord-stimulation-low-back-pain",
  },
  {
    label: "Hara et al. · JAMA randomized clinical trial (2022)",
    detail:
      "Placebo-controlled crossover trial of burst stimulation in 50 people with chronic radicular pain after lumbar surgery. The primary disability outcome did not differ significantly between burst and placebo periods.",
    href: "https://pubmed.ncbi.nlm.nih.gov/36255427/",
  },
  {
    label: "FDA · Abbott SCS Systems, P010032/S191 (2024)",
    detail:
      "Device-specific FDA supplement describing indications that include selected chronic intractable pain conditions and non-surgical refractory back pain; diabetic peripheral neuropathy is specified for tonic stimulation.",
    href: "https://www.fda.gov/medical-devices/recently-approved-devices/abbott-spinal-cord-stimulation-scs-systems-p010032s191",
  },
  {
    label: "NICE · Technology Appraisal TA159 (2008)",
    detail:
      "A historical health-system recommendation for selected chronic neuropathic pain, including multidisciplinary assessment and a successful stimulation trial. Its publication date matters when interpreting it alongside later evidence.",
    href: "https://www.nice.org.uk/guidance/ta159",
  },
];

export default function NeuromodulationDossierPage() {
  // There is no /research-dossiers index page, so the trail goes through the
  // resource library.
  const trail: ReturnType<typeof breadcrumbTrail> = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Neuromodulation evidence landscape", path: "/research-dossiers/neuromodulation" },
  ];

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />

      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">
          Research dossier 001 · January 2027
        </p>
        <h1 className="editorial-title">The Neuromodulation Evidence Landscape</h1>
        <p className="max-w-3xl text-lg text-body">
          Spinal cord stimulation has a compelling technological story. Its
          evidence story is more complicated: outcomes vary by diagnosis,
          device, stimulation mode, comparator and follow-up period.
        </p>
        <p className="max-w-3xl text-body">
          This dossier uses spinal cord stimulation (SCS) as a case study in
          how to read a fast-moving device category without treating every
          indication or waveform as the same intervention.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            href="/research-dossiers/neuromodulation-evidence-landscape.md"
            download="neuromodulation-evidence-landscape.md"
            className={linkClass}
          >
            Download the dossier
          </a>
          <Link href="/resources" className={linkClass}>Research appraisal tools</Link>
          <Link href="/trial-registry" className={linkClass}>Explore the trial registry</Link>
          <Link href="/collaborate" className={linkClass}>Discuss a research collaboration</Link>
        </div>
      </header>

      <section aria-labelledby="thesis-heading" className="space-y-3 border-y border-line py-6">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">The central thesis</p>
        <h2 id="thesis-heading" className="text-2xl font-semibold tracking-tight text-ink">
          “Does SCS work?” is not a sufficiently precise research question.
        </h2>
        <p className="text-body">
          A useful appraisal must name the pain condition, patient population,
          device and waveform, comparator, outcome and time horizon. A result
          in one selected neuropathic population cannot automatically be
          transferred to non-specific low back pain, another device platform
          or a different stimulation mode.
        </p>
      </section>

      <section aria-labelledby="map-heading" className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">01 · The evidence map</p>
          <h2 id="map-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Three source types, three different jobs
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-line bg-surface p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Systematic synthesis</p>
            <h3 className="text-lg font-semibold text-ink">Cochrane, 2023</h3>
            <p className="text-sm text-body">
              Maps the available low-back-pain trials and rates certainty.
              The review included 13 trials with 699 participants, but the
              placebo-controlled six-month estimate came from one small study.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Placebo-controlled trial</p>
            <h3 className="text-lg font-semibold text-ink">Hara et al., 2022</h3>
            <p className="text-sm text-body">
              Tests burst stimulation against placebo in a defined
              post-surgical radicular-pain population, using disability as
              the primary outcome.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Regulatory record</p>
            <h3 className="text-lg font-semibold text-ink">FDA, 2024</h3>
            <p className="text-sm text-body">
              Defines what a specific device system is authorized to claim.
              An FDA indication is not a head-to-head ranking or proof that
              every SCS system performs identically.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="cochrane-heading" className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">02 · Systematic review</p>
        <h2 id="cochrane-heading" className="text-2xl font-semibold tracking-tight text-ink">
          The low-back-pain evidence has a difficult placebo comparison
        </h2>
        <p className="text-body">
          The 2023 Cochrane review included 13 trials and 699 participants.
          Ten studies had financial ties to manufacturers. At six months,
          the only placebo-controlled evidence came from one crossover trial
          with 50 participants. The review found moderate-certainty evidence
          of no benefit over placebo for pain, function or health-related
          quality of life at that time point.
        </p>
        <p className="text-body">
          The review also found that no included study evaluated long-term
          low-back-pain outcomes at 12 months or more against placebo. In
          studies comparing SCS added to medical management, evidence for
          pain and quality-of-life outcomes was very uncertain, while some
          functional findings were low certainty and affected by substantial
          crossover and risk of bias.
        </p>
        <p className="text-body">
          This is not a universal verdict on every SCS indication. It is a
          specific warning against using evidence from selected populations
          or unblinded comparisons to make broad claims about chronic low
          back pain.
        </p>
        <p><a href="https://www.cochrane.org/evidence/CD014789_spinal-cord-stimulation-low-back-pain" className={linkClass}>Read the Cochrane review</a></p>
      </section>

      <section aria-labelledby="trial-heading" className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">03 · Placebo-controlled trial</p>
        <h2 id="trial-heading" className="text-2xl font-semibold tracking-tight text-ink">
          A defined burst-stimulation trial did not outperform placebo
        </h2>
        <p className="text-body">
          Hara and colleagues studied 50 people with chronic radicular pain
          after lumbar spine surgery in a randomized, placebo-controlled
          crossover trial. Participants underwent two three-month periods
          of burst stimulation and two periods of placebo stimulation in
          randomized order.
        </p>
        <div className="rounded-lg border border-line bg-well p-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Primary outcome · Oswestry Disability Index</p>
          <p className="text-2xl font-semibold tabular-nums text-ink">−1.3 points</p>
          <p className="text-sm text-body">
            Between-period difference in change, burst versus placebo
            (95% CI −3.9 to 1.3; P = .32). The trial prespecified 10 points
            as the minimum clinically important difference.
          </p>
        </div>
        <p className="text-body">
          No prespecified secondary outcome showed a significant difference.
          Nine participants (18%) experienced adverse events and four (8%)
          required surgical revision of the implanted system. The small,
          selected sample and particular burst protocol limit how far the
          result can be generalized to other diagnoses or systems.
        </p>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/36255427/" className={linkClass}>Read the JAMA trial record</a></p>
      </section>

      <section aria-labelledby="regulatory-heading" className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">04 · Regulatory context</p>
        <h2 id="regulatory-heading" className="text-2xl font-semibold tracking-tight text-ink">
          An authorization belongs to a device and an indication
        </h2>
        <p className="text-body">
          The FDA&rsquo;s May 2024 supplement for Abbott&rsquo;s SCS systems describes
          indications that include selected chronic intractable pain
          conditions, including non-surgical refractory back pain in people
          who are not candidates for surgery. The same record specifies
          tonic stimulation for diabetic peripheral neuropathy. These are
          product-specific labeling details, not a blanket endorsement of
          all devices, waveforms or patient populations.
        </p>
        <p className="text-body">
          NICE technology appraisal TA159, published in 2008, recommends
          SCS as an option for selected adults with chronic neuropathic pain
          after at least six months of appropriate conventional management
          and a successful stimulation trial, with assessment by an
          experienced multidisciplinary team. Its age and health-system
          context should remain visible when comparing it with later trials
          and reviews.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href="https://www.fda.gov/medical-devices/recently-approved-devices/abbott-spinal-cord-stimulation-scs-systems-p010032s191" className={linkClass}>FDA device supplement</a>
          <a href="https://www.nice.org.uk/guidance/ta159" className={linkClass}>NICE TA159</a>
        </div>
      </section>

      <section aria-labelledby="questions-heading" className="space-y-4 border-t border-line pt-7">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">05 · What remains unresolved</p>
        <h2 id="questions-heading" className="text-2xl font-semibold tracking-tight text-ink">
          The questions a stronger evidence base should answer
        </h2>
        <ol className="list-decimal space-y-2 pl-6 text-body">
          <li>Which diagnoses and phenotypes show reproducible, patient-important benefit?</li>
          <li>How do waveforms and device systems compare under credible, adequately blinded conditions?</li>
          <li>Do benefits persist beyond the short and medium term?</li>
          <li>How consistently are revision procedures, infections, lead problems and other harms reported?</li>
          <li>Which outcomes matter most to patients: pain intensity, function, sleep, participation, quality of life or medication use?</li>
          <li>How do costs, maintenance, programming and device longevity affect real-world value?</li>
        </ol>
      </section>

      <section aria-labelledby="sources-heading" className="space-y-4">
        <h2 id="sources-heading" className="text-2xl font-semibold tracking-tight text-ink">
          Primary and authoritative sources
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {sources.map((source) => (
            <article key={source.label} className="space-y-2 py-4">
              <h3 className="font-semibold text-ink">
                <a href={source.href} className={linkClass}>{source.label}</a>
              </h3>
              <p className="text-sm text-body">{source.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="collab-heading" className="rounded-lg border border-line bg-well p-5 sm:p-7 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">An open research question</p>
        <h2 id="collab-heading" className="text-2xl font-semibold tracking-tight text-ink">
          Help sharpen the next edition.
        </h2>
        <p className="max-w-3xl text-body">
          We are interested in expert input on trial design, patient
          stratification, device-specific evidence and long-term outcomes.
          Scientific contribution and clinical review remain separate,
          credential-appropriate roles.
        </p>
        <Link href="/collaborate" className={linkClass}>Explore professional collaboration</Link>
      </section>

      <p className="text-xs text-muted">
        Editorial scope: selected sources, not a comprehensive systematic
        review. Evidence and device labeling may change. Last source check:
        January 1, 2027. Educational information only, not individual medical
        advice or a recommendation for or against an implant.
      </p>
    </article>
  );
}
