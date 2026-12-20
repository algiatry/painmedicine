import ReadingControls from "@/components/ReadingControls";
import Link from "next/link";
import { SITE, correctionHref } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How We Write and Review Pain Guides",
  description:
    "Read our editorial policy, how we choose sources and check medical claims, what review labels mean and how to report an error.",
  path: "/about",
});

export default function AboutPage() {
  const correction = correctionHref();
  return (
    <article className="editorial-shell space-y-8 editorial-policy-reading">
      <h1 className="editorial-header editorial-title">
        About {SITE.name}
      </h1>
      <ReadingControls />

      <section className="space-y-4">
        <p className="text-lg text-body">
          {SITE.name} is an independent educational resource for people seeking
          to understand pain and the medical specialty devoted to treating it.
          Our goal is simple: give people in pain clear, honest,
          evidence-grounded information so they can have better conversations
          with their own clinicians.
        </p>
        <p className="text-body">
          We are not a clinic, we do not sell treatments, and we do not offer
          medical advice.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Editorial policy
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Medical review.</strong> Look below the title for the
            review notice. A guide marked “Not yet medically reviewed” cites
            primary sources and is awaiting independent review. “In editorial
            review” means the page offers general orientation only. After
            sign-off, we show the reviewer’s name, credentials and review date.
            The last update date tells you when the page changed.
          </li>
          <li>
            <strong>Primary sources.</strong> Clinical claims cite primary and
            authoritative sources – peer-reviewed research, government health
            agencies, FDA labeling, and professional society guidelines – with
            visible reference lists.
          </li>
          <li>
            <strong>No recommendations.</strong> We describe and compare
            treatment options and the evidence behind them. We never recommend
            a specific treatment, drug, or dose for any individual.
          </li>
          <li>
            <strong>Update discipline.</strong> Every guide carries a
            last-updated date. Fast-moving topics, including our future-of-pain-medicine
            coverage, are re-reviewed on a set schedule.
          </li>
          <li>
            <strong>Independence.</strong> Content is not sponsored by drug or
            device manufacturers.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Join the editorial board
        </h2>
        <p className="text-body">
          We invite qualified clinicians to review guides against their cited
          sources. Reviewers who sign off on a guide have a public profile on our{" "}
          <Link href="/reviewers" className="text-brand underline underline-offset-2">
            editorial board
          </Link>
          . Positions are open, paid, remote, and asynchronous. Reviewers
          assess pre-drafted, pre-cited educational content against a written
          checklist; they do not write from scratch and never give
          individual medical advice.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Who.</strong> Board-certified physicians in pain medicine,
            anesthesiology, physical medicine and rehabilitation, neurology, or
            a closely related specialty, plus clinical pharmacists for
            medication pages.
          </li>
          <li>
            <strong>What.</strong> A short queue of condition and treatment
            guides to start, each reviewed against our published checklist,
            then re-reviewed on a set cadence.
          </li>
          <li>
            <strong>Independence.</strong> Reviewers disclose conflicts of
            interest, which are published on their profile, and may withdraw
            their name from any page at any time.
          </li>
        </ul>
        <p className="text-body">
          Interested? See the{" "}
          <Link href="/reviewers" className="text-brand underline underline-offset-2">
            editorial board page
          </Link>{" "}
          for the standard we review against and how to get in touch.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">Corrections</h2>
        <p className="text-body">
          If you believe something on this site is inaccurate or out of date,
          we want to know. Corrections are reviewed against primary sources
          and applied with a new “Last updated” date. The medical review date changes only after clinician sign-off.
        </p>
        <p className="text-body">
          <a href={correction} className="font-medium text-brand-strong underline underline-offset-2">
            {SITE.editorialEmail ? "Email a correction" : "Report a correction on GitHub"}
          </a>
          {" "}Include the page address and a source if you have one.
          {!SITE.editorialEmail && " GitHub reports are public. Leave out personal and medical details."}
        </p>
      </section>
    </article>
  );
}
