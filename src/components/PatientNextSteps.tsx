import Image from "next/image";
import Link from "next/link";
import { TREATMENT_COMPARISON } from "@/lib/site";

type Step = { question: string; label: string; href: string };
type Pathway = { art: `/clinical/${string}.webp`; steps: [Step, Step]; toolkit: string };

// Exact routes keep this pilot out of other articles sharing the template.
const pathways = new Map<string, Pathway>([
  ["/", {
    art: "/clinical/visit.webp",
    steps: [
      { question: "Where do I start?", label: "Choose a reading path by goal", href: "/reading-paths" },
      { question: "How can I find care?", label: "Check a specialist’s credentials", href: "/find-help#certified" },
    ],
    toolkit: "Save guides and plan a visit",
  }],
  ["/future-of-pain-medicine/pipeline", {
    art: "/clinical/research.webp",
    steps: [
      { question: "What’s available now?", ...TREATMENT_COMPARISON },
      { question: "How do trials work?", label: "Explore six stages of drug development", href: "/future-of-pain-medicine#stages" },
    ],
    toolkit: "Choose questions for your next visit",
  }],
  ["/treatments/medications-for-pain", {
    art: "/clinical/medication.webp",
    steps: [
      { question: "Which pain reliever?", label: "Compare acetaminophen, ibuprofen and naproxen", href: "/treatments/acetaminophen-and-nsaids" },
      { question: "What about nerve pain?", label: "Compare gabapentin, pregabalin and other options", href: "/treatments/antidepressants-and-anticonvulsants" },
    ],
    toolkit: "Prepare medication questions",
  }],
  ["/conditions/migraine", {
    art: "/clinical/neuron.webp",
    steps: [
      { question: "What are my options?", label: "Explore migraine treatments", href: "/treatments/cgrp-and-headache-treatments" },
      { question: "What could I track?", label: "Find words to describe pain", href: "/understanding-pain/measuring-pain" },
    ],
    toolkit: "Keep a temporary pain journal",
  }],
  ["/treatments/interventional-procedures", {
    art: "/clinical/medicine.webp",
    steps: [
      { question: "What do procedures involve?", label: "Explore nerve blocks and radiofrequency ablation", href: "/treatments/nerve-blocks-and-rfa" },
      { question: "How can I prepare?", label: "Choose questions for my visit", href: "/find-help#questions" },
    ],
    toolkit: "Compare treatment guides",
  }],
  ["/treatments/medication-organ-safety", {
    art: "/clinical/visit.webp",
    steps: [
      { question: "What about combinations?", label: "Read about combining medicines", href: "#combinations" },
      { question: "What should I bring?", label: "Use the visit checklist", href: "/visit-checklist" },
    ],
    toolkit: "Prepare questions for your clinician",
  }],
]);

export default function PatientNextSteps({ path, children }: { path: string; children?: React.ReactNode }) {
  const pathway = pathways.get(path);
  if (!pathway) return null;

  if (path === "/") {
    return (
      <section aria-labelledby="patient-next-steps" className="mx-auto grid w-[90%] max-w-[74rem] items-center gap-6 py-9 md:grid-cols-2 md:gap-14 md:py-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-strong">Pain Toolkit</p>
          <h2 id="patient-next-steps" className="my-4 text-3xl font-semibold tracking-tight text-ink lg:text-4xl">Make the most of your visit</h2>
          <p>Gather your questions, keep track of pain and prepare for a conversation with your clinician.</p>
          <div className="my-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {children}
            <Link className="py-3 font-semibold text-brand-strong underline underline-offset-4" href="/pain-toolkit" prefetch={false}>Open Pain Toolkit</Link>
          </div>
          <div className="flex flex-wrap gap-x-5 text-base">
            {pathway.steps.map(step => <Link key={step.href} href={step.href} prefetch={false} className="py-3 font-semibold text-brand-strong hover:underline">{step.label} →</Link>)}
          </div>
        </div>
        <Image src={pathway.art} width={760} height={504} alt="" unoptimized className="order-first h-52 w-full rounded-xl object-cover md:order-last md:h-80" />
      </section>
    );
  }

  return (
    <nav aria-labelledby="patient-next-steps"
      className="no-print @container mt-6 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-[1fr_auto] items-center gap-3 @min-[52rem]:grid-cols-[12rem_1fr] @min-[52rem]:gap-x-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- Locally compressed decorative WebP. */}
        <img src={pathway.art} width={760} height={504} alt="" loading="lazy" decoding="async"
          className="col-start-2 row-start-1 w-16 rounded-lg bg-evergreen @min-[52rem]:col-start-1 @min-[52rem]:row-span-3 @min-[52rem]:w-full @min-[52rem]:rounded-xl" />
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
