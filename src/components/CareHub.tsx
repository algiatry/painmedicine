import Image from "next/image";
import Link from "next/link";
import type { Hub } from "@/lib/hubs";
import CareTeam from "./CareTeam";
import ReadingControls from "./ReadingControls";
import ReviewByline from "./ReviewByline";
import VisitPlanner from "./VisitPlanner";

const heading = "mb-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const kicker = "mb-3 text-xs font-bold uppercase tracking-widest text-brand-strong";

export default function CareHub({ hub }: { hub: Hub }) {
  return (
    <article className="care-hub mx-auto max-w-6xl px-4 py-6 text-[length:var(--editorial-reading-size)] text-body sm:px-6 sm:pb-14">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link href="/" className="underline underline-offset-2">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{hub.title}</span>
      </nav>
      <header className="grid items-center gap-5 py-8 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-4">
          <p className={kicker}>What is pain medicine? · Finding care</p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-tight font-semibold tracking-tight text-ink">Who can <span className="text-brand">help me?</span></h1>
          <p>You don’t have to have all the answers before you ask for help. Meet the people who care for pain and decide what you’d like to ask at your first visit.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/find-help#certified" className="rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800">Find a specialist</Link>
            <a href="#plan-visit" className="rounded-lg border border-brand px-4 py-3 font-semibold text-brand-strong hover:underline">Plan my visit</a>
          </div>
          <Link href="/find-help#red-flags" className={link}>Warning signs when choosing a pain clinic</Link>
          <ReadingControls />
          <ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />
        </div>
        <Image unoptimized src="/clinical/visit.webp" loading="eager" alt="" width={760} height={504} className="mx-auto w-full max-w-lg rounded-lg" />
      </header>
      <section>
        <h2 id="what-is-pain-medicine-coverage" className={heading}>Start where you are</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hub.planned.map(({ title, href, blurb }) => (
            <li key={title} className="first:col-span-full rounded-xl border border-line bg-surface hover:border-brand">
              {href && (
                <Link href={href} className="group block h-full p-5">
                  <h3 className="text-2xl font-semibold text-ink group-hover:underline">{title} <span aria-hidden="true">→</span></h3>
                  <p className="mt-2 text-muted">{blurb}</p>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
      <CareTeam />
      <section aria-labelledby="what-is-pain-medicine-faq">
        <p className={kicker}>Considering a referral</p>
        <h2 id="what-is-pain-medicine-faq" className={heading}>Is a pain specialist right for me?</h2>
        {hub.faqs?.map(({ question, answer }) => (
          <details key={question} className="border-b border-line">
            <summary className="cursor-pointer py-4 font-semibold text-ink">{question}</summary>
            <p className="editorial-reading pb-4">{answer}</p>
          </details>
        ))}
        <Link className={link} href="/what-is-pain-medicine/how-pain-physicians-train#verify">How to verify a physician’s credentials</Link>
      </section>
      <VisitPlanner />
      <section>
        <p className={kicker}>After the visit</p>
        <h2 className={heading}>Leave with a plan</h2>
        <p>What are we trying first? How will we know if it helps? Who should I contact if I have questions?</p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <Link className={link} href="/what-is-pain-medicine/your-first-visit#the-plan">Follow-up planning</Link>
          <Link className={link} href="/treatments">Compare treatments</Link>
          <Link className={link} href="/understanding-pain/measuring-pain">Describe my pain</Link>
          <Link className={link} href="/visit-checklist">Full visit checklist</Link>
        </div>
      </section>
      <section className="mt-8 space-y-4 rounded-2xl bg-note p-6">
        <h2 className={heading}>{hub.heading}</h2>
        {hub.intro.map((text) => <p key={text} className="editorial-reading">{text}</p>)}
        <Link className={link} href="/about">Editorial policy</Link>
      </section>
    </article>
  );
}
