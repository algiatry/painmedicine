import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Professional Research Resources",
  description:
    "Download practical research appraisal worksheets, clinical-trial registry reading notes and an evidence briefing template for pain medicine researchers and clinicians.",
  path: "/resources",
});

const resources = [
  {
    number: "01",
    title: "Research claim appraisal",
    format: "Markdown worksheet · editable",
    description:
      "A structured worksheet for tracing a claim to its source, checking study design and population, distinguishing statistical from clinical importance, and recording uncertainty.",
    href: "/resources/research-claim-appraisal.md",
    filename: "research-claim-appraisal.md",
  },
  {
    number: "02",
    title: "Reading a clinical-trial record",
    format: "Markdown field guide · editable",
    description:
      "A practical guide to registry identifiers, recruitment status, phase, arms, outcomes, dates, results posting and the limits of registry data.",
    href: "/resources/clinical-trial-record-field-guide.md",
    filename: "clinical-trial-record-field-guide.md",
  },
  {
    number: "03",
    title: "Evidence briefing template",
    format: "Markdown template · editable",
    description:
      "A reusable outline for turning a research question into a concise, balanced dossier with source provenance, limitations and a clear separation between evidence and interpretation.",
    href: "/resources/evidence-brief-template.md",
    filename: "evidence-brief-template.md",
  },
  {
    number: "04",
    title: "Neuromodulation trial registry methodology",
    format: "Markdown methodology · editable",
    description:
      "Explains the ClinicalTrials.gov discovery strategy, inclusion rules, editorial classifications, data freshness and safeguards against over-interpreting registry records.",
    href: "/resources/neuromodulation-trial-registry-methodology.md",
    filename: "neuromodulation-trial-registry-methodology.md",
  },
  {
    number: "05",
    title: "Trial-to-publication linkage methodology",
    format: "Markdown methodology · editable",
    description:
      "Defines how registry-listed citations are linked, how results-reference flags are represented, and why those relationships are not independent publication verification.",
    href: "/resources/trial-publication-linkage-methodology.md",
    filename: "trial-publication-linkage-methodology.md",
  },
  {
    number: "06",
    title: "Neuromodulation research change ledger methodology",
    format: "Markdown methodology · editable",
    description: "Defines the snapshot baseline, observed-change event model, retained fields and limits of a project-maintained ClinicalTrials.gov archive.",
    href: "/resources/neuromodulation-change-ledger-methodology.md",
    filename: "neuromodulation-change-ledger-methodology.md",
  },
  {
    number: "07",
    title: "Neuromodulation update briefing methodology",
    format: "Markdown methodology · editable",
    description: "Explains how the registry change archive is summarized, what counts are displayed and why observed changes are not clinical conclusions.",
    href: "/resources/neuromodulation-update-briefing-methodology.md",
    filename: "neuromodulation-update-briefing-methodology.md",
  },
  {
    number: "08",
    title: "Professional collaboration inquiry",
    format: "One-page outline · editable",
    description:
      "A concise prompt sheet for introducing your expertise, suggesting a project and making the first conversation specific without preparing a formal proposal.",
    href: "/resources/collaboration-inquiry-brief.md",
    filename: "collaboration-inquiry-brief.md",
  },
];

export default function ResourcesPage() {
  const trail = breadcrumbTrail({
    segments: ["resources"],
    currentLabel: "Professional resources",
  });

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />

      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">
          Professional library · Working documents
        </p>
        <h1 className="editorial-title">Useful tools for careful readers of pain research.</h1>
        <p className="max-w-3xl text-lg text-body">
          A small collection of editable worksheets for clinicians, researchers,
          educators and scientific contributors. Each resource is designed to
          make evidence appraisal and source tracing more transparent.
        </p>
        <p className="max-w-3xl text-body">
          These are working templates, not clinical guidelines, validated
          assessment instruments or substitutes for specialist methods training.
          Adapt them to the question and study design in front of you.
        </p>
      </header>

      <section aria-labelledby="library-heading" className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
            The resource shelf
          </p>
          <h2 id="library-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Download and adapt
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {resources.map((resource) => (
            <article key={resource.number} className="grid gap-4 py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:items-start">
              <p className="font-mono text-sm text-muted">{resource.number}</p>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-ink">{resource.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{resource.format}</p>
                <p className="max-w-3xl text-body">{resource.description}</p>
              </div>
              <a
                href={resource.href}
                download={resource.filename}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-line px-4 py-2 font-semibold text-brand-strong underline underline-offset-4 hover:bg-surface"
              >
                Download file
              </a>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="use-heading" className="space-y-4 rounded-xl border border-line bg-well p-5 sm:p-7">
        <h2 id="use-heading" className="text-2xl font-semibold tracking-tight text-ink">
          A shared standard for every resource
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-body">
          <li>Record the source and the date you accessed it.</li>
          <li>Separate what the source reports from your interpretation.</li>
          <li>Preserve uncertainty, missing data and conflicting findings.</li>
          <li>Do not infer clinical recommendations from a single study or registry entry.</li>
          <li>Disclose relevant interests and document who prepared or reviewed the work.</li>
        </ul>
      </section>

      <section aria-labelledby="collaborate-heading" className="grid gap-5 border-t border-line pt-7 md:grid-cols-2">
        <div className="space-y-2">
          <h2 id="collaborate-heading" className="text-xl font-semibold text-ink">Have a better tool to contribute?</h2>
          <p className="text-body">
            We are interested in well-scoped educational resources and
            reproducible research workflows. Contributions are credited only
            with permission and are not represented as clinical review unless
            the separate verification process is completed.
          </p>
          <Link href="/collaborate" className="font-semibold text-brand-strong underline underline-offset-4">
            Explore professional collaboration
          </Link>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">Follow the research</h2>
          <p className="text-body">
            Use the site&rsquo;s Research Observatory to explore selected records
            and the briefing for a wider editorial view of emerging questions.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/research-observatory" className="font-semibold text-brand-strong underline underline-offset-4">Research Observatory</Link>
            <Link href="/briefing" className="font-semibold text-brand-strong underline underline-offset-4">The briefing</Link>
          </div>
        </div>
      </section>

      <p className="text-sm text-muted">
        Version 1.0 · January 2027. The files are editable plain-text Markdown
        documents so teams can adapt them without proprietary software.
      </p>
    </article>
  );
}
