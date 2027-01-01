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
          {SITE.name} helps patients and caregivers understand pain and explore
          options with their care team. We explain what researchers found,
          who took part and where the evidence is still uncertain.
        </p>
        <p className="text-body">
          Our guides provide general education. A clinician who knows your
          history can help you decide which options fit your situation.
          We sell no treatments and accept no advertising.
        </p>
      </section>

      <section id="editorial-policy" className="scroll-mt-[var(--sticky-clearance)] space-y-4">
        <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Editorial policy
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Medical review.</strong> Look below the title for the
            review notice. A guide marked “Not yet medically reviewed” cites
            sources and awaits independent review. “In editorial
            review” means the page offers general orientation only. After
            sign-off, we show the reviewer’s name, credentials and review date.
            “Last updated” records an editorial change. We show “First published”
            when the original date is confirmed. Only a separate medical review
            date indicates clinician sign-off.
          </li>
          <li>
            <strong>Choosing sources.</strong> For approved uses and warnings,
            we check FDA labeling and government health resources. For
            treatment benefits and harms, we look at clinical trials,
            systematic reviews and professional guidelines. Follow the
            references in each guide to check the evidence yourself.
          </li>
          <li>
            <strong>No recommendations.</strong> We describe and compare
            treatment options and the evidence behind them. We never recommend
            a specific treatment, drug, or dose for any individual.
          </li>
          <li>
            <strong>Research updates.</strong> An early study can leave important
            questions about benefits and risks unanswered. The{" "}
            <Link className="text-brand underline underline-offset-2" href="/future-of-pain-medicine/pipeline#method">
              treatment tracker
            </Link>{" "}
            shows when we last checked the status of each drug or device.
          </li>
          <li>
            <strong>Artwork.</strong> We use AI to create some decorative images,
            such as guide covers. These are separate from the medical diagrams
            that explain conditions and treatments.
          </li>
          <li>
            <strong>Independence.</strong> Content is not sponsored by drug or
            device manufacturers.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Become a medical reviewer
        </h2>
        <p className="text-body">
          We invite qualified clinicians to review guides against their cited
          sources. Reviewers who sign off on a guide have a public profile on our{" "}
          <Link href="/reviewers" className="text-brand underline underline-offset-2">
            medical review page
          </Link>
          . The work is paid, remote and on your own schedule.{" "}
          {SITE.editorialEmail
            ? "Applications are open."
            : "Applications are not open yet."}{" "}
          Reviewers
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
            medical review page
          </Link>{" "}
          for the standard we review against and how applications work.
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
