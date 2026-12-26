import TrialOutcomes from "@/components/TrialOutcomes";
import ResearchProfileLink from "@/components/ResearchProfileLink";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ReviewByline, { formatDate } from "@/components/ReviewByline";
import { pageMetadata } from "@/lib/metadata";
import { observatory } from "@/lib/observatory";
import { registryLabel, researchTopics, studySource, studyTitle, trialNodes } from "@/lib/researchTopics";
import { medicalPageGraph } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return researchTopics.map(({ slug }) => ({ topic: slug }));
}

type Props = { params: Promise<{ topic: string }> };

async function getTopic({ params }: Props) {
  const { topic } = await params;
  return researchTopics.find(item => item.slug === topic) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return pageMetadata(await getTopic(props));
}

const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";

export default async function ResearchPage(props: Props) {
  const page = await getTopic(props);
  const trail = breadcrumbTrail({ segments: [observatory.slug, page.slug], currentLabel: page.topic.name });
  const posted = page.studies.filter(study => study.hasResults).length;
  return (
    <article className="editorial-shell space-y-7 wrap-anywhere">
      <JsonLd data={medicalPageGraph(
        { ...page, citations: page.studies.map(study => ({ title: registryLabel(study), url: studySource(study).url })) },
        { trail, entities: trialNodes(page) },
      )} />
      <Breadcrumbs trail={trail} />
      <header className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <h1 className="editorial-title min-w-0 flex-1">{page.title}</h1>
      </header>
      <ReviewByline referencesHref="#study-records" status={page.status} lastUpdated={page.lastUpdated} />
      <p className="editorial-reading">{page.context}</p>
      <div className="rounded-xl bg-note p-5">
        <h2 className="text-xl font-semibold text-ink">How to read these records</h2>
        <p className="mt-2">Each status reflects the registry update shown. Enrollment may have changed since then.
          A completed study alone cannot establish benefit or FDA approval. Each question describes a planned measure.</p>
        <p className="my-3"><strong>{posted} of {page.studies.length} records had results posted</strong> on ClinicalTrials.gov when we checked on {formatDate(page.lastUpdated)}. Researchers may also publish findings elsewhere.</p>
        <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials">How to read a trial result →</Link>
      </div>
      <div id="study-records" className="scroll-mt-28 grid gap-5 md:grid-cols-2">
        {page.studies.map(study => {
          const source = studySource(study);
          return (
            <section id={study.id} key={study.id} className="scroll-mt-28 target:ring-2 target:ring-brand flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
              <p className="font-semibold text-brand-strong">Phase {study.phase} · {study.status} as of {formatDate(study.posted)}</p>
              <h2 className="text-2xl font-bold text-ink">{studyTitle(study)}</h2>
              <p className="text-muted">{study.hasResults ? "Results posted on ClinicalTrials.gov" : "No results posted in this registry record"}</p>
              <p>{study.question}</p>
              {study.outcomes && <TrialOutcomes study={study} />}
              <dl className="mt-auto border-t border-line pt-3 text-sm">
                {[
                  ["Study started", study.started],
                  ["Study completed", study.completed],
                  ["Registry updated", study.posted],
                ].map(([label, date]) => date && (
                  <div key={label} className="flex flex-wrap justify-between gap-x-3 py-1">
                    <dt>{label}</dt><dd><time dateTime={date}>{formatDate(date)}</time></dd>
                  </div>
                ))}
              </dl>
              <ResearchProfileLink name={study.name} />
              <a className={link} href={source.url} rel="noreferrer">{registryLabel(study)}</a>
            </section>
          );
        })}
      </div>
      {page.slug === "migraine" && (
        <section className="space-y-3 rounded-xl border border-line p-5">
          <h2 className="text-xl font-bold text-ink">What do these differences mean?</h2>
          <p>About 10 more people in every 100 were pain-free at two hours with rimegepant than with placebo. The two symptom measures can count the same person, so adding them would be misleading.</p>
          <p>In the prevention trial, both groups had fewer migraine days. The extra reduction averaged less than one day per month. Some people may experience more relief and others less. These group averages cannot predict an individual response.</p>
          <p>Why did some people improve with placebo? Read about the <Link href="/understanding-pain/the-placebo-effect#placebo-vs-placebo-effect" className="font-semibold text-brand-strong underline">difference between a placebo response and a placebo effect</Link>.</p>
          <p>Both registry records list Pfizer as sponsor. Discuss side effects, possible interactions and what improvement would matter to you with a clinician. <a className={link} href="https://labeling.pfizer.com/ShowLabeling.aspx?id=19036" rel="noreferrer">Read the US prescribing information</a></p>
        </section>
      )}
      <nav aria-label="Continue reading" className="flex flex-col items-start">
        {page.slug === "knee-osteoarthritis" && (
          <Link className={link} href="/future-of-pain-medicine/pipeline#mavatrep">Read about pain relief and burn risk in early mavatrep studies</Link>
        )}
        <Link className={link} href={page.topic.guide}>Read the patient guide for {page.topic.name.toLowerCase()}</Link>
        <Link className={link} href="/future-of-pain-medicine/pipeline">Compare development stages in the tracker</Link>
        <Link className={link} href="/research-observatory#methods">How we check sources</Link>
        <Link className={link} href="/research-observatory#archive">Read dated research announcements</Link>
      </nav>
    </article>
  );
}
