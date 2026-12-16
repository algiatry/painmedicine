import Link from "next/link";
import Image from "next/image";
import { TREATMENT_COMPARISON } from "@/lib/site";

type Step = { question: string; label: string; href: string };
type Pathway = { art: string; steps: [Step, Step]; toolkit: string };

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
      <div className="grid items-center gap-3 @min-[52rem]:grid-cols-[12rem_1fr] @min-[52rem]:gap-6">
        <Image src={pathway.art} width={192} height={120} alt=""
          className="hidden w-full rounded-xl bg-[#103d3c] @min-[52rem]:block" />
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <span id="patient-next-steps" className="text-sm font-bold tracking-widest text-brand-strong uppercase">
              Choose your next step
            </span>
            <Image src={pathway.art} width={72} height={44} alt=""
              className="w-16 shrink-0 rounded-lg bg-[#103d3c] @min-[52rem]:hidden" />
          </div>
          <div className="my-3 grid gap-3 @min-[32rem]:grid-cols-2">
            {pathway.steps.map(step => (
              <a key={step.href} href={step.href} referrerPolicy="no-referrer"
                className="group rounded-xl bg-[#ebf4ed] p-4 text-[#103d3c] even:bg-[#fcf0dc] hover:ring-2 hover:ring-brand">
                <span className="block text-lg font-semibold">{step.question}</span>
                <span className="mt-1 block text-base text-[#095d57] underline underline-offset-4 group-hover:decoration-2">{step.label}</span>
              </a>
            ))}
          </div>
          <Link className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4"
            href="/pain-toolkit" prefetch={false} target="_blank" rel="noopener noreferrer">
            {pathway.toolkit} in the Pain Toolkit (opens in a new tab)
          </Link>
        </div>
      </div>
    </nav>
  );
}
