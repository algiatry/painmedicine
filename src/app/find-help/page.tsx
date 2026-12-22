import Image from "next/image";
import HelpPanels from "./HelpPanels";
import VisitPlanner from "./VisitPlanner";
import styles from "./help.module.css";
import Link from "next/link";
import { SITE, HELP_LINES } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How to Find a Qualified Pain Specialist",
  description:
    "Check a pain doctor’s board certification, prepare questions for your first visit and learn how to spot warning signs at a clinic.",
  path: "/find-help",
});

const DIRECTORIES = [
  {
    name: "ABMS Certification Matters",
    url: "https://www.certificationmatters.org/",
    blurb:
      "The public tool from the American Board of Medical Specialties to check whether a doctor is board certified.",
  },
  {
    name: "ABMS – Verify Certification",
    url: "https://www.abms.org/board-certification/verify-certification/",
    blurb: "Confirm a physician's board certification directly with ABMS.",
  },
  {
    name: "ABPMR Physician Search",
    url: "https://www.abpmr.org/PhysicianSearch/Search",
    blurb:
      "Find physicians certified in physical medicine & rehabilitation, one common route into pain medicine.",
  },
  {
    name: "SAMHSA – FindTreatment.gov",
    url: "https://findtreatment.gov/",
    blurb:
      "A confidential federal locator for substance-use and mental-health treatment.",
  },
];

const RED_FLAGS = [
  "Prescribes strong opioids on a first visit with no exam, records, or clear diagnosis.",
  "Operates cash-only, avoids insurance, and keeps few or no records.",
  "Guarantees a cure, or promises to eliminate your pain completely.",
  "Offers the same treatment to everyone, or skips a physical exam entirely.",
  "Discourages second opinions or talking to your other clinicians.",
  "Pushes hard toward a single expensive procedure, device, or product.",
];

const paths = [
  { id: "certified", name: "Find a specialist", icon: "M15 5a10 10 0 1 0 0 20a10 10 0 1 0 0-20M22 22l8 8M11 15l3 3 6-7" },
  { id: "questions", name: "Prepare for a visit", icon: "M7 7h20v24H7zM12 4h10v6H12zM11 17l2 2 3-4M19 17h4M11 25l2 2 3-4M19 25h4" },
  { id: "red-flags", name: "Check a clinic", icon: "M4 30h26M8 30V5h18v25M14 30v-8h6v8M17 9v9M12 13.5h10" },
  { id: "crisis", name: "Talk to someone", icon: "M5 5h24v19H15l-8 6v-6H5zM11 12h12M11 17h7" },
  { id: "caregiver", name: "Help a loved one", icon: "M17 29C-9 11 9 0 17 11C25 0 43 11 17 29Z" },
];

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const link = "inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4";

export default function FindHelpPage() {
  return (
    <article className={styles.page}>
      <div className={styles.support + " bg-[#fcebcf] text-evergreen"}>
        <div className={wrap + " flex flex-wrap items-center gap-x-4 text-sm"}>
          <strong className="mr-auto max-sm:w-full">U.S. emergency? <a className="inline-flex min-h-11 items-center underline" href="tel:911">Call 911</a></strong>
          <span>Crisis support</span>
          {HELP_LINES[0].actions.map(action => (
            <a key={action.href} href={action.href} className="inline-flex min-h-11 items-center font-bold underline">{action.label}</a>
          ))}
          <a className="inline-flex min-h-11 items-center font-bold underline" href="https://988lifeline.org/chat/">Chat</a>
        </div>
      </div>
      <header className="bg-evergreen text-white">
        <div className={wrap + " grid grid-cols-[3fr_2fr] items-center gap-x-4 sm:gap-x-8 py-7 sm:py-10"}>
          <div>
            <Link href="/" className="text-sm underline">Home</Link> / Find help
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
              What would<br /><em className="text-sunlight not-italic forced-colors:text-[CanvasText]">help today?</em>
            </h1>
          </div>
          <Image unoptimized src="/clinical/visit.webp" alt="" width={760} height={504} className="w-full rounded-md sm:row-span-2" />
          <p className="col-span-full mt-4 sm:col-span-1">Start wherever you are. You can take this one step at a time.</p>
        </div>
      </header>
      <div className={wrap + " py-8"}>
        <nav id="choices" aria-label="Find help" className="mb-7 grid grid-cols-2 gap-3 md:grid-cols-5">
          {paths.map(path => (
            <a key={path.id} href={"#" + path.id}
              className={styles.tile + " overflow-hidden rounded-xl border border-line bg-surface pb-3 text-center font-semibold text-ink hover:underline max-md:last:col-span-2 max-md:last:pt-3"}>
              <svg aria-hidden="true" viewBox="0 0 80 44"
                className="mb-3 h-16 w-full bg-paper p-2 text-brand-strong md:h-20 max-md:in-[a:last-child]:hidden">
                <path transform="translate(19 4)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none" d={path.icon} />
              </svg>
              {path.name}
            </a>
          ))}
        </nav>
        <HelpPanels>
          <section id="certified" tabIndex={-1} aria-labelledby="certified-title" className="rounded-xl border border-line bg-surface p-5 sm:p-9">
            <h2 id="certified-title" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
              Start with board certification
            </h2>
            <p className="mt-4 text-body">
              Pain medicine is a recognized subspecialty. The strongest signal of a
              qualified physician is <strong>board certification</strong> – completed
              fellowship training and a passed certifying exam, most often entered
              through anesthesiology, physical medicine &amp; rehabilitation,
              neurology, or psychiatry. You can verify any doctor&rsquo;s
              certification yourself, for free, at the sources below.
            </p>
            <p>
              <Link className={link} href="/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain">
                What kind of doctor should I see for pain?
              </Link>
            </p>
            <Link className={link} href="/what-is-pain-medicine/how-pain-physicians-train">
              How pain physicians train and earn certification
            </Link>
            <ul className="mt-5 space-y-4">
              {DIRECTORIES.map((d) => (
                <li key={d.url} className="rounded-lg border border-line p-5">
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="font-semibold text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
                  >
                    {d.name} →
                  </a>
                  <p className="mt-1 text-sm text-muted">{d.blurb}</p>
                </li>
              ))}
            </ul>
            <div className="no-print mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
              <a href="#questions" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">Prepare for a visit →</a>
              <a className={link} href="#choices">All options</a>
            </div>
          </section>
          <section id="questions" tabIndex={-1} aria-labelledby="questions-title" className="rounded-xl border border-line bg-surface p-5 sm:p-9">
            <h2 id="questions-title" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
              Questions worth asking at a first visit
            </h2>
            <p className="mt-4 text-body">
              A good pain clinician will welcome these. The answers tell you a lot
              about how they practice.
            </p>
            <Link href="/visit-checklist" className="no-print inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">
              Printable first visit checklist
            </Link>
            <VisitPlanner />
            <div className="no-print mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
              <a href="#red-flags" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">Check a clinic →</a>
              <a className={link} href="#choices">All options</a>
            </div>
          </section>
          <section id="red-flags" tabIndex={-1} aria-labelledby="red-flags-title" className="rounded-xl border border-line bg-surface p-5 sm:p-9">
            <h2 id="red-flags-title" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
              Red flags to watch for
            </h2>
            <p className="mt-4 text-body">
              Most pain clinics are legitimate. But a few operate as &ldquo;pill
              mills&rdquo; or sell one-size-fits-all procedures. Be cautious if a
              practice does any of the following:
            </p>
            <ul className="mt-5 space-y-3 rounded-lg border border-caution-line bg-caution p-5">
              {RED_FLAGS.map((r) => (
                <li key={r} className="flex gap-3 text-caution-ink">
                  <span aria-hidden="true" className="shrink-0 font-semibold">
                    !
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              None of these alone proves wrongdoing, but several together are a
              reason to look elsewhere or get a second opinion.
            </p>
            <div className="no-print mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
              <a href="#certified" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">Find a specialist →</a>
              <a className={link} href="#choices">All options</a>
            </div>
          </section>
          <section id="crisis" tabIndex={-1} aria-labelledby="crisis-title" className="rounded-xl border border-line bg-surface p-5 sm:p-9">
            <p className="mb-5">Feeling overwhelmed? <a className={link} href="https://988lifeline.org/chat/">Chat with a crisis counselor</a></p>
            <h2 id="crisis-title" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
              If opioids or substance use are a worry
            </h2>
            <p className="mt-4 text-body">
              Pain and substance use can become tangled, and needing help with that
              is common and treatable – not a moral failing. Confidential help is
              available right now:
            </p>
            <ul className="mt-5 space-y-2">
              {HELP_LINES.map((line) => (
                <li key={line.name} className="text-body">
                  <span className="font-medium text-ink">{line.name}:</span>{" "}
                  {line.detail}
                </li>
              ))}
              <li className="text-body">
                <span className="font-medium text-ink">
                  SAMHSA FindTreatment.gov:
                </span>{" "}
                <a
                  href="https://findtreatment.gov/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
                >
                  a confidential locator for treatment near you
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted">
              If you are in immediate danger, call 911.
            </p>
            <div className="no-print mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
              <a href="#caregiver" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">Help a loved one →</a>
              <a className={link} href="#choices">All options</a>
            </div>
          </section>
          <section id="caregiver" tabIndex={-1} aria-labelledby="caregiver-title" className="rounded-xl border border-line bg-surface p-5 sm:p-9">
            <h2 id="caregiver-title" className="text-2xl font-bold text-ink">Start with what they want help with</h2>
            <p className="my-4">“Would it help if I wrote down your questions, came along, or just listened?”</p>
            <p>With their permission, you can look through these resources together.</p>
            <a className={link} href="#certified">Check a clinician’s credentials</a>
            <div className="no-print mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
              <a href="#questions" className="rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white">Prepare for a visit →</a>
              <a className={link} href="#choices">All options</a>
            </div>
          </section>
        </HelpPanels>
        <aside className="no-print mt-10 space-y-3">
          <h2 className="text-3xl font-bold text-ink">Still deciding?</h2>
          {[
            ["Can I check a doctor’s credentials for free?", "Check board certification with ABMS", DIRECTORIES[0].url],
            ["What should I watch for when choosing a clinic?", "Review clinic warning signs", "#red-flags"],
            ["What if I’m worried about opioids or substance use?", "Explore support and treatment resources", "#crisis"],
          ].map(([question, label, href]) => (
            <details key={question} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <a className={link} href={href}>{label}</a>
            </details>
          ))}
        </aside>
      </div>
      <p className="mx-auto max-w-3xl px-5 pb-10 border-t border-line pt-6 text-sm text-subtle">
        {SITE.name} is an educational resource, not a clinic or a referral
        service. Use these tools to inform your own choices, and make care
        decisions together with a qualified clinician.
      </p>
    </article>
  );
}
