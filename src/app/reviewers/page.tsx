import Link from "next/link";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { REVIEWERS } from "@/lib/reviewers";
import { ALL_ARTICLES } from "@/lib/articles";
import { launchArticles } from "@/lib/launchSet";
import { HUBS } from "@/lib/hubs";
import { observatory } from "@/lib/observatory";
import { researchTopics } from "@/lib/researchTopics";
import { type PageMeta, breadcrumbList, jsonLdGraph, verifiedReviewer } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Medical Review Process and How to Join",
  description:
    "See the checklist for medical review, how to identify a signed review and how clinicians can apply to review our guides.",
  path: "/reviewers",
});

const link = "text-brand underline underline-offset-2";

/** From application to byline. */
const STEPS = [
  ["You apply.", "Tell us your specialty, your certifying board and any conflicts of interest."],
  ["We verify.", "We check your license and board certification in public registries."],
  ["We agree on terms.", "Scope, pay and how you will be named are set out in writing before any work starts."],
  ["You review.", "Each page arrives with its sources and the checklist below. We revise until you are comfortable with it."],
  ["You sign off.", "You complete a short attestation and consent to be named."],
  ["We publish.", "The page shows your name, credentials and review date, linked to your public profile."],
];

/** The public version of the reviewer checklist (CONTENT-INTAKE.md §5). */
const CHECKLIST = [
  "Accurate and consistent with current guidelines and best evidence.",
  "Every clinical claim is supported by a cited primary source, represented without overstatement.",
  "No dosing instructions, no “best,” “cure,” “guaranteed,” or “miracle,” and nothing on how to obtain controlled substances.",
  "Opioid content carries the SAMHSA helpline inline and a stewardship framing.",
  "A safety net is present: when to seek specialist, urgent, or emergency care.",
  "Balanced. Benefits and limits both stated, with the strength of evidence given honestly.",
  "Plain English at roughly an eighth-grade reading level, compassionate and never dismissive.",
  "No promotional language, no conflict of interest, nothing that implies the site provides care.",
];

export default function ReviewersPage() {
  const pages: PageMeta[] = [...ALL_ARTICLES, ...HUBS, observatory, ...researchTopics];
  const reviewedCount = pages.filter((a) => verifiedReviewer(a.status, a.review)).length;
  const launch = launchArticles();
  const trail = breadcrumbTrail({ segments: ["reviewers"], currentLabel: "Medical review" });

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd
        data={jsonLdGraph(
          breadcrumbList(trail),
          REVIEWERS.length > 0 && {
            "@type": "ItemList",
            "@id": `${SITE.url}/reviewers#board`,
            name: `${SITE.name} medical reviewers`,
            // Each Person is declared on its own profile page; reference it.
            itemListElement: REVIEWERS.map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@id": `${SITE.url}/reviewers/${r.slug}#person` },
            })),
          },
        )}
      />

      <Breadcrumbs trail={trail} />
      <header className="editorial-header space-y-4">
        <h1 className="editorial-title">
          How medical review works
        </h1>
        <p className="text-lg text-body">
          Look below a guide&rsquo;s title to see whether a clinician has signed off.
          You can check the evidence yourself by following the references in a guide
          or opening the study records in the research observatory.
        </p>
        <p className="text-body">
          Are you a clinician?{" "}
          <a href="#join" className="font-semibold text-brand-strong underline underline-offset-2">
            See what reviewing involves
          </a>
          {" "}· Are you a researcher or educator?{" "}
          <Link href="/collaborate" className="font-semibold text-brand-strong underline underline-offset-2">
            Explore scientific collaboration
          </Link>
        </p>
      </header>

      <section id="review-status" aria-labelledby="status-heading" className="scroll-mt-28 space-y-4 text-body">
        <h2 id="status-heading" className="text-2xl font-bold tracking-tight text-ink">
          What the review labels mean
        </h2>
        <p className="rounded-md border border-line bg-well px-5 py-4">
          <strong id="review-coverage">{`${reviewedCount} of ${pages.length}`}</strong>{" "}
          medical pages in the <Link href="/search" className="text-brand underline underline-offset-2">guide library</Link>{" "}
          carry a signed medical review. This count includes articles, section overviews and research pages.
        </p>
        <dl className="space-y-3">
          <div>
            <dt className="font-semibold">Not yet medically reviewed</dt>
            <dd>Our editors drew on published sources. Independent clinical review is still pending.</dd>
          </div>
          <div>
            <dt className="font-semibold">In editorial review</dt>
            <dd>The page offers a general introduction while the editors prepare the detailed guide.</dd>
          </div>
          <div>
            <dt className="font-semibold">Medically reviewed</dt>
            <dd>A clinician has checked the page against the checklist below. Follow their name to see their credentials and disclosures.</dd>
          </div>
        </dl>
        <p>
          <strong>Last updated</strong> tells you when editors changed the page.
          The date beside a clinician&rsquo;s name tells you when they reviewed it.
          If the update is newer, the review may predate some changes.
        </p>
      </section>

      {REVIEWERS.length > 0 && (
        <section aria-labelledby="board-heading" className="space-y-5">
          <h2 id="board-heading" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
            Medical reviewers
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {REVIEWERS.map((r) => (
              <li
                key={r.slug}
                className="rounded-lg border border-line bg-surface p-5 shadow-card"
              >
                <Link
                  href={`/reviewers/${r.slug}`}
                  className="text-lg font-semibold text-ink hover:text-brand"
                >
                  {r.name}, {r.credentials}
                </Link>
                <p className="mt-1 text-sm text-muted">{r.headline}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="join" aria-labelledby="join-heading" className="scroll-mt-[var(--sticky-clearance)] space-y-4 text-body">
        <h2 id="join-heading" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Join as a medical reviewer
        </h2>
        <p>
          {REVIEWERS.length === 0 && "We do not have a medical reviewer yet. "}
          We are recruiting board-certified physicians in pain medicine,
          anesthesiology, physical medicine and rehabilitation, neurology and
          closely related specialties, plus clinical pharmacists for medication
          pages.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>The work.</strong> You check drafted, cited guides for
            accuracy. You do not write from scratch, and you never give
            individual medical advice.
          </li>
          <li>
            <strong>The time.</strong> A page typically takes 30 to 60 minutes.
            The work is remote and on your own schedule.
          </li>
          <li>
            <strong>The terms.</strong> The work is paid. Terms are agreed in
            writing before it starts.
          </li>
          <li>
            <strong>What we publish.</strong> A profile with your credentials,
            affiliations, public registry links and disclosures, and a byline
            with the review date on every page you approve. Nothing else
            without your consent.
          </li>
        </ul>
        {SITE.editorialEmail ? (
          <p>
            Write to{" "}
            <a href={`mailto:${SITE.editorialEmail}`} className={link}>
              {SITE.editorialEmail}
            </a>{" "}
            with your specialty and certifying board. We reply with the
            reviewer brief and a first page to look at.
          </p>
        ) : (
          <p className="rounded-md border border-line bg-well px-5 py-4">
            Applications are not open yet. We are setting up a contact address
            and will post it here.
          </p>
        )}

        <h3 className="pt-2 text-xl font-semibold text-ink">From application to byline</h3>
        <ol className="list-decimal pl-6 space-y-2">
          {STEPS.map(([step, detail]) => (
            <li key={step}>
              <strong>{step}</strong> {detail}
            </li>
          ))}
        </ol>

        <h3 className="pt-2 text-xl font-semibold text-ink">The first {launch.length} pages</h3>
        <p>
          Review starts with these guides. One reviewer can cover them all, or a
          physician and a pharmacist can share them.
        </p>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {launch.map((a) => (
            <li key={a.slug}>
              <Link href={`/${a.hub}/${a.slug}`} prefetch={false} className={`${link} block w-fit py-2.5`}>
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="standard-heading" className="space-y-4">
        <h2 id="standard-heading" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          What a review checks
        </h2>
        <p className="text-body">
          Reviewers work from a written checklist, the same one for every page.
          A page passes only when every line holds.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-body">
          {CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p className="text-body">
          After sign-off the page publishes with the reviewer&rsquo;s byline and
          a next-review date. Fast-moving pages in{" "}
          <Link
            href="/future-of-pain-medicine"
            className="text-brand underline underline-offset-2"
          >
            the future of pain medicine
          </Link>{" "}
          are re-reviewed quarterly, everything else annually. A reviewer may
          withdraw their name from any page at any time, which returns it to
          &ldquo;not yet medically reviewed.&rdquo;
        </p>
      </section>
    </article>
  );
}
