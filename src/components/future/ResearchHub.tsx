import Image from "next/image";
import Link from "next/link";
import type { Hub } from "@/lib/hubs";
import { candidatesByPhase, LAST_REVIEWED, PHASE_ORDER, type Candidate } from "@/lib/pipeline";
import ReadingControls from "../ReadingControls";
import ReviewByline, { formatDate } from "../ReviewByline";
import { DevelopmentStages, ResearchFilter } from "./ResearchControls";
import TreatmentAccess from "./TreatmentAccess";

const tracker = "/future-of-pain-medicine/pipeline";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const heading = "mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl";
const kicker = "mb-3 text-xs font-bold uppercase tracking-widest text-brand-strong";
const dark = "bg-evergreen text-white forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]";

const headlines = [
  ["Was it tested in people?", "Check whether the finding comes from a laboratory, an animal study or a human trial. Who took part, and how similar was their condition to yours?"],
  ["What actually improved?", "Look for the size and duration of the benefit, what the treatment was compared with and how many people stopped because of side effects."],
  ["Is the claim supported?", "Look beyond testimonials. Ask for the published results, who funded the study and what questions remain open."],
  ["Could I join a clinical trial?", "Check the listing’s eligibility criteria and recruiting locations. Ask the study team about possible harms, alternatives, travel and costs."],
];

function ResearchEntry({ entry }: { entry: Candidate }) {
  const { phase, name, indication, modality, mechanism, updated, source, access } = entry;
  const color = phase === "Approved" ? "bg-teal-100 text-teal-900"
    : phase === "Discontinued" ? "bg-stone-200 text-stone-900" : "bg-blue-100 text-blue-900";
  return (
    <details className="group border-b border-line">
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-2 py-4 hover:underline md:grid-cols-[9rem_1fr_1.5fr_auto]">
        <span className={`w-fit rounded-full px-3 py-1 text-base font-semibold ${color}`}>{phase}</span>
        <strong className="col-start-1 text-ink md:col-auto">{name}{entry.studyStatus && <span className="block text-sm">{entry.studyStatus}</span>}</strong>
        <span className="col-start-1 md:col-auto">{indication}</span>
        <span aria-hidden="true" className="col-start-2 row-start-1 text-2xl text-brand-strong group-open:rotate-45 md:col-start-4">+</span>
      </summary>
      <div className="space-y-2 rounded-xl bg-note p-5 wrap-anywhere">
        {entry.registry && <a className={link} href={entry.registry.url}>{entry.registry.label}</a>}
        <p>{modality} · {mechanism}</p>
        {access && (
          <>
            <h3 className="font-semibold">Who was studied?</h3>
            <p>{access.studied}</p>
            <h3 className="font-semibold">What could affect access?</h3>
            <p>{access.barriers}</p>
            <a className={link} href={access.source.url}>{access.source.label}</a>
          </>
        )}
        <p>Status checked <time dateTime={updated}>{updated}</time></p>
        <p><a href={source.url} rel="nofollow" className={link}>{source.label}</a></p>
        <Link className={link} href={`${tracker}#grp-${phase.replaceAll(" ", "-")}`}>See {name} in the full tracker</Link>
      </div>
    </details>
  );
}

export default function ResearchHub({ hub }: { hub: Hub }) {
  const groups = PHASE_ORDER.map((phase) => {
    const entries = candidatesByPhase(phase);
    return {
      phase,
      count: entries.length,
      records: entries.map((entry) => <ResearchEntry key={entry.name} entry={entry} />),
    };
  }).filter(({ count }) => count > 0);

  return (
    <article className="text-[length:var(--editorial-reading-size)] text-body wrap-anywhere">
      <header className={dark}>
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-4 py-8 sm:px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <nav aria-label="Breadcrumb" className="text-base">
              <Link href="/" className="underline">Home</Link> / <span aria-current="page">Future of pain medicine</span>
            </nav>
            <h1 className="text-[clamp(2.8rem,6vw,5rem)] leading-none font-semibold tracking-tight">
              What’s on <span className="block text-sunlight forced-colors:text-[CanvasText]">the horizon?</span>
            </h1>
            {hub.intro.map((text) => <p key={text}>{text}</p>)}
            <div className="flex flex-wrap gap-3 font-semibold">
              <a href="#research-snapshot" className="rounded-lg bg-[#ffcf8b] px-4 py-3 text-evergreen hover:underline">Explore the pipeline</a>
              <a href="#stages" className="rounded-lg border px-4 py-3 hover:underline">How trials work</a>
              <Link href="/research-observatory" className="rounded-lg border px-4 py-3 hover:underline">Pain Research Observatory</Link>
            </div>
            <ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />
          </div>
          <Image unoptimized loading="eager" src="/clinical/research.webp" alt="" width={760} height={504} className="mx-auto w-full max-w-lg rounded-lg" />
        </div>
      </header>
      <p className="bg-note px-4 py-3 text-center">Looking for care today? <Link href="/treatments" className={link}>Compare treatment options</Link></p>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6">
        <ReadingControls />
        <section id="stages" className="scroll-mt-24">
          <p className={kicker}>Research explained</p>
          <h2 className={heading}>From discovery to patient care</h2>
          <p>Follow a typical drug development pathway. Research can stop at any stage. Devices can follow different routes.</p>
          <DevelopmentStages />
          <Link href="/future-of-pain-medicine/reading-clinical-trials" className={link}>Try a sample trial and interpret the results →</Link>
        </section>
        <section id="research-snapshot" className="scroll-mt-24">
          <p className={kicker}>Research snapshot · <time dateTime={LAST_REVIEWED}>{formatDate(LAST_REVIEWED)}</time></p>
          <h2 className={heading}>Where treatments stand</h2>
          <p>These examples reflect the tracker on the date shown. A trial phase doesn’t tell you whether a study is recruiting or whether a treatment will work for you. Approval applies to a specific use.</p>
          <Link href={`${tracker}#method`} className={link}>How entries are selected</Link>
          <ResearchFilter groups={groups} />
          <p className="mt-4 text-base text-muted">Sources include trial records and company announcements. Confirm current status with the FDA or ClinicalTrials.gov.</p>
        </section>
        <section>
          <p className={kicker}>Illustrated research library</p>
          <h2 className={heading} id="future-of-pain-medicine-coverage">Explore the science</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {hub.planned.map(({ title, href, blurb }) => href && (
              <Link key={href} href={href} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface hover:border-brand lg:col-span-2 lg:nth-last-[-n+2]:col-span-3">
                <h3 className="px-5 pt-5 text-2xl font-semibold text-ink group-hover:underline">{title}</h3>
                <p className="flex-1 px-5 py-3">{blurb}</p>
                <span className="px-5 pb-5 font-semibold text-brand-strong">Read guide →</span>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="treatment-availability" className="mt-8">
          <h2 id="treatment-availability" className="text-2xl font-bold tracking-tight text-ink">
            What’s available now, and what’s still in trials?
          </h2>
          <ul className="mt-4 space-y-3 text-body">
            <li>
              <Link href="/treatments" className="font-medium text-brand underline underline-offset-2">
                Explore pain treatments available today
              </Link>
              {" "}for an overview of medicines, procedures, and physical and behavioral therapies.
            </li>
            <li>
              <Link href="/future-of-pain-medicine/pipeline" className="font-medium text-brand underline underline-offset-2">
                See treatments in development
              </Link>
              {" "}and check the status of selected drugs and devices. For approved treatments,
              check which conditions the approval covers.
            </li>
          </ul>
        </section>
        <TreatmentAccess />
        <section className={`${dark} rounded-2xl p-5 sm:p-8`}>
          <h2 className="mb-4 text-3xl font-semibold">What does “promising” mean?</h2>
          {headlines.map(([question, answer]) => (
            <details key={question} className="border-b border-white/40">
              <summary className="cursor-pointer py-4 font-semibold">{question}</summary>
              <p className="pb-4">{answer}</p>
            </details>
          ))}
          <div className="mt-4 flex flex-wrap gap-x-6 font-semibold underline underline-offset-4">
            <a className="py-2" href="https://clinicaltrials.gov/">Search ClinicalTrials.gov</a>
            <Link className="py-2" href="/treatments/comparing-your-options#claims">Evaluate treatment claims</Link>
          </div>
        </section>
        <section className="rounded-2xl bg-note p-6">
          <p className={kicker}>Bring it to your next visit</p>
          <h2 className={heading}>Is this an option for me?</h2>
          <p>Has this been studied for my condition? What do we know about risks? What options do I have while research continues?</p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <Link className={link} href="/visit-checklist">Prepare for a visit</Link>
            <Link className={link} href="/find-help">Find a specialist</Link>
            <Link className={link} href="/treatments">Explore current care</Link>
            <Link className={link} href="/about">Editorial policy</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
