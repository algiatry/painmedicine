import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { approaches, type TreatmentGuide } from "@/lib/treatmentTopics";
import { focuses, type Focus } from "@/lib/treatmentReading";
import { SITE, TREATMENT_COMPARISON } from "@/lib/site";

const prompts = {
  benefits: "What could improve, and how would we measure it?",
  safety: "What risks or side effects matter most for me?",
  daily: "What might recovery involve, and when could I return to my routine?",
  evidence: "How well does the research apply to my situation?",
  timing: "How long should we try this before we check in?",
  alternatives: "What are my alternatives, including waiting?",
};
type Prompt = keyof typeof prompts;
type Lens = Focus | "overview";
const primary = "inline-block rounded-full bg-teal-700 px-5 py-2.5 font-semibold text-white hover:underline";
const link = "inline-block py-2 font-semibold text-brand-strong underline underline-offset-4";
const field = "block min-h-11 w-full min-w-0 rounded-lg border border-edge bg-surface px-2 py-2 text-base font-semibold text-ink";
const kicker = "text-xs font-bold uppercase tracking-widest text-brand-strong";

// The hub loads every approach illustration up front, independent of selections.
function guideArt(slug: string) {
  if (slug === "spinal-cord-stimulation") return "/treatments/stimulation.svg";
  const group = approaches.find((item) => item.slugs.includes(slug));
  return group ? `/treatments/${group.art}.svg` : "/valley.svg";
}

function GuideCard({ guides, guide, index, other, lens, choose }: {
  guides: TreatmentGuide[];
  guide: TreatmentGuide;
  index: number;
  other: string;
  lens: Lens;
  choose: (index: number, slug: string) => void;
}) {
  const target = lens === "overview" ? null : guide.reading[lens];
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <Image unoptimized loading="eager" src={guideArt(guide.slug)} alt="" width={340} height={126} className="h-24 w-full object-cover sm:h-28" />
      <div className="flex flex-1 flex-col gap-3 p-4 wrap-anywhere sm:p-5">
        <label className="treatment-control">
          <span className={kicker}>Guide 0{index + 1}</span>
          <select autoComplete="off" className={field + " mt-2"} value={guide.slug} onChange={(e) => choose(index, e.target.value)}>
            {guides.map((item) => (
              <option key={item.slug} value={item.slug} disabled={item.slug === other}>{item.title}</option>
            ))}
          </select>
        </label>
        <div aria-live="polite" aria-atomic="true">
          <h3 className="text-2xl font-semibold text-ink">{guide.title}</h3>
          <p className="mt-1 text-sm text-muted">{guide.review}</p>
          {lens === "overview" ? <p className="mt-2">{guide.blurb}</p> : target ? (
            <Link prefetch={false} className={link} href={guide.href + "#" + target.id}>{target.title} →</Link>
          ) : (
            <p className="mt-2">{lens === "evidence" ? "See the sources cited in this guide." : "This topic has no direct link here. Check the full guide or ask your clinician."}</p>
          )}
        </div>
        <details key={guide.slug}>
          <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand-strong">Questions in this guide</summary>
          {guide.questions.map((q, i) => (
            <div key={q}><Link prefetch={false} href={`${guide.href}#guide-question-${i + 1}`} className={link}>{q}</Link></div>
          ))}
        </details>
        <div className="mt-auto flex flex-wrap items-center gap-x-5">
          <Link prefetch={false} className={primary} href={guide.href}>Read guide<span className="sr-only"> about {guide.title}</span> →</Link>
          <Link prefetch={false} className={link} href={guide.href + "#refs-heading"}>Sources<span className="sr-only"> for {guide.title}</span></Link>
        </div>
      </div>
    </div>
  );
}

export default function TreatmentComparison({ guides, pair, choose }: {
  guides: TreatmentGuide[];
  pair: TreatmentGuide[];
  choose: (index: number, slug: string) => void;
}) {
  const [lens, setLens] = useState<Lens>("overview");
  const [saved, setSaved] = useState<Prompt[]>([]);

  function toggle(key: Prompt, checked: boolean) {
    setSaved((current) => checked ? [...current, key] : current.filter((item) => item !== key));
  }

  function printList() {
    const sheet = document.getElementById("treatment-sheet")!;
    sheet.dataset.print = "true";
    window.addEventListener("afterprint", () => { delete sheet.dataset.print; }, { once: true });
    window.print();
  }

  return (
    <>
      <section id="compare" tabIndex={-1} aria-labelledby="compare-title" className="my-6 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="compare-title" className="text-4xl font-semibold tracking-tight text-ink">Side by side</h2>
          <div className="treatment-control flex flex-wrap items-center gap-2 text-base">
            <a href="#approaches" className="rounded-full border border-edge bg-surface px-4 py-2.5 font-semibold text-brand-strong hover:underline">Browse</a>
            <a href="#visit-list" className={primary}>Visit list · {saved.length}</a>
          </div>
        </div>
        <p className="mt-2">Guides can cover different conditions. Comparing them doesn’t mean both options fit your situation.</p>
        <Link prefetch={false} href={TREATMENT_COMPARISON.href} className={link}>How to weigh the evidence →</Link>
        <Link prefetch={false} href="/illustrations" className={link + " ms-4"}>Illustration library →</Link>
        <label className="treatment-control my-4 flex flex-wrap items-center justify-between gap-2">
          What would you like to compare?
          <select autoComplete="off" className={field + " sm:max-w-sm"} value={lens} onChange={(e) => setLens(e.target.value as Lens)}>
            <option value="overview">Overview</option>
            {Object.entries(focuses).map(([key, title]) => <option key={key} value={key}>{title}</option>)}
          </select>
        </label>
        {lens !== "overview" && (
          <div className="treatment-control mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-note p-4">
            <p className="font-semibold">{prompts[lens]}</p>
            <button type="button" className={link} aria-pressed={saved.includes(lens)}
              onClick={() => toggle(lens, !saved.includes(lens))}>
              {saved.includes(lens) ? "Remove from visit list" : "Add to visit list"}
            </button>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {pair.map((guide, i) => (
            <GuideCard key={i} guide={guide} index={i} guides={guides} lens={lens} other={pair[1 - i].slug} choose={choose} />
          ))}
        </div>
      </section>
      <section id="visit-list" tabIndex={-1} className="treatment-control mb-10 grid scroll-mt-24 gap-5 rounded-2xl bg-note p-4 sm:p-6 lg:grid-cols-[1.4fr_1fr]">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-3xl font-semibold text-ink">Questions for my visit</legend>
          {(Object.keys(prompts) as Prompt[]).map((key) => (
            <label key={key} className="flex cursor-pointer items-start gap-3 border-b border-line py-3">
              <input type="checkbox" autoComplete="off" className="mt-1 size-5 shrink-0 accent-teal-700"
                checked={saved.includes(key)} onChange={(e) => toggle(key, e.target.checked)} />
              {prompts[key]}
            </label>
          ))}
        </fieldset>
        <div className="self-start rounded-xl border border-line bg-surface p-5">
          <p role="status" className={kicker}>My visit list · {saved.length} selected</p>
          <h3 className="mt-3 text-2xl font-semibold text-ink">{pair.map((g) => g.title).join(" & ")}</h3>
          <a className={link} href="#compare">Change guides</a>
          {saved.length ? (
            <>
              <ol className="my-3 list-decimal space-y-2 ps-5">{saved.map((key) => <li key={key}>{prompts[key]}</li>)}</ol>
              <div className="flex flex-wrap gap-4">
                <button className={primary} onClick={printList}>Print list</button>
                <button className={link} onClick={() => setSaved([])}>Clear questions</button>
              </div>
            </>
          ) : <p>Choose a question to start your list.</p>}
          <p className="mt-4 text-sm text-muted">Selections stay on this page and clear on reload. Print only on a trusted device.</p>
          <Link prefetch={false} className={link} href="/visit-checklist">Open the visit checklist →</Link>
        </div>
      </section>
      <div id="treatment-sheet" className="hidden">
        <h2 className="text-2xl font-semibold">Questions for my visit</h2>
        {pair.map((g) => <p key={g.slug} className="my-4"><strong>{g.title}</strong><br />{SITE.url}{g.href}<br />{g.review}</p>)}
        <ol className="list-decimal space-y-4 ps-5">{saved.map((key) => <li key={key}>{prompts[key]}</li>)}</ol>
        <p className="mt-6">PainMedicine.com · For discussion with a clinician.</p>
      </div>
    </>
  );
}
