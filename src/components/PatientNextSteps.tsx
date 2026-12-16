import Link from "next/link";
import { TREATMENT_COMPARISON } from "@/lib/site";

type Step = { question: string; label: string; href: string };
type Pathway = { art: `/${string}.svg`; steps: [Step, Step]; toolkit: string };

// Exact routes keep this pilot out of other articles sharing the template.
const pathways = new Map<string, Pathway>([
  ["/", {
    art: "/find-help.svg",
    steps: [
      { question: "Where do I start?", label: "Choose a reading path by goal", href: "/reading-paths" },
      { question: "How can I find care?", label: "Check a specialist’s credentials", href: "/find-help#certified" },
    ],
    toolkit: "Save guides and plan a visit",
  }],
  ["/future-of-pain-medicine/pipeline", {
    art: "/research/horizon.svg",
    steps: [
      { question: "What’s available now?", ...TREATMENT_COMPARISON },
      { question: "How do trials work?", label: "Explore six stages of drug development", href: "/future-of-pain-medicine#stages" },
    ],
    toolkit: "Choose questions for your next visit",
  }],
  ["/conditions/migraine", {
    art: "/glossary/book.svg",
    steps: [
      { question: "What are my options?", label: "Explore migraine treatments", href: "/treatments/cgrp-and-headache-treatments" },
      { question: "What could I track?", label: "Find words to describe pain", href: "/understanding-pain/measuring-pain" },
    ],
    toolkit: "Keep a temporary pain journal",
  }],
  ["/treatments/interventional-procedures", {
    art: "/research/neuromodulation.svg",
    steps: [
      { question: "What do procedures involve?", label: "Explore nerve blocks and radiofrequency ablation", href: "/treatments/nerve-blocks-and-rfa" },
      { question: "How can I prepare?", label: "Choose questions for my visit", href: "/find-help#questions" },
    ],
    toolkit: "Compare treatment guides",
  }],
  ["/treatments/medication-organ-safety", {
    art: "/research/mind-and-brain.svg",
    steps: [
      { question: "What about combinations?", label: "Read about combining medicines", href: "#combinations" },
      { question: "What should I bring?", label: "Use the visit checklist", href: "/visit-checklist" },
    ],
    toolkit: "Prepare questions for your clinician",
  }],
]);

export default function PatientNextSteps({ path }: { path: string }) {
  const pathway = pathways.get(path);
  if (!pathway) return null;

  return (
    <nav aria-labelledby="patient-next-steps"
      className="no-print @container mt-6 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-[1fr_auto] items-center gap-3 @min-[52rem]:grid-cols-[12rem_1fr] @min-[52rem]:gap-x-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- Local SVG needs no image optimizer. */}
        <img src={pathway.art} width={192} height={120} alt="" loading="lazy" decoding="async"
          className="col-start-2 row-start-1 w-16 rounded-lg bg-[#103d3c] @min-[52rem]:col-start-1 @min-[52rem]:row-span-3 @min-[52rem]:w-full @min-[52rem]:rounded-xl" />
        <span id="patient-next-steps" className="col-start-1 row-start-1 text-sm font-bold tracking-widest text-brand-strong uppercase @min-[52rem]:col-start-2">
          Choose your next step
        </span>
        <div className="col-span-full grid gap-3 @min-[52rem]:col-span-1 @min-[32rem]:grid-cols-2">
          {pathway.steps.map(step => (
            <a key={step.href} href={step.href}
              className="group rounded-xl bg-[#ebf4ed] p-4 text-[#103d3c] even:bg-[#fcf0dc] hover:ring-2 hover:ring-brand">
              <span className="block text-lg font-semibold">{step.question}</span>
              <span className="mt-1 block text-base text-[#095d57] underline underline-offset-4 group-hover:decoration-2">{step.label}</span>
            </a>
          ))}
        </div>
        <Link className="col-span-full inline-flex min-h-11 items-center justify-self-start font-semibold text-brand-strong underline underline-offset-4 @min-[52rem]:col-span-1"
          href="/pain-toolkit" prefetch={false}>
          {pathway.toolkit} in the Pain Toolkit
        </Link>
      </div>
    </nav>
  );
}
