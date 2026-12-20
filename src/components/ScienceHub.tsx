import Image from "next/image";
import Link from "next/link";
import type { Hub } from "@/lib/hubs";
import { excerpts, paths, scienceGuide } from "@/lib/sciencePaths";
import PainSignal from "./PainSignal";
import ReadingControls from "./ReadingControls";
import ReviewByline from "./ReviewByline";

const heading = "mb-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const kicker = "mb-2 text-xs font-bold uppercase tracking-widest text-brand-strong";

export default function ScienceHub({ hub }: { hub: Hub }) {
  const mechanism = scienceGuide("how-pain-works");
  const definition = mechanism.references.find(ref => ref.source === "IASP");
  const duration = scienceGuide("acute-vs-chronic-pain").answer;
  const [acute, chronic, ...context] = duration.split(/(?<=\.) /);

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 text-[length:var(--editorial-reading-size)] text-body sm:px-6 sm:pb-14">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link href="/" className="underline underline-offset-2">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{hub.title}</span>
      </nav>
      <header className="grid gap-5 py-8 lg:grid-cols-2 lg:gap-x-10">
        <div>
          <Image unoptimized src="/clinical/neuron.webp" alt="" width={762} height={506} className="mb-5 hidden h-36 w-full rounded-lg object-cover sm:block" />
          <p className={kicker}>Understanding pain · Pain science</p>
          <h1 className="text-[clamp(2.3rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight text-ink">{hub.heading}</h1>
          <p className="mt-4">{hub.intro[0]}</p>
          {definition && <a href={definition.url} className={link}>Read the IASP definition of pain</a>}
          <p className="mt-2">{hub.intro[1]}</p>
          <Link href="/understanding-pain/measuring-pain#pain-scale" className={link}>See the 0–10 pain scale</Link>
          <p className="signal-tools mt-3">Choose a step to follow a signal through the nervous system.</p>
        </div>
        <PainSignal answer={mechanism.answer} />
        <div className="space-y-3">
          <Link className={link} href="/understanding-pain/how-pain-works">Read how pain works</Link>
          <ReadingControls />
          <ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />
        </div>
      </header>
      <section>
        <p className={kicker}>Six learning paths</p>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className={heading}>What would you like to understand?</h2>
          <a className={link} href="#understanding-pain-coverage">All {hub.planned.length} guides</a>
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map(({ question, guides }) => (
            <details key={question} className="group rounded-xl border border-line bg-surface open:border-brand">
              <summary className="cursor-pointer list-none font-semibold text-ink hover:underline">
                <span className="flex justify-between gap-3 p-4">{question}<span aria-hidden="true" className="group-open:rotate-180">⌄</span></span>
              </summary>
              <ol className="mx-4 list-decimal border-t border-line py-2 ps-5">
                {guides.map((slug) => <li key={slug}><Link className={link} href={`/understanding-pain/${slug}`}>{scienceGuide(slug).title}</Link></li>)}
              </ol>
            </details>
          ))}
        </div>
      </section>
      <section className="my-10 grid gap-5 rounded-2xl bg-[#103d3c] p-6 text-white forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] lg:grid-cols-3">
        <div>
          <h2 className="text-3xl font-semibold">Acute or chronic?</h2>
          <Link className="mt-3 inline-block py-2 underline" href="/understanding-pain/acute-vs-chronic-pain">Read the full guide</Link>
        </div>
        {[acute, chronic].map((text, i) => (
          <div key={text} className="rounded-xl bg-surface p-5 text-body">
            <h3 className="mb-2 text-2xl font-semibold text-ink">{i ? "Chronic pain" : "Acute pain"}</h3>
            <p>{text}</p>
          </div>
        ))}
        <p className="lg:col-span-3">{context.join(" ")}</p>
      </section>
      <section>
        <p className={kicker}>Myth or fact?</p>
        <h2 className={heading}>Questions worth asking</h2>
        {excerpts.map(({ question, answer, title, href }) => (
          <details key={question} className="border-b border-line">
            <summary className="cursor-pointer py-4 font-semibold text-ink">{question}</summary>
            <p className="editorial-reading">{answer}</p>
            <Link className={link} href={href}>{title}</Link>
          </details>
        ))}
      </section>
      <section className="my-10">
        <h2 id="understanding-pain-coverage" className={heading + " scroll-mt-24"}>Pain science library</h2>
        <ul className="grid gap-x-8 md:grid-cols-2">
          {hub.planned.map(({ href, title, blurb }) => (
            <li key={title} className="border-b border-line py-3">
              {href ? <Link className={link} href={href}>{title}</Link> : title}
              <p className="text-muted">{blurb}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-10 rounded-xl bg-note p-6">
        <h2 className={heading}>Put what you’ve learned to use</h2>
        <div className="flex flex-wrap gap-x-6">
          <Link className={link} href="/conditions">Explore conditions</Link>
          <Link className={link} href="/treatments">Compare treatments</Link>
          <Link className={link} href="/visit-checklist">Prepare for a visit</Link>
        </div>
      </section>
      <section className="editorial-reading space-y-4">
        <h2 className={heading}>About these guides</h2>
        {hub.intro.map((p) => <p key={p}>{p}</p>)}
        <Link className={link} href="/about">Editorial policy</Link>
      </section>
    </article>
  );
}
