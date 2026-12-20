"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { choices } from "@/app/pain-relief-today/choices";
import ClinicalIcon from "../ClinicalIcon";
import DialogLink from "./DialogLink";
import { areas, treatmentLinks } from "@/lib/homePaths";
import { guideCover } from "@/lib/guideCover";

const row =
  "flex min-h-12 items-center justify-between gap-2 border-b border-line py-3 font-semibold text-brand-strong hover:underline";
const tile = "grid size-9 shrink-0 place-items-center rounded-lg bg-note text-brand-strong lg:size-11 xl:size-12";
const action =
  "flex min-h-11 items-center gap-2 p-3 font-semibold text-ink hover:underline max-[23rem]:justify-center max-[23rem]:[&>span:first-child]:hidden lg:gap-3 xl:p-5";

function Relief() {
  return (
    <>
      {choices.map((choice) => (
        <details key={choice.title} name="relief-goal" className="group mb-3 rounded-lg border border-line p-3">
          <summary className="flex min-h-11 cursor-pointer items-center gap-3 hover:underline">
            <span className={tile}>
              <ClinicalIcon name={choice.icon} />
            </span>
            <span className="flex-1">
              <strong className="block">{choice.title}</strong>
              {choice.subtitle}
            </span>
            <span aria-hidden="true" className="group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3">{choice.intro}</p>
          {choice.guides.map((g) => (
            <Link prefetch={false} key={g.href} className={row} href={g.href}>
              {g.title} →
            </Link>
          ))}
        </details>
      ))}
      <Link href="/pain-relief-today" prefetch={false} className={row}>
        Pain relief today →
      </Link>
      <Link href="/pain-relief-by-situation" prefetch={false} className={row}>
        Pain by situation →
      </Link>
      <Link href="/conditions#urgent-care" prefetch={false} className={row}>
        When to get urgent care →
      </Link>
    </>
  );
}

function Atlas() {
  const [area, setArea] = useState(0);
  const [, slug, title] = areas[area];
  return (
    <>
      <div role="group" aria-label="Choose a body area" className="mb-4 flex flex-wrap gap-2">
        {areas.map(([name], index) => (
          <button
            key={name}
            aria-pressed={index === area}
            onClick={() => setArea(index)}
            className="min-h-11 rounded-full border border-edge px-4 hover:underline aria-pressed:bg-evergreen aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Image
          unoptimized
          src={guideCover({ slug, hub: "conditions" })}
          width={760}
          height={504}
          alt=""
          className="max-h-72 w-full rounded-t-lg object-cover"
        />
        <Link
          href={`/conditions/${slug}`}
          prefetch={false}
          className="flex flex-wrap items-center justify-between gap-2 rounded-b-lg bg-evergreen p-4 text-white hover:underline"
        >
          <strong>{title}</strong> Read guide →
        </Link>
      </div>
      <Link href="/conditions" prefetch={false} className={row}>
        Open the full Pain Atlas →
      </Link>
    </>
  );
}

const questions = [
  "What might be contributing to my pain?",
  "Which options fit my goals?",
  "What benefits and risks should I consider?",
  "How will we know if treatment is helping?",
];

function Questions() {
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <>
      <p className="mb-3">Choose questions for a short list. Your selections clear when you close this window.</p>
      {questions.map((question) => (
        <label
          key={question}
          className="mb-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-line p-3"
        >
          <input
            type="checkbox"
            autoComplete="off"
            className="size-5 shrink-0 accent-[#00655f]"
            checked={picked.includes(question)}
            onChange={(e) =>
              setPicked(e.target.checked ? [...picked, question] : picked.filter((q) => q !== question))
            }
          />
          {question}
        </label>
      ))}
      <div aria-live="polite">
        {picked.length > 0 && (
          <>
            <h3 className="mt-4 text-xl font-semibold">My questions</h3>
            <ol className="list-decimal ps-6">
              {picked.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </>
        )}
      </div>
      <Link href="/visit-checklist" prefetch={false} className={row}>
        Full visit checklist →
      </Link>
      <Link href="/pain-diary" prefetch={false} className={row}>Print a weekly pain diary →</Link>
      <Link href="/headache-diary" prefetch={false} className={row}>Print a headache diary →</Link>
      <Link href="/pain-toolkit" prefetch={false} className={row}>
        Pain Toolkit →
      </Link>
    </>
  );
}

function shortcut(icon: "progress" | "atlas" | "compare" | "plan", title: string, hint: string) {
  return (
    <>
      <span
        className={
          icon === "progress"
            ? "grid size-9 shrink-0 place-items-center rounded-lg bg-[#00655f] text-white lg:size-11 xl:size-12"
            : tile
        }
      >
        <ClinicalIcon name={icon} />
      </span>
      <span>
        {title}
        <small className="hidden text-[0.9375rem] font-normal text-muted lg:block">{hint}</small>
      </span>
    </>
  );
}

export function VisitQuestions({ compact = false }: { compact?: boolean }) {
  return (
    <DialogLink
      href="/visit-checklist"
      title="Questions for your visit"
      className={
        compact
          ? action
          : "inline-flex min-h-11 items-center rounded-md bg-[#00655f] px-5 py-3 font-semibold text-white hover:underline"
      }
      label={compact ? shortcut("plan", "Plan a visit", "Prepare questions") : "Choose questions →"}
    >
      <Questions />
    </DialogLink>
  );
}

export default function Pathways() {
  return (
    <nav
      aria-label="Patient pathways"
      className="relative mx-auto -mt-6 grid w-[90%] max-w-[74rem] grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface text-base shadow-sm md:-mt-9 md:grid-cols-4 lg:text-lg [&>a]:border-line [&>a:nth-of-type(even)]:border-l max-md:[&>a:nth-of-type(n+3)]:border-t md:[&>a:nth-of-type(3)]:border-l"
    >
      <DialogLink
        className={action}
        href="/pain-relief-today"
        title="What do you need right now?"
        label={shortcut("progress", "Relief today", "Find a starting point")}
      >
        <Relief />
      </DialogLink>
      <DialogLink
        className={action}
        href="/conditions"
        title="Explore by body area"
        label={shortcut("atlas", "Pain Atlas", "Explore by body area")}
      >
        <Atlas />
      </DialogLink>
      <DialogLink
        className={action}
        href="/treatments#compare"
        title="Explore treatments"
        label={shortcut("compare", "Treatments", "Compare options")}
      >
        {treatmentLinks.map(([title, href]) => (
          <Link className={row} prefetch={false} key={href} href={href}>
            {title} →
          </Link>
        ))}
      </DialogLink>
      <VisitQuestions compact />
    </nav>
  );
}
