import Image from "next/image";
import { guideCover } from "@/lib/guideCover";
import PatientNextSteps from "@/components/PatientNextSteps";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { jsonLdGraph, organization, website } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import GuideDiscovery from "@/components/GuideDiscovery";
import HomeHero from "@/components/home/HomeHero";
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
    eyebrow: "Prepare for a visit",
    title: "The 0–10 pain scale",
    blurb: "How do I rate pain that changes throughout the day? See examples and print a weekly diary.",
    href: "/understanding-pain/measuring-pain",
  },
  {
    eyebrow: "Conditions",
    title: "Migraine",
    blurb:
      "What can happen before a migraine headache? Learn about aura, warning signs and when to seek care.",
    href: "/conditions/migraine",
  },
  {
    eyebrow: "Treatments",
    title: "Medications for pain",
    blurb:
      "What does my pain medicine do? Look up common names, uses and side effects.",
    href: "/treatments/medications-for-pain",
  },
  {
    eyebrow: "Understanding pain",
    title: "How pain works",
    blurb:
      "Why can an injury still hurt after it heals? Follow a pain signal from your skin to your brain.",
    href: "/understanding-pain/how-pain-works",
  },
  {
    eyebrow: "Understanding pain",
    title: "The placebo effect",
    blurb:
      "How expectations and past experiences can affect pain, with examples from research.",
    href: "/understanding-pain/the-placebo-effect",
  },
  {
    eyebrow: "Medication safety",
    title: "Pain medicines and your organs",
    blurb: "Compare risks for the liver, kidneys, heart and stomach and prepare questions for your pharmacist.",
    href: "/treatments/medication-organ-safety",
  },
];

/** The editorial principles, shown as a trust panel beside the mission copy. */
const PRINCIPLES = [
  {
    title: "Sources you can check",
    body: "Follow the references in a guide to read the studies, guidelines and health agency advice behind it.",
  },
  {
    title: "Clinician review, shown openly",
    body: "Each guide shows its review status. We name a clinician only after they sign off.",
  },
  {
    title: "No ads, no sponsorships",
    body: "We accept no advertising, sponsorships or affiliate payments.",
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
        <HomeHero />
        <Pathways />
      </section>
      <GuideDiscovery />
      <section aria-labelledby="research-heading" className="mx-auto grid w-[90%] max-w-[74rem] gap-6 border-y border-line py-9 md:grid-cols-2 md:gap-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-strong">Pain research</p>
          <h2 id="research-heading" className="my-3 text-3xl font-semibold tracking-tight text-ink">Which pain treatments are still being studied?</h2>
          <p>Look up a drug or device by name. Check the trial stage, what researchers measured and whether the FDA has approved it for a particular use.</p>
          <Link href="/future-of-pain-medicine/pipeline" className="mt-3 inline-block py-3 font-semibold text-brand-strong underline underline-offset-4">Compare drugs and devices in the pipeline →</Link>
        </div>
        <ul className="divide-y divide-line self-center">
          {[
            ["VX-993", "What the diabetic nerve pain trial measures", "/future-of-pain-medicine/vx-993"],
            ["Cebranopadol", "Two surgical trials and an FDA application", "/future-of-pain-medicine/cebranopadol"],
            ["Research Observatory", "Explore trials by condition", "/research-observatory"],
          ].map(([name, detail, href]) => (
            <li key={href}><Link href={href} prefetch={false} className="block py-3 hover:underline">
              <span className="block font-semibold text-brand-strong">{name} →</span>{detail}
            </Link></li>
          ))}
        </ul>
      </section>
      <FeaturedFigures items={previews} count={figures.length} />
      <PatientNextSteps path="/"><VisitQuestions /></PatientNextSteps>
      <section aria-label="Editorial standards" className="mx-auto grid w-[90%] max-w-[74rem] gap-6 border-t border-line py-8 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Independent by design</h2>
          <p className="my-2">Our guides are free to read. We sell no treatments and accept no ads or sponsored recommendations.</p>
          <Link href="/about#editorial-policy" className="inline-block py-2 font-semibold text-brand-strong hover:underline">About our editorial policy →</Link>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">How to check a guide</h2>
          <p className="my-2">Check the review label below the title. An update date tells you when the text changed. A separate review date records clinician sign-off.</p>
          <Link href="/reviewers" className="inline-block py-2 font-semibold text-brand-strong hover:underline">How clinical review works →</Link>
        </div>
      </section>

      <div className="mx-auto flex w-[90%] max-w-[74rem] flex-wrap gap-x-6 border-t border-line py-3 text-base font-semibold text-brand-strong">
        {[
          ["Compare common pain relievers", "/treatments/acetaminophen-and-nsaids"],
          ["Migraine prevention", "/treatments/cgrp-and-headache-treatments"],
          ["Compare nerve pain medicines", "/treatments/antidepressants-and-anticonvulsants"],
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
                If pain is disrupting your sleep or changing what you can do,
                you may be wondering who can help. Learn{" "}
                <Link
                  href="/what-is-pain-medicine"
                  className="font-semibold text-brand hover:underline"
                >
                  what pain medicine is
                </Link>{" "}
                and what a specialist can do at a first visit.
              </p>
              <p>
                Use these guides to decide what to ask your care team.
                If a term is unfamiliar, the{" "}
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
                className="rounded-2xl border border-line bg-surface hover:border-brand"
              >
                <Link
                  href={item.href}
                  className="group card-lift block h-full rounded-2xl hover:bg-note focus-visible:bg-note"
                >
                  <Image alt="" unoptimized width={380} height={160}
                    src={guideCover({ hub: item.href.split("/")[1], slug: item.href.split("/")[2] })}
                    className="h-32 w-full rounded-t-2xl object-cover sm:h-40" />
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                        {item.eyebrow}
                      </span>
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-note text-xl leading-none text-brand-strong group-hover:bg-brand-strong group-hover:text-surface group-focus-visible:bg-brand-strong group-focus-visible:text-surface">
                        →
                      </span>
                    </div>
                    <span className="mt-1 block font-serif text-xl leading-tight font-semibold text-ink group-hover:text-brand">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-base text-muted">
                      {item.blurb}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
