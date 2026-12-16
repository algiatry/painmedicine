import ArticleEmblem from "@/components/ArticleEmblem";
import HeroFigure from "@/components/HeroFigure";
import PatientNextSteps from "@/components/PatientNextSteps";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { jsonLdGraph, organization, website } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { NAV, SITE } from "@/lib/site";

// Title and description inherit the root layout defaults; this adds the
// homepage canonical (/) and og:url, the one route that otherwise had none.
export const metadata = pageMetadata({ path: "/" });
import { ALL_ARTICLES } from "@/lib/articles";
import GuideDiscovery from "@/components/GuideDiscovery";
import HubIcon from "@/components/HubIcon";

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

const TRUST = ["Independent education", "Primary sources", "No advertising"];

const START = NAV[0];
const MORE_HUBS = NAV.slice(1);
const GUIDE_COUNT = ALL_ARTICLES.length;

export default function Home() {
  return (
    <div>
      {/* The site's single declaration of the Organization and WebSite nodes;
          every other page references them by @id. */}
      <JsonLd data={jsonLdGraph(organization(), website())} />
      <section aria-labelledby="home-title">
        <div className="overflow-hidden bg-evergreen text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-3 px-5 pt-6 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-9 lg:grid-cols-2 lg:py-11">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-seafoam">
                Independent pain education
              </p>
              <h1 id="home-title" className="my-3 text-[clamp(2rem,9.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.045em] md:my-4 md:text-[clamp(2.25rem,4.65vw,3.95rem)]">
                Pain is real. <em className="block text-sunlight">So are your options.</em>
              </h1>
              <p className="text-[1.0625rem] lg:text-lg">Find help today, explore options or plan a visit.</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-base font-semibold lg:mt-6 lg:text-lg">
                <Link href="/pain-relief-today" prefetch={false}
                  className="rounded-full bg-sunlight px-4 lg:px-6 py-3 text-evergreen hover:underline">
                  Pain relief today <span aria-hidden="true">→</span>
                </Link>
                <Link href="/pain-relief-by-situation" prefetch={false} className="py-3 underline decoration-white/60 underline-offset-4 hover:decoration-white">
                  More situations
                </Link>
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none -mx-8 aspect-[720/350] max-h-52 bg-[url('/discovery/dawn.svg')] bg-contain bg-bottom bg-no-repeat md:-mx-10 md:max-h-none md:bg-center lg:-mx-16" />
          </div>
        </div>
        <GuideDiscovery />
        <div className="bg-[#e6f3ef] text-[#154c49] dark:bg-[#162e33] dark:text-white">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-5 text-sm font-medium sm:px-6 md:flex md:flex-wrap md:justify-between md:text-base">
            {TRUST.map((item) => (
              <li key={item} className="flex items-baseline gap-2">
                <span aria-hidden="true">✓</span>{item}
              </li>
            ))}
            <li className="flex items-baseline gap-2">
              <span aria-hidden="true">✓</span>
              <Link href="/reviewers" className="underline underline-offset-4 hover:text-brand-strong dark:hover:text-white">
                How our review works
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-muted">
          {SITE.definition}{" "}
          <Link href="/what-is-pain-medicine/your-first-visit" className="font-semibold text-brand-strong underline underline-offset-4">
            Prepare for your first visit
          </Link>
        </p>
        <PatientNextSteps path="/" />
      </div>

      <section aria-labelledby="explore-heading" className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            {NAV.length} sections · {GUIDE_COUNT} guides
          </p>
          <h2
            id="explore-heading"
            className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
          >
            Start where you are
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-6">
            <Link
              href={START.href}
              className="card-lift group relative flex flex-col justify-center overflow-hidden lg:col-span-5 rounded-2xl bg-evergreen p-6 text-white sm:p-8"
            >
              <div className="mx-auto mb-5 w-36 sm:w-44"><HeroFigure /></div>
              <span className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-seafoam">
                <HubIcon href={START.href} className="size-3.5" />
                The specialty
              </span>
              <h3 className="relative mt-4 text-3xl font-semibold tracking-tight group-hover:underline">
                {START.label}
              </h3>
              <p className="relative mt-3 text-white/90">{START.description}</p>
              <span className="relative mt-6 inline-flex items-center gap-1 text-base font-semibold text-sunlight">
                Explore pain medicine
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </span>
            </Link>

            <ul className="lg:col-span-7 flex flex-col gap-2">
              {MORE_HUBS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-start gap-4 rounded-2xl border border-line bg-surface px-3 py-4 transition-colors hover:border-brand/50 hover:bg-paper/70 sm:px-4"
                  >
                    <span className="section-symbol">
                      <HubIcon href={item.href} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink group-hover:text-brand">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-base text-muted">
                        {item.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:text-brand"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/illustrations" prefetch={false} className="group mt-5 flex items-center gap-4 rounded-2xl border border-line bg-note p-5 text-note-ink hover:border-brand">
            <span className="flex-1">
              <strong className="block font-serif text-2xl font-semibold tracking-tight group-hover:underline">Pain, illustrated</strong>
              Explore the medical illustration library, one diagram at a time.
            </span>
            <span aria-hidden="true" className="text-2xl">→</span>
          </Link>
        </div>
      </section>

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

          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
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
                className="rounded-2xl border border-line bg-surface hover:border-brand"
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
