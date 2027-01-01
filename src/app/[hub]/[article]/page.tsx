import figureMenus from "@/generated/figureMenus.json";
import { relatedGroups } from "@/lib/relatedGuides";
import ClinicalArt from "@/components/ClinicalArt";
import { guideCover } from "@/lib/guideCover";
import GuideIllustrations from "@/components/GuideIllustrations";
import GuideNextSteps from "@/components/GuideNextSteps";
import AcetaminophenNotice from "@/components/AcetaminophenNotice";
import UrgentNotice from "@/components/UrgentNotice";
import "./reader.css";
import "./diagrams.css";
import Breadcrumbs, { breadcrumbTrail } from "@/components/Breadcrumbs";
import PatientNextSteps from "@/components/PatientNextSteps";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ReviewByline from "@/components/ReviewByline";
import {
  aboutFor,
  guideEntity,
  medicalPageGraph,
} from "@/lib/schema";
import { pipelineDataset } from "@/components/future/PipelineTracker";
import { getHub } from "@/lib/hubs";
import { ALL_ARTICLES, getArticle } from "@/lib/articles";
import { ARTICLE_BODIES } from "@/components/bodies";
import { SITE, TREATMENT_COMPARISON, correctionHref } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import ArticleEmblem from "@/components/ArticleEmblem";
import ArticleToc from "@/components/ArticleToc";
import GuideFeedback from "@/components/GuideFeedback";
import GuideReader from "@/components/GuideReader";

export const dynamicParams = false;

// Send readers straight to the comparison or example, ahead of the full FAQ.
const sectionShortcuts: Record<string, { id: string; question: string }[]> = {
  "/conditions/low-back-pain": [
    { id: "red-flags", question: "How do I know if my back pain is serious?" },
    { id: "nerve-pain", question: "How do back pain, sciatica and spinal stenosis compare?" },
    { id: "imaging", question: "When can an MRI help?" },
    { id: "treatment", question: "What treatments can help?" },
    { id: "visit-questions", question: "What should I ask at my visit?" },
  ],
  "/conditions/sciatica": [
    { id: "red-flags", question: "When is sciatica an emergency?" },
    { id: "recognizing", question: "How can a clinician tell if this is sciatica?" },
    { id: "treatment", question: "How do injections and surgery compare with waiting?" },
    { id: "visit-questions", question: "How can I describe pain down my leg?" },
  ],
  "/conditions/spinal-stenosis": [
    { id: "urgent", question: "Which symptoms need emergency care?" },
    { id: "claudication", question: "Why does leaning forward help?" },
    { id: "surgery", question: "What can decompression surgery change?" },
    { id: "visit-questions", question: "How can I describe my walking limits?" },
  ],
  "/conditions/neuropathic-pain": [
    { id: "prompt-care", question: "When should I get medical help?" },
    { id: "broken-wiring", question: "How can numb skin hurt?" },
    { id: "feet-first", question: "Why do symptoms often start in the feet?" },
    { id: "treatment", question: "What can help nerve pain?" },
  ],
  "/conditions/arthritis-pain": [
    { id: "patterns", question: "What should I notice about stiffness and swelling?" },
    { id: "two-diseases", question: "How do osteoarthritis, rheumatoid arthritis and gout differ?" },
    { id: "xray-paradox", question: "Why doesn’t my X-ray explain my pain?" },
    { id: "treatment", question: "Which treatments can help?" },
  ],
  "/conditions/migraine": [
    { id: "diagnosis", question: "When is a headache or possible aura an emergency?" },
    { id: "phases", question: "What happens during a migraine attack?" },
    { id: "treatment", question: "How do attack treatment and prevention differ?" },
    { id: "headache-days", question: "How do I track headache days in a diary?" },
    { id: "visit-questions", question: "Which questions should I bring to my visit?" },
  ],
  "/conditions/tension-and-cluster-headache": [
    { id: "urgent", question: "Which headache symptoms need urgent care?" },
    { id: "compare", question: "How do tension and cluster headaches differ?" },
    { id: "overuse", question: "How can I track medicine use?" },
    { id: "cluster-treatment", question: "How are cluster headaches treated?" },
  ],
  "/conditions/diabetic-neuropathy": [
    { id: "feet", question: "Which foot changes need prompt care?" },
    { id: "screening", question: "How does a clinician check for nerve damage?" },
    { id: "two-jobs", question: "What can help diabetic nerve pain?" },
    { id: "visit-questions", question: "Which questions should I bring to a foot exam?" },
  ],
  "/conditions/knee-and-hip-osteoarthritis": [
    { id: "specialist", question: "When should I seek same-day care?" },
    { id: "foundation", question: "How can exercise help?" },
    { id: "injections", question: "What can knee or hip injections do?" },
    { id: "replacement", question: "When is joint replacement an option?" },
    { id: "visit-questions", question: "What should I ask about my treatment options?" },
  ],
  "/future-of-pain-medicine/neuromodulation": [
    { id: "old-idea", question: "Does it help low back pain?" },
    { id: "cant-feel", question: "What about diabetic nerve pain?" },
    { id: "precise", question: "How do DRG and PNS differ?" },
    { id: "no-surgery", question: "Can I avoid an implant?" },
    { id: "listen", question: "Is closed-loop stimulation AI?" },
    { id: "arc", question: "What risks and costs should I ask about?" },
  ],
  "/future-of-pain-medicine/regenerative-medicine": [
    { id: "relief", question: "How much pain relief?" },
    { id: "quality", question: "Does quality of life improve?" },
    { id: "global", question: "How many people could benefit?" },
    { id: "teams", question: "Who studied these treatments?" },
    { id: "safety", question: "What should I ask a clinic?" },
  ],
  "/future-of-pain-medicine/psychedelics": [
    { id: "fibromyalgia", question: "What changed in fibromyalgia?" },
    { id: "headaches", question: "What about migraine and cluster headache?" },
    { id: "ketamine", question: "How is ketamine different?" },
    { id: "plasticity", question: "Can pain pathways change?" },
    { id: "safety", question: "What are the risks?" },
  ],
  "/future-of-pain-medicine/longevity": [
    { id: "metformin", question: "Does metformin help knee pain?" },
    { id: "aging", question: "Can a test explain my pain?" },
    { id: "senolytics", question: "Do senolytics work?" },
    { id: "nad", question: "What about NAD+ boosters?" },
    { id: "ldn", question: "Does LDN help fibromyalgia?" },
    { id: "goals", question: "How can I judge a claim?" },
  ],
  "/future-of-pain-medicine/glp-1": [
    { id: "knee", question: "How much did knee pain improve?" },
    { id: "weight", question: "Can pain improve without weight loss?" },
    { id: "tirzepatide", question: "What about inflammatory arthritis?" },
    { id: "fibromyalgia", question: "Does it help fibromyalgia?" },
    { id: "safety", question: "Which risks should I discuss?" },
  ],
  "/future-of-pain-medicine/microbiome": [
    { id: "gut-brain", question: "How do the gut and brain communicate?" },
    { id: "migraine", question: "Can probiotics prevent migraine?" },
    { id: "fibromyalgia", question: "Do they help fibromyalgia?" },
    { id: "diet", question: "What did diet changes achieve?" },
    { id: "nerve-pain", question: "What about nerve pain?" },
    { id: "testing", question: "Is a stool test useful?" },
  ],
  "/future-of-pain-medicine/neuroinflammation": [
    { id: "microglia", question: "How can immune cells affect pain?" },
    { id: "scans", question: "Can a scan measure pain?" },
    { id: "back-pain", question: "Did minocycline ease back pain?" },
    { id: "migraine", question: "Did ibudilast help migraine?" },
    { id: "evidence", question: "What did treatment trials find?" },
    { id: "visit", question: "What should I ask my clinician?" },
  ],
  "/future-of-pain-medicine/mitochondria": [
    { id: "energy", question: "How do cells use energy?" },
    { id: "markers", question: "What did blood tests show?" },
    { id: "fatigue", question: "Did CoQ10 reduce fatigue?" },
    { id: "migraine", question: "Did migraine attacks decrease?" },
    { id: "neuropathy", question: "What about diabetic nerve pain?" },
    { id: "safety", question: "Which interactions matter?" },
  ],
  "/future-of-pain-medicine/precision-pain-medicine": [
    { id: "genes", question: "What can CYP2D6 tell me?" },
    { id: "trials", question: "Did testing improve pain?" },
    { id: "safety", question: "Which tests flag safety risks?" },
    { id: "mechanism", question: "Can care improve without DNA testing?" },
    { id: "biomarkers", question: "Can biomarkers predict recovery?" },
    { id: "fit", question: "What should I ask before paying?" },
  ],
  "/future-of-pain-medicine/epigenetics": [
    { id: "marks", question: "What is DNA methylation?" },
    { id: "fibromyalgia", question: "Can a test identify fibromyalgia?" },
    { id: "surgery", question: "Can DNA marks predict pain after surgery?" },
    { id: "yoga", question: "What changed after yoga?" },
    { id: "therapy", question: "What is ST-503?" },
    { id: "clocks", question: "Can a biological age test guide care?" },
  ],
  "/future-of-pain-medicine/peptides": [
    { id: "knee", question: "What does 11 out of 12 mean?" },
    { id: "research", question: "How many people have been studied?" },
    { id: "tb500", question: "Was TB-500 tested?" },
    { id: "hormones", question: "What about CJC-1295 and ipamorelin?" },
    { id: "safety", question: "What are the risks?" },
  ],
  "/future-of-pain-medicine/growth-hormone": [
    { id: "fibromyalgia", question: "How did HGH compare with placebo?" },
    { id: "timing", question: "Why did later results look better?" },
    { id: "joints", question: "What about knee or shoulder pain?" },
    { id: "risks", question: "Can HGH cause pain?" },
  ],
  "/future-of-pain-medicine/pipeline": [
    { id: "compare-candidates", question: "Which companies and treatments are in the tracker?" },
    { id: "pipeline-stage-board", question: "How far along is each treatment?" },
    { id: "mavatrep", question: "What did mavatrep studies find for knee pain?" },
  ],
  "/understanding-pain/why-does-pain-come-and-go": [
    { id: "urgent", question: "Can pain be urgent even if it stops?" },
    { id: "between", question: "What happens between episodes?" },
    { id: "clues", question: "What might explain the timing?" },
    { id: "flare", question: "What can I do during a flare?" },
    { id: "diary", question: "What should I write down?" },
  ],
  "/what-is-pain-medicine/what-does-a-pain-management-doctor-do": [
    { id: "assessment", question: "How does the doctor assess my pain?" },
    { id: "tests", question: "Will I need an MRI or other tests?" },
    { id: "options", question: "What treatments might we discuss?" },
    { id: "follow-up", question: "How will we know if the plan works?" },
    { id: "coordination", question: "Who looks after me between visits?" },
  ],
  "/what-is-pain-medicine/when-to-see-a-pain-specialist": [
    { id: "urgent", question: "What needs urgent care?" },
    { id: "timing", question: "Do I have to wait three months?" },
    { id: "signs", question: "When should I ask about a referral?" },
    { id: "route", question: "Would a different specialist help?" },
    { id: "review", question: "What if I’m asked to wait?" },
  ],
  "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain": [
    { id: "start", question: "Who should I call first?" },
    { id: "specialties", question: "Which specialist fits my question?" },
    { id: "referral", question: "Do I need a referral?" },
    { id: "request", question: "How do I ask for a referral?" },
    { id: "waiting", question: "Who handles my care while I wait?" },
  ],
  "/understanding-pain/pain-despite-normal-tests": [
    { id: "results", question: "What did the test check?" },
    { id: "causes", question: "Why might pain continue?" },
    { id: "care", question: "When should I get checked again?" },
    { id: "testing", question: "Would another test help?" },
    { id: "visit", question: "What can I ask at my next visit?" },
  ],
  "/understanding-pain/acute-vs-chronic-pain": [
    { id: "acute", question: "How long does pain last?" },
    { id: "chronic", question: "When does pain become chronic?" },
    { id: "review", question: "When should I get help?" },
    { id: "why-different", question: "Why does a healed injury still hurt?" },
    { id: "reprocessing", question: "What did a five-year study find?" },
    { id: "hope", question: "How can I track recovery?" },
  ],
  "/understanding-pain/why-does-my-body-ache-all-over": [
    { id: "urgent", question: "When do body aches need urgent care?" },
    { id: "onset", question: "What changed before the aches started?" },
    { id: "persistent", question: "What if I wake up stiff?" },
    { id: "relief", question: "What can help mild aches?" },
    { id: "visit", question: "When should I make an appointment?" },
  ],
  "/understanding-pain/burning-tingling-pins-and-needles": [
    { id: "emergency", question: "When is numbness an emergency?" },
    { id: "temporary", question: "Why does a foot fall asleep?" },
    { id: "patterns", question: "What does the location tell me?" },
    { id: "protect", question: "How can I protect numb skin?" },
    { id: "visit", question: "What should I tell my clinician?" },
  ],
  "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain": [
    { id: "compare", question: "How do the symptoms compare?" },
    { id: "nerve", question: "What does nerve pain feel like?" },
    { id: "muscle", question: "Could it be a muscle strain?" },
    { id: "joint", question: "What does morning stiffness mean?" },
    { id: "treatment", question: "Which treatments can help?" },
    { id: "care", question: "When should I get medical care?" },
  ],
  "/understanding-pain/why-does-my-skin-hurt-to-touch": [
    { id: "care", question: "When should I get help?" },
    { id: "touch", question: "Why can a gentle touch hurt?" },
    { id: "patterns", question: "What might explain the pattern?" },
    { id: "comfort", question: "How can I make contact more comfortable?" },
    { id: "visit", question: "What should I tell my clinician?" },
  ],
  "/understanding-pain/pain-on-one-side-of-the-body": [
    { id: "emergency", question: "When should I call emergency services?" },
    { id: "side", question: "Does it matter which side hurts?" },
    { id: "patterns", question: "What if pain stays in one area?" },
    { id: "abdomen", question: "What about flank or belly pain?" },
    { id: "visit", question: "What should I tell a clinician?" },
  ],
  "/understanding-pain/pain-and-sleep": [
    { id: "night", question: "Why does pain build at night?" },
    { id: "care", question: "When do I need medical care?" },
    { id: "legs", question: "Why do my legs hurt at night?" },
    { id: "tonight", question: "What can I try tonight?" },
    { id: "both-ways", question: "Can poor sleep worsen pain?" },
    { id: "what-helps", question: "Does CBT-I help with pain?" },
    { id: "diary", question: "What should I track?" },
  ],
  "/understanding-pain/why-do-i-wake-up-in-pain": [
    { id: "care", question: "When should I get help today?" },
    { id: "duration", question: "How long does stiffness last?" },
    { id: "location", question: "Where do you feel it first?" },
    { id: "relief", question: "What can I try when I get up?" },
    { id: "track", question: "What should I write down?" },
  ],
  "/understanding-pain/why-does-pain-move-around-my-body": [
    { id: "care", question: "When do I need urgent care?" },
    { id: "patterns", question: "Did the first spot stop hurting?" },
    { id: "joints", question: "Why does pain shift between joints?" },
    { id: "other", question: "What if pain travels or feels widespread?" },
    { id: "track", question: "What should I record?" },
  ],
  "/understanding-pain/measuring-pain": [
    { id: "pain-scale", question: "How do I choose a number from 0 to 10?" },
    { id: "rating-examples", question: "How do I rate pain that changes during the day?" },
    { id: "weekly-diary", question: "Where can I print a weekly pain diary?" },
    { id: "describe-better", question: "What should I tell my clinician besides the number?" },
    { id: "tools", question: "What other scales do clinicians use?" },
  ],
  "/treatments/cannabis-and-cannabinoids": [
    { id: "evidence", question: "How much does nerve pain improve?" },
    { id: "cbd", question: "Does CBD help arthritis or fibromyalgia?" },
    { id: "balance", question: "How often do people benefit?" },
    { id: "risks", question: "What are the long-term risks?" },
    { id: "guidance", question: "What do guidelines say?" },
    { id: "whats-coming", question: "What about CBG and CBN?" },
  ],
  "/treatments/antidepressants-and-anticonvulsants": [
    { id: "compare", question: "How do four common nerve pain medicines compare?" },
    { id: "gabapentin-vs-pregabalin", question: "How do gabapentin and pregabalin differ?" },
    { id: "duloxetine-vs-pregabalin", question: "What if gabapentin gives too little relief for diabetic nerve pain?" },
    { id: "review", question: "What should I track before my follow-up?" },
    { id: "numbers", question: "How much more relief did people get than with placebo?" },
    { id: "risks", question: "Which side effects need urgent help?" },
  ],
  "/treatments/tapering-opioids": [
    { id: "visit-plan", question: "What should I ask before a taper?" },
    { id: "withdrawal", question: "What can withdrawal feel like?" },
    { id: "stuck", question: "What if the taper is not working?" },
  ],
  "/treatments/joint-steroid-injections": [
    { id: "numbers", question: "How long might a knee injection help?" },
    { id: "limits", question: "What are the risks?" },
    { id: "fit", question: "What should I ask before a cortisone shot?" },
  ],
  "/treatments/intrathecal-pumps": [
    { id: "who", question: "Who might benefit from a pump?" },
    { id: "risks", question: "What can go wrong with a pump?" },
    { id: "fit", question: "How should I plan for refills and alarms?" },
  ],
  "/treatments/acetaminophen-and-nsaids": [
    { id: "compare", question: "How do Advil, Aleve and Tylenol compare?" },
    { id: "ibuprofen-vs-naproxen", question: "Which lasts longer, ibuprofen or naproxen?" },
    { id: "sprain", question: "Does swelling mean I need an NSAID?" },
    { id: "acetaminophen", question: "How can I avoid taking acetaminophen twice?" },
    { id: "nsaids", question: "Who should ask before taking a pain reliever?" },
    { id: "which", question: "How long can I treat pain at home?" },
  ],
  "/treatments/pain-management-without-opioids": [
    { id: "choices", question: "Which options fit my kind of pain?" },
    { id: "evidence", question: "What did the SPACE trial find?" },
    { id: "safety", question: "What risks should I check?" },
    { id: "current", question: "What if I already take an opioid?" },
    { id: "progress", question: "How can I track progress?" },
  ],
  "/treatments/medications-for-pain": [
    { id: "types", question: "Which group does my pain medicine belong to?" },
    { id: "everyday", question: "Which pain relievers reduce inflammation?" },
    { id: "nerve-pain", question: "Which medicines can help nerve pain?" },
    { id: "muscle-relaxants", question: "Do muscle relaxants help muscle pain?" },
  ],
  "/understanding-pain/the-placebo-effect": [
    { id: "psychology", question: "How do expectation and conditioning affect pain?" },
    { id: "example", question: "What did a real placebo study find?" },
    { id: "placebo-vs-placebo-effect", question: "How is a placebo response different from a placebo effect?" },
    { id: "nocebo", question: "How does the nocebo effect differ?" },
  ],
  "/treatments/interventional-procedures": [
    { id: "specialist", question: "What does an interventional pain specialist do?" },
    { id: "procedure-guides", question: "Which procedure did my clinician mention?" },
    { id: "risks", question: "What should I ask about risks and recovery?" },
    { id: "window-rule", question: "How long could relief last?" },
  ],
};

export function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ hub: a.hub, article: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string; article: string }>;
}): Promise<Metadata> {
  const { hub, article } = await params;
  const a = getArticle(hub, article);
  if (!a) return {};
  return pageMetadata({
    title: a.seoTitle ?? a.title,
    description: a.description,
    path: `/${a.hub}/${a.slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ hub: string; article: string }>;
}) {
  const { hub, article } = await params;
  const a = getArticle(hub, article);
  if (!a) notFound();

  const parentHub = getHub(a.hub);
  const parentTitle = parentHub?.title ?? "Understanding pain";
  const titles = (figureMenus as Record<string, string[]>)[a.slug] ?? [];
  const Body = ARTICLE_BODIES[a.slug];
  const articlePath = `/${a.hub}/${a.slug}`;
  const correction = correctionHref(articlePath);
  const engagementArticle =
    a.slug === "interventional-procedures" || a.slug === "pipeline"
      ? a.slug
      : undefined;

  const showOverdoseNotice = a.slug === "pain-medicines-and-liver-disease" || a.slug === "medication-organ-safety";

  const questions = a.faqs.map(({ question }, index) => ({
    question,
    id: `guide-question-${index + 1}`,
  }));
  // Lead with the existing warning-sign question without reordering the FAQ itself.
  const shortcuts = sectionShortcuts[articlePath] ?? questions.slice(0, 3);
  const priority = shortcuts.findIndex(({ question }) => question === "How do I know if my back pain is serious?");
  if (priority > 0) {
    shortcuts.unshift(...shortcuts.splice(priority, 1));
  }

  const entity = guideEntity(a.hub, a.slug, a.title);
  const trail = breadcrumbTrail({ segments: [a.hub, a.slug], currentLabel: a.title });

  return (
    <article data-toc-root className="clinical-guide pb-14">
      <JsonLd
        data={medicalPageGraph({
          title: a.title,
          description: a.description,
          path: articlePath,
          lastUpdated: a.lastUpdated,
          publishedAt: a.publishedAt,
          review: a.review,
          status: a.status,
          about: entity ? undefined : aboutFor(a.hub, a.title, true),
          citations: a.references,
        }, {
          trail,
          entities: entity ? [entity] : [],
          // Same array the visible FAQ section below maps over.
          faqs: a.faqs,
          extra: a.hub === "future-of-pain-medicine" && a.slug === "pipeline" && pipelineDataset(),
        })}
      />

      <header className="guide-hero">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="guide-intro">
            <Breadcrumbs trail={trail} />
            <h1 className="editorial-title">{a.title}</h1>
            <div className="no-print flex flex-wrap items-center gap-x-5 text-base font-semibold text-brand-strong">
              <a className="illustration-jump hover:underline" href="#guide-illustrations">
                Illustrations <span aria-hidden="true">↓</span>
              </a>
              {a.related.length > 0 && (
                <a className="hover:underline" href="#related-heading">
                  Related guides <span aria-hidden="true">↓</span>
                </a>
              )}
              {a.references.length > 0 && (
                <a className="hover:underline" href="#refs-heading">
                  {a.references.length} {a.references.length === 1 ? "reference" : "references"} <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="guide-cover no-print">
          <ClinicalArt src={guideCover(a)} eager className="object-cover" />
        </div>
      </header>
      <GuideReader key={articlePath} engagementArticle={engagementArticle} />
      <div className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
          <div className="guide-notices mt-5 grid gap-3 lg:grid-cols-2 lg:gap-6">
            {hub === "conditions" && (
              <UrgentNotice slug={a.slug} />
            )}
            {showOverdoseNotice && <AcetaminophenNotice />}
            <div className={hub === "conditions" || showOverdoseNotice ? "" : "lg:col-span-2"}>
              <ReviewByline
                status={a.status}
                review={a.review}
                lastUpdated={a.lastUpdated}
                publishedAt={a.publishedAt}
                hub={a.hub}
                referencesHref="#refs-heading"
              />
            </div>
          </div>
          {a.slug === "your-first-visit" && (
            <Link href="/visit-checklist" className="no-print inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">
              Printable first visit checklist
            </Link>
          )}
        </div>
      </div>

      <div className="guide-layout mx-auto grid max-w-6xl gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:pt-10">
        <aside className="no-print hidden lg:block">
          <ArticleToc variant="rail" engagementArticle={engagementArticle} />
        </aside>
        <div className="mx-auto min-w-0 w-full max-w-[var(--editorial-measure)]">
          <div className="mb-3 flex flex-wrap items-center gap-x-4">
            <span className="guide-label">The short answer</span>
            <span className="guide-estimate text-sm text-subtle" />
          </div>
          <p id="guide-summary" tabIndex={-1} className="scroll-mt-[var(--sticky-clearance)] guide-answer editorial-reading text-body">{a.answer}</p>
          {shortcuts.length > 0 && (
            <nav data-quick-questions="" aria-label="Quick questions" className="no-print mt-7">
              <h2 className="mb-2 text-2xl font-semibold tracking-tight text-ink">Common questions</h2>
              {shortcuts.map(({ question, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-3 font-semibold text-brand-strong hover:underline sm:text-lg"
                >
                  {question}
                  <span aria-hidden="true" className="shrink-0">↓</span>
                </a>
              ))}
            </nav>
          )}
          <GuideIllustrations titles={titles} />
          {(hub === "conditions" || hub === "treatments") && (
            <p className="mt-6">
              <Link href="/what-is-pain-medicine/your-first-visit" className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                What to ask your clinician
              </Link>
            </p>
          )}

          <PatientNextSteps path={articlePath} />

          {Body && (
            <div className="guide-copy editorial-reading mt-6 sm:mt-10">
              <Body article={a} />
            </div>
          )}

          {hub === "conditions" && (
            <section
              aria-labelledby="appointment-heading"
              className="mt-12 max-w-[65ch] rounded-xl border border-line bg-paper/70 px-5 py-5"
            >
              <h2
                id="appointment-heading"
                className="text-xl font-bold tracking-tight text-ink"
              >
                What an appointment looks like
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A pain-medicine evaluation typically starts with a focused history
                of how your symptoms began, what makes them better or worse, a
                targeted physical exam, and a review of prior imaging or treatments.{" "}
                <Link
                  href="/what-is-pain-medicine/your-first-visit"
                  className="font-semibold text-brand hover:underline"
                >
                  Read what to expect at your first visit →
                </Link>
              </p>
            </section>
          )}

          <section
            aria-labelledby="faq-heading"
            className="mt-14 border-t border-line pt-10"
          >
            <h2
              id="faq-heading"
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink"
            >
              Frequently asked questions
            </h2>
            <dl className="editorial-reading mt-6 space-y-6">
              {a.faqs.map((f, index) => (
                <div key={f.question} id={questions[index].id} tabIndex={-1}>
                  <dt className="font-semibold text-ink">{f.question}</dt>
                  <dd className="mt-2 text-body">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="refs-heading" className="mt-12 rounded-2xl border border-note-line bg-note p-4 sm:p-6">
            <h2
              id="refs-heading"
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink"
            >
              References
            </h2>
            <p className="mt-2 text-base text-muted">
              <Link className="font-semibold text-brand-strong underline underline-offset-4" href="/about#editorial-policy">
                How we choose sources and review guides
              </Link>
            </p>
            <details open className="mt-3 border-y border-line">
              <summary className="min-h-11 cursor-pointer py-2.5 font-semibold text-brand-strong">
                Source list ({a.references.length})
              </summary>
              <ol role="list" className="editorial-reading divide-y divide-line border-t border-line">
                {a.references.map((ref, i) => (
                  <li key={ref.url} className="flex gap-3 py-3">
                    <span aria-hidden="true" className="w-7 shrink-0 text-subtle tabular-nums">{i + 1}.</span>
                    <span className="min-w-0 wrap-anywhere">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
                      >
                        {ref.title}
                      </a>
                      <span className="text-subtle"> – {ref.source}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </details>
          </section>

          <GuideFeedback key={articlePath} />
          {a.related.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-12">
              <div className="flex flex-wrap items-center justify-between gap-x-4">
                <h2 id="related-heading" tabIndex={-1}
                  className="scroll-mt-[var(--sticky-clearance)] text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink">
                  Related guides
                </h2>
                <a href="#guide-summary" className="no-print inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                  Back to summary ↑
                </a>
              </div>
              {relatedGroups(a.related).map(({ id, title, items }) => (
                <div key={id} className="mt-6">
                  <h3 id={`related-${id}`} tabIndex={-1} className="mb-1 scroll-mt-[var(--sticky-clearance)] text-xl font-semibold text-ink">{title}</h3>
                  <ul role="list">
                    {items.map((r) => (
                      <li key={r.href}>
                        <Link
                          href={r.href}
                          className="group flex gap-3 rounded-xl py-4 transition-colors hover:bg-paper focus-visible:bg-paper sm:gap-4 sm:px-3"
                        >
                          <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-lg bg-plate">
                            <ArticleEmblem
                              slug={r.href.split("/").filter(Boolean).pop() ?? ""}
                              className="size-7"
                            />
                          </span>
                          <span className="flex min-w-0 flex-col gap-1 wrap-anywhere">
                            <span className="font-semibold text-ink group-hover:text-brand">
                              {r.title}
                            </span>
                            <span className="text-base leading-relaxed text-muted">{r.blurb}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {parentHub && !a.related.some(({ href }) => href === `/${a.hub}`) && (
                <Link href={`/${a.hub}`} className="inline-flex min-h-11 items-center font-semibold text-brand-strong underline underline-offset-4">
                  Back to {parentTitle}
                </Link>
              )}
            </section>
          )}
          <GuideNextSteps article={a} />

          {(hub === "conditions" || hub === "treatments") && (
            <nav aria-label="Help with pain medicine" className="mt-8 flex flex-wrap gap-x-5 border-t border-line">
              {articlePath !== TREATMENT_COMPARISON.href &&
                !a.related.some(({ href }) => href === TREATMENT_COMPARISON.href) && (
                  <Link href={TREATMENT_COMPARISON.href} className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">
                    {TREATMENT_COMPARISON.label}
                  </Link>
                )}
              <Link href="/find-help" className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">Find a pain specialist</Link>
              <Link href="/glossary" className="inline-flex min-h-11 items-center text-brand-strong underline underline-offset-4">Look up a pain term</Link>
            </nav>
          )}

          <p className="mt-12 border-t border-line pt-6 text-sm text-subtle">
            This page is educational and is not a substitute for professional
            medical advice. Talk with a qualified clinician about your own
            situation. {SITE.shortName} does not provide treatment or dosing
            guidance.
            {" "}Spotted something inaccurate or out of date?{" "}
            <a href={correction} className="font-medium text-brand-strong underline underline-offset-2">
              {SITE.editorialEmail ? "Email a correction" : "Report a correction on GitHub"}
            </a>
            .{!SITE.editorialEmail && " GitHub reports are public. Leave out personal and medical details."}
          </p>
        </div>
      </div>
    </article>
  );
}
