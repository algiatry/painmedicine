import Link from "next/link";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy and Site Analytics",
  description:
    "Learn what PainMedicine.com collects when you read a guide or search the site, how analytics work and why you can browse without an account.",
  path: "/privacy",
});

const LAST_UPDATED = "December 26, 2026";

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-[42rem] px-4 sm:px-6 py-14 space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-[2.75rem] sm:leading-[1.1] font-bold tracking-tight text-ink">
          Privacy policy
        </h1>
        <p className="text-sm text-subtle">Last updated {LAST_UPDATED}</p>
      </header>

      <section className="space-y-4 text-body">
        <p className="text-lg">
          {SITE.name} is a reading site. There are no accounts, no logins, no
          comment sections or newsletters. You can read guides without
          providing personal information. Please leave names and other
          identifying details out of searches.
        </p>
        <p>
          The pain toolkit keeps pain ratings, notes, saved guides and visit selections in memory
          on this page. They are never submitted to the site or included in analytics.
          Reloading clears them. On a shared device, clear the session before
          leaving. Printed or downloaded copies remain outside the toolkit.
        </p>
        <p>
          Pain relief by situation keeps choices and visit questions in page memory.
          They are never added to the URL or sent to analytics. Clear your questions
          before leaving a shared device. Reloading clears them. Printed copies
          and PDFs are outside this page’s control.
        </p>
        <p>
          That is a deliberate design choice, not an oversight. Health reading
          is sensitive. What you look up about your own pain is your business,
          and the site is built so that it stays that way.
        </p>
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          What the site does see
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Aggregate page analytics.</strong> The site uses Vercel
            Analytics, a cookieless measurement tool. It counts page views and
            general traffic patterns (page visited, country, device type,
            referrer) without cookies, without cross-site tracking, and without
            building a profile of you. We exclude the toolkit and the
            situation picker from analytics and remove search terms and URL fragments.
          </li>
          <li>
            <strong>Guide use.</strong> We count active reading time milestones,
            scrolling depth, how often readers reach both 45 active seconds and
            the halfway point, printable resource clicks, print requests,
            section jumps, reference and related
            guide clicks, comparison filters, study example use and optional yes or no feedback. We also
            count pipeline filters and expansions. For the guide directory, we
            count views and whether a guide link was clicked. These events omit
            the topic and destination. We send no journal entries,
            ratings of pain, form text or selected medication names in these events.
          </li>
          <li>
            <strong>Source links.</strong> When you follow a link from a guide to
            an outside source, we record that site’s domain (such as
            pubmed.ncbi.nlm.nih.gov) and which guide you were reading. We do not
            record the full address or anything that identifies you.
          </li>
          <li>
            <strong>How visits arrive.</strong> We count visits that come from AI
            assistants and search engines, by name. While the page stays open, we
            also note whether a visit that printed a diary or used the visit
            checklist came from an AI assistant, a search engine or elsewhere. We
            record which blank diary was printed, never what you checked or wrote.
            Nothing is stored in your browser for this.
          </li>
          <li>
            <strong>Homepage artwork pilot.</strong> For 45 days starting December 17, 2026,
            we randomly show one of two graphics. Your tab’s session storage
            holds only the artwork name (Signal or Synapse) to keep it consistent.
            If storage is unavailable, the choice lasts only on the current page.
            We group homepage views by artwork in Vercel Analytics to compare
            bounce rates. The pilot adds no click tracking and sends no search
            terms or patient choices. New visits after the pilot use Signal.
          </li>
          <li>
            <strong>Standard server logs.</strong> The site is hosted on
            Vercel, whose infrastructure keeps routine, short-lived request
            logs (IP address, requested page, timestamp) for security and
            operations, as virtually every website&apos;s host does. Vercel&apos;s
            handling of that data is described in the{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              className="underline hover:text-brand"
              rel="noopener noreferrer"
            >
              Vercel privacy policy
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Site search
        </h2>
        <p>
          When you open the search box in the header, your browser downloads
          the same index of guides and glossary terms as everyone else.
          Matching happens on your device, including when you expand all results in the header. Choosing a suggested
          guide opens that page directly.
        </p>
        <p>
          Submitting the form on the separate search page sends your words to this site in the
          page address. That address can appear in browser history and server
          logs. We may cache results for short searches, including the search
          words. You can also{" "}
          <Link href="/conditions" className="underline hover:text-brand">browse conditions</Link>{" "}
          without entering a search.
        </p>
        {SITE.editorialEmail && (
          <p>
            If you choose to email the editorial address to report a
            correction, the site receives your email address and whatever you
            write. That is used only to read and answer your message.
          </p>
        )}
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          What the site never does
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>No tracking cookies, and no cookie banner because none is needed.</li>
          <li>No advertising, ad networks, or ad-tech scripts of any kind.</li>
          <li>No sale, sharing, or rental of data to anyone – there is nothing to sell.</li>
          <li>
            No requests for medical records or personal health histories.
          </li>
          <li>No social-media pixels, fingerprinting, or cross-site identifiers.</li>
          <li>No email capture and no marketing lists.</li>
        </ul>
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          External links
        </h2>
        <p>
          Articles cite primary sources – government agencies, medical
          societies, and peer-reviewed journals. Following one of those links
          takes you to a site with its own privacy practices, which this
          policy does not cover. The site links out for evidence, never for
          advertising, and receives nothing when you click.
        </p>
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Not a covered health entity
        </h2>
        <p>
          {SITE.name} is an educational publication, not a healthcare
          provider, and reading it creates no patient relationship. It is not
          subject to HIPAA because it never handles protected health
          information – by design, it has none to handle. For what the
          content is and is not, see the{" "}
          <Link href="/medical-disclaimer" className="underline hover:text-brand">
            medical disclaimer
          </Link>{" "}
          and the{" "}
          <Link href="/about" className="underline hover:text-brand">
            editorial policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4 text-body">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Changes to this policy
        </h2>
        <p>
          If the site&apos;s practices ever change – for example, if a
          newsletter is added – this page will be updated first,
          with the date above revised to match. The commitment that will not
          change: no ad tracking, and no sale of data.
        </p>
      </section>
    </article>
  );
}
