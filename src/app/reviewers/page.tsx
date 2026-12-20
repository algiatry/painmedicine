import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { REVIEWERS } from "@/lib/reviewers";
import { ALL_ARTICLES } from "@/lib/articles";
import { HUBS } from "@/lib/hubs";
import { observatory } from "@/lib/observatory";
import { researchTopics } from "@/lib/researchTopics";
import { type PageMeta, breadcrumbList, jsonLdGraph, verifiedReviewer } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Medical Review Process and Editorial Board",
  description:
    "See the checklist for medical review, how to identify a signed review and what clinicians need to join the editorial board.",
  path: "/reviewers",
});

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

  return (
    <article className="editorial-shell space-y-10">
      <JsonLd
        data={jsonLdGraph(
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Editorial board", path: "/reviewers" },
          ]),
          REVIEWERS.length > 0 && {
            "@type": "ItemList",
            "@id": `${SITE.url}/reviewers#board`,
            name: `${SITE.name} editorial board`,
            // Each Person is declared on its own profile page; reference it.
            itemListElement: REVIEWERS.map((r, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@id": `${SITE.url}/reviewers/${r.slug}#person` },
            })),
          },
        )}
      />

      <header className="editorial-header space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">
          Editorial board
        </p>
        <h1 className="editorial-title">
          How medical review works
        </h1>
        <p className="text-lg text-body">
          Look below a guide&rsquo;s title to see whether a clinician has signed off.
          You can check the evidence yourself by following the references in a guide
          or opening the study records in the research observatory.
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

      <section aria-labelledby="board-heading" className="space-y-5">
        <h2 id="board-heading" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Medical reviewers
        </h2>
        {REVIEWERS.length === 0 ? (
          <div className="rounded-md border border-line bg-well px-5 py-4 text-body">
            <p>
              We are recruiting clinicians. We verify credentials before
              publishing a reviewer&rsquo;s profile.
            </p>
          </div>
        ) : (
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
        )}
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

      <section aria-labelledby="join-heading" className="space-y-4">
        <h2 id="join-heading" className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
          Join the board
        </h2>
        <p className="text-body">
          We are recruiting board-certified physicians in pain medicine,
          anesthesiology, physical medicine and rehabilitation, neurology, and
          closely related specialties, plus clinical pharmacists for medication
          pages. The work is remote, asynchronous, flexible, and paid. You
          review pre-drafted, pre-cited educational content; you do not write
          from scratch and you never give individual medical advice.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>What you get.</strong> A public profile here with your
            credentials, affiliations, and verified identity links, and a
            byline on every page you approve.
          </li>
          <li>
            <strong>What we verify.</strong> Board certification and licensure
            through public registries before any name is published.
          </li>
          <li>
            <strong>What we publish.</strong> Your name, credential line
            exactly as you specify it, review dates, and any disclosures you
            make. Nothing else without your consent.
          </li>
        </ul>
        {SITE.editorialEmail ? (
          <p className="text-body">
            Write to{" "}
            <a
              href={`mailto:${SITE.editorialEmail}`}
              className="text-brand underline underline-offset-2"
            >
              {SITE.editorialEmail}
            </a>{" "}
            with your specialty and certifying board. We reply with the
            reviewer brief and a first page to look at.
          </p>
        ) : (
          <p className="text-body">
            See{" "}
            <Link href="/about" className="text-brand underline underline-offset-2">
              About &amp; editorial policy
            </Link>{" "}
            for the standard behind the site. A contact route for applications
            is being set up.
          </p>
        )}
      </section>
    </article>
  );
}
