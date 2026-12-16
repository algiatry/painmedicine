import ArticleEmblem from "@/components/ArticleEmblem";
import Image from "next/image";
import PatientNextSteps from "@/components/PatientNextSteps";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { jsonLdGraph, organization, website } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import GuideDiscovery from "@/components/GuideDiscovery";
import HomeSearch from "@/components/home/HomeSearch";
import Pathways, { VisitQuestions } from "@/components/home/Pathways";
import FeaturedFigures from "@/components/home/FeaturedFigures";
import { collections, type Illustration } from "@/lib/illustrations";
import figures from "@/generated/illustrations.json";

// Title and description inherit the root layout defaults; this adds the
// homepage canonical (/) and og:url, the one route that otherwise had none.
export const metadata = pageMetadata({ path: "/" });

/** Curated flagship reads – keeps the site's strongest pages one click deep. */
const FEATURED = [
  {
    eyebrow: "Conditions",
    title: "Low back pain",
    blurb:
      "The world's leading cause of disability: what can hurt, why most cases are “non-specific,” and what an MRI can and can't show.",
    href: "/conditions/low-back-pain",
  },
  {
    eyebrow: "Conditions",
    title: "Migraine",
    blurb:
      "An inherited neurological disease with a four-phase attack, and the purpose-built drugs that changed its treatment.",
    href: "/conditions/migraine",
  },
  {
    eyebrow: "Treatments",
    title: "Medications for pain",
    blurb:
      "The main types of pain reliever, compared by how they work instead of by “strength.”",
    href: "/treatments/medications-for-pain",
  },
  {
    eyebrow: "Understanding pain",
    title: "How pain works",
    blurb:
      "Nociceptors, the spinal “gate,” and why the brain has the final say on how much an injury hurts.",
    href: "/understanding-pain/how-pain-works",
  },
  {
    eyebrow: "Understanding pain",
    title: "The placebo effect",
    blurb:
      "Measurable relief from an inert pill, which an opioid blocker can switch off. Plus its mirror image, the nocebo effect.",
    href: "/understanding-pain/the-placebo-effect",
  },
  {
    eyebrow: "The future",
    title: "The pipeline",
    blurb:
      "A source-cited tracker of the pain drugs and devices in development right now.",
    href: "/future-of-pain-medicine/pipeline",
  },
];

/** The editorial principles, shown as a trust panel beside the mission copy. */
const PRINCIPLES = [
  {
    title: "Written from primary sources",
    body: "Every page is built from the research and guidelines themselves, and cites them.",
  },
  {
    title: "Clinician review, shown openly",
    body: "Independent medical review is in progress. Each page states whether it has been reviewed, and by whom.",
  },
  {
    title: "No ads, no sponsorships",
    body: "Nothing here is for sale. No products, no affiliates, no influence on what we say.",
  },
  {
    title: "We are not your doctor",
    body: "This is education to make your appointments more useful. It does not replace your own care team.",
  },
];

// Pass only the three published previews across the server/client boundary.
const previews = [collections[1].titles[0], collections[0].titles[1], collections[2].titles[0]]
  .map(title => (figures as Illustration[]).find(item => item.title === title)!);

export default function Home() {
  return (
    <div>
      {/* The site's single declaration of the Organization and WebSite nodes;
          every other page references them by @id. */}
      <JsonLd data={jsonLdGraph(organization(), website())} />
      <section aria-labelledby="home-title">
        <div className="relative isolate bg-paper bg-linear-to-r from-[#f5fafb] to-[#d3eaf1] dark:from-paper dark:to-surface">
          <div className="mx-auto w-[90%] max-w-[74rem]">
            <div className="pt-8 md:w-[55%] md:pt-14 md:pb-20">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-strong before:w-7 before:border-t-2 sm:text-sm">
                Independent patient education
              </p>
              <h1 id="home-title" className="my-4 text-[clamp(2rem,9.5vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.04em] text-ink md:mt-6 md:text-[clamp(2.25rem,4.95vw,4.5rem)]">
                Pain is real. <span className="block text-brand">So are your options.</span>
              </h1>
              <p className="max-w-[32rem] text-lg leading-snug text-body lg:text-[1.375rem]">Understand what may be causing your pain, explore treatments and prepare for your next visit.</p>
              <HomeSearch />
            </div>
          </div>
          <Image src="/clinical/nerve.webp" unoptimized fetchPriority="high" loading="eager" width={762} height={506}
            alt="" className="relative -z-10 -mt-3 h-52 w-full object-cover [mask-image:linear-gradient(transparent,black_38%)] md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-full md:w-[53%] md:object-[36%_50%] md:[mask-image:linear-gradient(90deg,transparent,black_38%)] dark:brightness-70" />
        </div>
        <Pathways />
      </section>
      <GuideDiscovery />
      <FeaturedFigures items={previews} count={figures.length} />
      <PatientNextSteps path="/"><VisitQuestions /></PatientNextSteps>
      <section aria-label="Editorial standards" className="mx-auto grid w-[90%] max-w-[74rem] gap-6 border-t border-line py-8 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Independent by design</h2>
          <p className="my-2">No ads or sponsored treatment recommendations.</p>
          <Link href="/about" className="inline-block py-2 font-semibold text-brand-strong hover:underline">About our editorial policy →</Link>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">How to check a guide</h2>
          <p className="my-2">Look for sources and review status on each guide.</p>
          <Link href="/reviewers" className="inline-block py-2 font-semibold text-brand-strong hover:underline">Clinician review in progress →</Link>
        </div>
      </section>

      <div className="mx-auto flex w-[90%] max-w-[74rem] flex-wrap gap-x-6 border-t border-line py-3 text-base font-semibold text-brand-strong">
        {[
          ["Pain by situation", "/pain-relief-by-situation"],
          ["Prepare for your first visit", "/what-is-pain-medicine/your-first-visit"],
          ["Visit checklist", "/visit-checklist"],
          ["Future of pain medicine", "/future-of-pain-medicine"],
          ["When to get urgent care", "/conditions#urgent-care"],
        ].map(([title, href]) => <Link key={href} href={href} prefetch={false} className="py-3 underline underline-offset-4">{title}</Link>)}
      </div>

      <details className="border-t border-line bg-paper">
        <summary className="mx-auto w-[90%] max-w-[74rem] cursor-pointer py-5 font-semibold text-brand-strong">About this site and how we work</summary>
        <p className="mx-auto w-[90%] max-w-[74rem]">{SITE.definition}</p>
      <section
        aria-labelledby="about-heading"
        className="border-t border-line/70 bg-paper/70 py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              About this site
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
            >
              Why this site exists
            </h2>
            <div className="mt-6 space-y-5 text-muted">
              <p>
                Pain medicine is a board-certified medical specialty focused
                on diagnosing and treating pain. Most people living with pain
                have never been told that it exists, what a pain specialist
                does, or how to get referred to one. That is where this site
                begins:{" "}
                <Link
                  href="/what-is-pain-medicine"
                  className="font-semibold text-brand hover:underline"
                >
                  what pain medicine is
                </Link>{" "}
                and how the specialty thinks.
              </p>
              <p>
                We are not your doctor. The goal is that you walk into your
                next appointment knowing what to ask and what to expect from
                your care. When a term gets in the way, the{" "}
                <Link
                  href="/glossary"
                  className="font-semibold text-brand hover:underline"
                >
                  glossary
                </Link>{" "}
                explains it in a sentence or two.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 sm:p-7">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand">
              How we work
            </h3>
            <ol role="list" className="mt-5 grid gap-5 sm:grid-cols-2">
              {PRINCIPLES.map((p, idx) => (
                <li
                  key={p.title}
                  className="border-t border-line pt-4"
                >
                  <span aria-hidden="true" className="section-symbol font-mono text-xs font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 font-semibold text-ink">{p.title}</p>
                  <p className="mt-1 text-base text-muted">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      </details>
      <section
        aria-labelledby="featured-heading"
        className="border-t border-line/70 bg-background py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Editor&rsquo;s picks
          </p>
          <h2
            id="featured-heading"
            className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
          >
            Good first reads
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Start with the topic that feels most relevant to you today.
          </p>
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {FEATURED.map((item) => (
              <li
                key={item.href}
                className="rounded-lg border border-line bg-surface hover:border-brand"
              >
                <Link
                  href={item.href}
                  className="group flex h-full items-start gap-3 p-4 transition-colors sm:p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-plate">
                    <ArticleEmblem slug={item.href.split("/").pop()!} className="size-8" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                      {item.eyebrow}
                    </span>
                    <span className="mt-1 block font-serif text-xl leading-tight font-semibold text-ink group-hover:text-brand">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-base text-muted">
                      {item.blurb}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-sm text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
