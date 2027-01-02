import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "The Pain Medicine Briefing",
  description:
    "A research-led editorial briefing on the science, clinical questions and emerging directions shaping pain medicine. Explore neuromodulation, non-opioid research and precision approaches.",
  path: "/briefing",
});

const linkClass = "font-semibold text-brand-strong underline underline-offset-4";

const linkClass = "font-semibold text-brand-strong underline underline-offset-4";

const lenses = [
  {
    number: "01",
    title: "Neuromodulation",
    question: "What is the signal—and what is the patient-important outcome?",
    body:
      "Electrical stimulation and other neuromodulation approaches are not one interchangeable treatment class. Device, target, patient selection, comparator and outcome all matter. A promising mechanism or a positive study does not establish that every device works for every pain condition.",
    href: "/future-of-pain-medicine",
    action: "Explore the future of pain medicine",
  },
  {
    number: "02",
    title: "Non-opioid therapeutics",
    question: "Can a new mechanism translate into meaningful relief?",
    body:
      "A development pipeline can reveal where researchers are looking, but a trial listing is not proof of benefit or approval. Read the phase, study population, primary endpoint, comparator and status together—and distinguish a sponsor announcement from a registry record or regulatory decision.",
    href: "/future-of-pain-medicine/pipeline",
    action: "Explore the treatment pipeline",
  },
  {
    number: "03",
    title: "Precision pain research",
    question: "Can biology help explain why the same treatment affects people differently?",
    body:
      "Pain is not a single biological process. Research into mechanisms, biomarkers and patient subgroups may help sharpen future treatment questions. The important test is whether a proposed marker or classification improves decisions and outcomes in real clinical settings—not simply whether it correlates with a laboratory measure.",
    href: "/understanding-pain/how-pain-works",
    action: "Revisit how pain works",
  },
];

export default function BriefingPage() {
  const trail = breadcrumbTrail({
    segments: ["briefing"],
    currentLabel: "Research briefing",
  });

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd data={jsonLdGraph(breadcrumbList(trail))} />
      <Breadcrumbs trail={trail} />

      <header className="editorial-header space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">
          Research briefing · Pilot edition
        </p>
        <h1 className="editorial-title">The next era of pain medicine is a set of questions.</h1>
        <p className="max-w-3xl text-lg text-body">
          New devices, drug candidates and biological insights are changing
          the questions researchers can ask. The harder work is deciding what
          the evidence actually tells us—and what remains unknown.
        </p>
        <p className="max-w-3xl text-body">
          This briefing is a guided reading of three areas worth watching.
          It is not a forecast, treatment recommendation or claim that an
          investigational approach is ready for routine care.
        </p>
      </header>

      <section aria-labelledby="editorial-heading" className="space-y-3 border-y border-line py-6">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
          The editorial lens
        </p>
        <h2 id="editorial-heading" className="text-2xl font-semibold tracking-tight text-ink">
          From promising idea to useful evidence
        </h2>
        <p className="text-body">
          Across pain research, the same discipline applies: identify the
          population studied, the intervention actually tested, the comparison
          group, the outcome selected in advance and the duration of follow-up.
          Then ask whether the result is clinically meaningful, reproducible
          and relevant to the people who may eventually use the treatment.
        </p>
        <p className="text-body">
          A biological rationale is a starting point. A trial result is one
          piece of evidence. Regulatory authorization is a separate decision
          tied to a particular product and use.
        </p>
      </section>

      <section aria-labelledby="watch-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-strong">
            Three research frontiers
          </p>
          <h2 id="watch-heading" className="text-2xl font-semibold tracking-tight text-ink">
            What deserves a closer read
          </h2>
        </div>
        <div className="divide-y divide-line">
          {lenses.map((item) => (
            <article key={item.number} className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]">
              <p className="font-mono text-sm text-muted">{item.number}</p>
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                <p className="text-base font-semibold text-brand-strong">{item.question}</p>
                <p className="max-w-3xl text-body">{item.body}</p>
                <Link href={item.href} className={linkClass}>{item.action}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="reading-heading" className="space-y-4 rounded-xl border border-line bg-well p-5 sm:p-7">
        <h2 id="reading-heading" className="text-2xl font-semibold tracking-tight text-ink">
          A short checklist for reading a research claim
        </h2>
        <ol className="list-decimal space-y-2 pl-6 text-body">
          <li><strong>Who was studied?</strong> Check the condition, inclusion criteria and sample size.</li>
          <li><strong>What was compared?</strong> Identify the control, standard care or active comparator.</li>
          <li><strong>What was measured?</strong> Separate the primary endpoint from exploratory outcomes.</li>
          <li><strong>How durable was the result?</strong> Look at follow-up, missing data and adverse events.</li>
          <li><strong>What is the status?</strong> Distinguish early research, completed trials, published evidence and approved indications.</li>
        </ol>
        <p className="text-sm text-muted">
          The <Link href="/research-observatory" className={linkClass}>Research Observatory</Link>{" "}
          provides a place to inspect selected study records and follow source updates.
        </p>
      </section>

      <section aria-labelledby="next-heading" className="grid gap-5 border-t border-line pt-7 md:grid-cols-2">
        <div className="space-y-2">
          <h2 id="next-heading" className="text-xl font-semibold text-ink">Go deeper into the evidence</h2>
          <p className="text-body">
            Follow the underlying research profiles and registry records.
            Study status can change; always check the linked source for its
            latest record and read the publication where available.
          </p>
          <Link href="/research-observatory" className={linkClass}>Open the Research Observatory</Link>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-ink">Contribute expertise</h2>
          <p className="text-body">
            We welcome scoped scientific and educational collaboration.
            Clinical review remains a separate, credential-verified process.
          </p>
          <Link href="/collaborate" className={linkClass}>Explore professional collaboration</Link>
        </div>
      </section>

      <p className="text-sm text-muted">
        Editorial note: this is a pilot edition establishing the briefing
        format. It does not imply a recurring publication schedule or an
        external editorial board. Research summaries are educational and are
        not individual medical advice.
      </p>
    </article>
  );
}
