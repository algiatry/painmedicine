import Link from "next/link";
import type { Hub } from "@/lib/hubs";
import { TREATMENT_ARTICLES } from "@/lib/treatments";
import ReviewByline from "./ReviewByline";
import ReadingControls from "./ReadingControls";
import TreatmentExplorer from "./TreatmentExplorer";

export default function TreatmentsHub({ hub }: { hub: Hub }) {
  const guides = hub.planned.flatMap(({ title, blurb, href }) => {
    if (!href) return [];
    const slug = href.split("/").pop()!;
    const article = TREATMENT_ARTICLES.find((a) => a.slug === slug);
    const questions = article?.faqs.map((faq) => faq.question) ?? [];
    return [{ title, href, slug, blurb, questions }];
  }).sort((a, b) => a.title.localeCompare(b.title, "en"));

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 text-[length:var(--editorial-reading-size)] text-body sm:px-6 sm:pb-14">
      <nav aria-label="Breadcrumb" className="text-sm text-subtle">
        <Link href="/" className="underline underline-offset-2">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{hub.title}</span>
      </nav>
      <TreatmentExplorer guides={guides}>
        <ReadingControls />
        <ReviewByline status={hub.status} review={hub.review} lastUpdated={hub.lastUpdated} hub={hub.slug} />
      </TreatmentExplorer>
      <section className="my-10 rounded-2xl bg-note p-6 sm:p-9">
        <h2 className="text-3xl font-semibold text-ink">What would you like to ask?</h2>
        <p className="mt-3">Which options fit my goals? What side effects should I ask about? How will we know whether it’s helping?</p>
        <Link href="/visit-checklist" className="mt-3 inline-block py-2 font-semibold text-brand-strong underline">Open the visit checklist</Link>
      </section>
      <section className="editorial-reading space-y-4">
        <h2 className="text-3xl font-semibold text-ink">About these guides</h2>
        {hub.intro.map((text) => <p key={text}>{text}</p>)}
        <Link href="/about" className="text-brand-strong underline">Read our editorial policy</Link>
      </section>
    </article>
  );
}
