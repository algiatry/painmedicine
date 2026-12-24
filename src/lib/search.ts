import { researchTopics, studyTitle } from "./researchTopics";
import { observatory } from "./observatory";
import { verifiedReviewer, type PageMeta } from "./schema";
import { HUBS } from "./hubs";
import { ALL_ARTICLES } from "./articles";
import { GLOSSARY, termSlug } from "./glossary";

/**
 * Site search. The index is built from the same typed records the pages are
 * rendered from, served once as static JSON (/search-index.json), and ranked
 * locally in the header. The full results page ranks submitted GET queries on the server.
 */
export type SearchEntry = {
  /** Title shown in results. */
  title: string;
  href: string;
  /** Section label, e.g. "Conditions" or "Glossary". */
  section: string;
  /** One or two sentences shown under the title. */
  summary: string;
  reviewLabel?: "Medically reviewed" | "Not yet medically reviewed" | "In editorial review";
  /** Extra searchable text that is matched but never displayed. */
  body: string;
  /** Everyday words people type for this page; ranked like the title. */
  aliases?: string;
};

const SECTION: Record<string, string> = {
  "what-is-pain-medicine": "The specialty",
  "understanding-pain": "Understanding pain",
  treatments: "Treatments",
  conditions: "Conditions",
  "future-of-pain-medicine": "Future of pain medicine",
};

/**
 * What people type. Each alias names something the page itself
 * covers – this is a ranking aid, never a promise of content that isn't there.
 */
export const ALIASES: Record<string, string> = {
  "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain": "which doctor for pain what specialist should I see referral pain management referrals neurologist rheumatologist orthopedist physiatrist rehabilitation physician prior authorization",
  "/what-is-pain-medicine/what-does-a-pain-management-doctor-do": "what does a pain doctor do what do pain management doctors do pain specialist tests injections prescriptions refills follow up",
  "/what-is-pain-medicine/when-to-see-a-pain-specialist": "when should I see a pain specialist when to see a pain management doctor how long to wait referral timing signs need pain clinic",
  "/what-is-pain-medicine": "pain management pain specialist pain clinic",
  "/what-is-pain-medicine/your-first-visit": "first appointment what to bring questions to ask my doctor",
  "/understanding-pain": "understanding pain definition meaning",
  "/understanding-pain/why-does-pain-come-and-go": "intermittent pain comes and goes recurring pain on and off pain flares flare ups attacks episodes pain free days intermittent claudication",
  "/understanding-pain/pain-despite-normal-tests": "pain with normal scan normal MRI still hurts blood tests normal lab results negative tests unexplained pain nothing shows up",
  "/understanding-pain/acute-vs-chronic-pain": "how long does pain last why does pain persist after healing healed injury still hurts chronic pain duration neuroplasticity pain memory three months",
  "/understanding-pain/why-does-pain-move-around-my-body": "migratory joint pain moves around body shifting aches traveling pain wandering pain moves from joint to joint palindromic rheumatism",
  "/understanding-pain/measuring-pain": "numeric rating scale NRS pain score chart faces average worst pain 0 to 10",
  "/understanding-pain/the-placebo-effect": "placebo effect psychology example placebo response sugar pill expectation conditioning pain cream placebo analgesia",
  "/understanding-pain/why-does-my-body-ache-all-over": "body aches without fever whole body hurts aching all over sore muscles after exercise flu aches polymyalgia rheumatica",
  "/understanding-pain/burning-tingling-pins-and-needles": "paresthesia pins and needles tingling hands numb fingers burning feet numbness foot falls asleep",
  "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain": "myalgia arthralgia neuropathic pain stiffness tenderness crepitus symptom comparison",
  "/understanding-pain/why-does-my-skin-hurt-to-touch": "skin hurts to touch without rash painful light touch scalp tenderness hair hurts clothing hurts sensitive skin allodynia vs hyperalgesia",
  "/understanding-pain/pain-on-one-side-of-the-body": "left side pain right side pain one sided body pain unilateral pain flank pain whole left side hurts whole right side hurts",
  "/understanding-pain/pain-and-sleep": "why do my legs hurt at night nocturnal leg cramps calf cramps restless legs syndrome RLS why is pain worse at night nighttime pain wakes me up burning feet at night nerve pain at bedtime trouble sleeping sleep problems insomnia CBT-I circadian rhythm",
  "/understanding-pain/why-do-i-wake-up-in-pain": "morning stiffness stiff joints in the morning waking up sore stiff hands on waking morning back pain heel pain first steps plantar fasciitis",
  "/understanding-pain/central-sensitization": "sensitisation nociplastic amplified pain hypersensitivity",
  "/conditions": "pain atlas body map body areas",
  "/conditions/low-back-pain": "lower back pain my back hurts backache back ache lumbar spine back pain vs sciatica MRI",
  "/conditions/sciatica": "pain down my leg shooting pain down leg pinched nerve leg pain herniated disc slipped disc radiculopathy",
  "/conditions/neuropathic-pain": "nerve pain burning feet pins and needles neuropathy burning tingling numbness",
  "/conditions/migraine": "headache headaches",
  "/conditions/tension-and-cluster-headache":
    "head hurts headache headaches tension headache stress headache rebound headache medication overuse",
  "/conditions/arthritis-pain": "osteoarthritis rheumatoid joint pain",
  "/conditions/knee-and-hip-osteoarthritis": "pain in my knees knee pain hip pain knee arthritis knee osteoarthritis hip arthritis knee replacement surgery questions cortisone shot glucosamine prp",
  "/conditions/fibromyalgia": "fibro widespread pain",
  "/conditions/persistent-postsurgical-pain": "pain after surgery operation postoperative",
  "/conditions/diabetic-neuropathy": "diabetes nerve pain feet peripheral neuropathy diabetic foot exam checklist burning numb toes",
  "/conditions/spinal-stenosis": "narrowing spine neurogenic claudication heavy legs when walking leaning forward shopping cart sign",
  "/conditions/crps": "complex regional pain syndrome reflex sympathetic dystrophy rsd",
  "/conditions/tmj-disorders": "jaw pain jaw clicking jaw hurts temporomandibular",
  "/conditions/chronic-pelvic-pain": "pelvis pelvic floor",
  "/conditions/central-post-stroke-pain": "stroke thalamic pain",
  "/conditions/shoulder-pain": "rotator cuff frozen shoulder",
  "/conditions/trigeminal-neuralgia": "facial pain face pain tic douloureux electric shock",
  "/conditions/shingles-pain": "herpes zoster phn nerve pain after shingles rash vaccine shingrix",
  "/conditions/neck-pain": "cervical spine pinched nerve arm",
  "/treatments": "pain treatment options treatment explorer",
  "/treatments/comparing-your-options":
    "compare pain treatments treatment comparison compare my options",
  "/treatments/cannabis-and-cannabinoids": "marijuana weed THC CBD CBD oil medical marijuana hemp cannabidiol tetrahydrocannabinol CBG cannabigerol CBN cannabinol cannabis for nerve pain",
  "/treatments/pain-management-without-opioids": "nonopioid pain relief non opioid pain medications alternatives to opioids chronic pain without narcotics SPACE trial",
  "/treatments/medications-for-pain":
    "common painkillers pain relievers classes list types of pain meds analgesics medicine drugs pills nsaids ibuprofen acetaminophen tylenol gabapentin",
  "/treatments/cgrp-and-headache-treatments":
    "cgrp rimegepant aimovig nurtec ubrelvy qulipta ajovy emgality vyepti gepants triptans botox reyvow lasmiditan migraine medication headache meds zavzpret",
  "/treatments/antidepressants-and-anticonvulsants":
    "nerve pain medication names prescription medicines for neuropathy antidepressants anticonvulsants gabapentin vs pregabalin pregabalin vs duloxetine gabapentin vs duloxetine lyrica cymbalta neurontin duloxetine amitriptyline elavil nerve pain meds gabapentinoids snri",
  "/treatments/topicals-for-pain":
    "voltaren diclofenac gel lidocaine patch capsaicin qutenza aspercreme salonpas topical nsaid icy hot",
  "/treatments/pain-medicines-and-kidney-disease": "kidney disease ckd egfr renal function medication safety",
  "/treatments/pain-medicines-and-liver-disease": "liver disease cirrhosis apap acetaminophen tylenol",
  "/treatments/medication-organ-safety": "duplicate ingredients drug facts labels APAP side effects liver kidney stomach tylenol ibuprofen nsaids",
  "/treatments/interventional-procedures":
    "interventional pain specialist interventional pain management injections epidural steroid nerve block radiofrequency ablation spinal cord stimulator",
  "/treatments/nerve-blocks-and-rfa":
    "rfa radiofrequency ablation nerve block medial branch facet injection rhizotomy denervation genicular",
  "/treatments/epidural-steroid-injections":
    "epidural steroid injection esi cortisone shot in the back transforaminal interlaminar sciatica injection",
  "/treatments/muscle-relaxants-for-pain":
    "flexeril cyclobenzaprine soma carisoprodol robaxin methocarbamol skelaxin zanaflex tizanidine muscle spasm",
  "/treatments/joint-steroid-injections":
    "cortisone shot steroid injection knee hip shoulder joint injection kenalog depomedrol",
  "/treatments/suzetrigine":
    "journavx vx-548 nav1.8 vertex new pain pill suzetrigine",
  "/treatments/acetaminophen-and-nsaids":
    "tylenol vs advil vs aleve motrin ibuprofen vs naproxen vs acetaminophen aspirin paracetamol nsaid acetaminophen",
  "/treatments/movement-as-medicine":
    "exercise for pain physical therapy gym walking yoga tai chi",
  "/treatments/pacing-for-pain":
    "pacing boom bust flare activity pacing energy envelope",
  "/treatments/cbt-and-mindfulness-for-pain":
    "cbt mindfulness mbsr act pain psychology cognitive behavioral",
  "/treatments/complementary-pain-treatments":
    "acupuncture tens chiropractic spinal manipulation dry needling",
  "/treatments/vertebroplasty-and-kyphoplasty":
    "vertebroplasty kyphoplasty cement spine compression fracture balloon kypho",
  "/treatments/intrathecal-pumps":
    "pain pump intrathecal morphine ziconotide prialt implantable pump",
  "/treatments/physical-and-behavioral-therapies": "physical therapy exercise cbt mindfulness pacing",
  "/treatments/opioid-stewardship": "addiction dependence overdose naloxone",
  "/treatments/tapering-opioids": "taper tapering withdrawal coming off opioids stopping reduce dose wean weaning",
  "/treatments/buprenorphine-for-pain": "butrans belbuca suboxone",
  "/future-of-pain-medicine/regenerative-medicine": "regenerative medicine PRP platelet rich plasma stem cell injections exosomes dextrose prolotherapy knee osteoarthritis tendon quality of life",
  "/future-of-pain-medicine/psychedelics": "psilocybin LSD psychedelics psychedelic therapy magic mushrooms microdosing cluster headache migraine fibromyalgia neuroplasticity",
  "/future-of-pain-medicine/longevity": "longevity anti aging metformin knee pain low dose naltrexone LDN fibromyalgia NAD+ nicotinamide riboside senolytics biological age mitochondria inflammation",
  "/future-of-pain-medicine/glp-1": "GLP-1 GLP1 semaglutide Wegovy Ozempic tirzepatide Zepbound Mounjaro liraglutide knee arthritis weight loss fibromyalgia STEP 9",
  "/future-of-pain-medicine/microbiome": "gut microbiome microbiota probiotics prebiotics synbiotics gut brain axis low FODMAP gut bacteria migraine fibromyalgia stool testing",
  "/future-of-pain-medicine/neuroinflammation": "neuroinflammation neuro inflammation brain inflammation microglia glial cells astrocytes cytokines neuroimmune TSPO PET minocycline ibudilast pentoxifylline",
  "/future-of-pain-medicine/mitochondria": "mitochondrial dysfunction mitochondria ATP cellular energy coenzyme Q10 CoQ10 ubiquinone fibromyalgia migraine neuropathy fatigue",
  "/future-of-pain-medicine/precision-pain-medicine": "precision pain medicine personalized prescribing personalised pharmacogenomics pharmacogenetics PGx CYP2D6 genetic testing codeine tramadol HLA-B",
  "/future-of-pain-medicine/epigenetics": "epigenetics epigenetic clocks DNA methylation gene expression biological age yoga fibromyalgia ST-503",
  "/future-of-pain-medicine/peptides": "BPC-157 BPC157 TB-500 TB500 thymosin beta 4 CJC-1295 CJC1295 ipamorelin peptides knee pain tendon injury",
  "/future-of-pain-medicine/growth-hormone": "HGH human growth hormone somatropin rhGH IGF-1 fibromyalgia knee arthritis pain relief NCT00933686",
  "/future-of-pain-medicine/reading-clinical-trials": "how to read clinical trial results primary outcome placebo control group",
  "/future-of-pain-medicine/vx-993": "vx-993 vx993 vertex nav1.8 diabetic neuropathy nct06619860 nct06619847",
  "/future-of-pain-medicine/cebranopadol": "cebranopadol alleviate adneuris tris pharma nct06545097 nct06423703",
  "/future-of-pain-medicine/pipeline": "vertex pain pipeline new drugs clinical trials suzetrigine journavx mavatrep jnj-39439335 trpv1 knee osteoarthritis",
  "/future-of-pain-medicine/neuromodulation": "spinal cord stimulator scs brain stimulation rTMS transcranial magnetic stimulation DRG dorsal root ganglion peripheral nerve stimulation PNS closed loop ECAP",
};

export function reviewLabel(page: PageMeta): NonNullable<SearchEntry["reviewLabel"]> {
  if (verifiedReviewer(page.status, page.review)) {
    return "Medically reviewed";
  }
  return page.status === "sourced" ? "Not yet medically reviewed" : "In editorial review";
}

export function buildSearchIndex(): SearchEntry[] {
  const articles = ALL_ARTICLES.map((a) => ({
    title: a.title,
    href: `/${a.hub}/${a.slug}`,
    section: SECTION[a.hub] ?? "Article",
    summary: a.description,
    reviewLabel: reviewLabel(a),
    body: [a.answer, ...a.faqs.flatMap((f) => [f.question, f.answer])].join(" "),
    aliases: ALIASES[`/${a.hub}/${a.slug}`],
  }));

  const hubs = HUBS.map((h) => ({
    title: h.slug === "understanding-pain" ? h.heading : h.title,
    href: `/${h.slug}`,
    section: "Section",
    summary: h.description,
    reviewLabel: reviewLabel(h),
    body: h.intro.join(" "),
    aliases: ALIASES[`/${h.slug}`],
  }));

  const glossary = GLOSSARY.map((t) => ({
    title: t.term,
    href: `/glossary#${termSlug(t.term)}`,
    section: "Glossary",
    summary: t.definition,
    body: "",
  }));

  const pages = [
    {
      title: "Pain relief today",
      href: "/pain-relief-today",
      section: "Page",
      summary: "Find self-care, flare, sleep and urgent care guides.",
      aliases: "I need relief now flare up sleep tonight",
      body: "simple view night mode",
    },
    {
      title: "Pain relief by situation",
      href: "/pain-relief-by-situation",
      section: "Page",
      summary: "Choose a concern, find guides and print questions for a clinician.",
      aliases: "pain keeping me awake treatment hasn’t helped alternatives to surgery questions for my doctor",
      body: "sleep medication specialist appointment new worsening pain",
    },
    ...researchTopics.map(topic => ({
      title: topic.title,
      href: topic.path,
      section: "Page",
      summary: topic.description,
      reviewLabel: reviewLabel(topic),
      aliases: topic.slug === "migraine" ? "migraine clinical trials rimegepant trial results nurtec research" : undefined,
      body: topic.studies.map(s => studyTitle(s) + " " + s.id).join(" "),
    })),
    {
      title: observatory.title,
      href: "/" + observatory.slug,
      section: "Page",
      summary: observatory.description,
      reviewLabel: reviewLabel(observatory),
      body: "research digest clinical trial stages by condition",
    },
    {
      title: "Medical illustration library",
      href: "/illustrations",
      section: "Page",
      summary: "Explore original illustrations, diagrams and visual explanations from patient guides.",
      aliases: "pain illustrated pictures drawings anatomy",
      body: "",
    },
    {
      title: "Your pain toolkit",
      href: "/pain-toolkit",
      section: "Page",
      summary: "Keep a temporary pain journal, save guides and choose questions for your visit.",
      aliases: "pain journal pain diary",
      body: "saved guides",
    },
    {
      title: "Browse all pain guides",
      href: "/search#directory",
      section: "Page",
      summary: "Browse conditions, treatments and research by topic.",
      aliases: "all guides guide library directory",
      body: "",
    },
    {
      title: "Reading paths by goal",
      href: "/reading-paths",
      section: "Page",
      summary: "Explore daily life, medicine safety, treatment options, clinical trials and preparing for a visit.",
      aliases: "where do I start getting started guides by goal",
      body: "",
    },
    {
      title: "Printable headache diary",
      href: "/headache-diary",
      section: "Page",
      summary: "Track headache days, symptoms and medicine use on a weekly sheet.",
      aliases: "migraine diary headache tracker calendar log pdf",
      body: "print journal",
    },
    {
      title: "Printable weekly pain diary",
      href: "/pain-diary",
      section: "Page",
      summary: "Print a seven-day chart for pain ratings, activity and sleep.",
      body: "PDF template tracker log sheet journal 0–10 scale",
    },
    {
      title: "Printable first visit checklist",
      href: "/visit-checklist",
      section: "Page",
      summary: "What to bring and five questions to ask at a pain appointment.",
      body: "print preparation sheet PDF",
    },
    {
      title: "Find help",
      href: "/find-help",
      section: "Page",
      summary:
        "Crisis lines, how to find a board-certified pain specialist, and where to turn for urgent help.",
      aliases: "pain doctor near me find a pain specialist pain clinic near me",
      body: "988 SAMHSA helpline emergency referral directory doctor near me",
    },
    {
      title: "About & editorial policy",
      href: "/about",
      section: "Page",
      summary: "Who writes this site, how pages are sourced and reviewed, and how corrections work.",
      body: "sources review corrections funding independence",
    },
    {
      title: "Medical review",
      href: "/reviewers",
      section: "Page",
      summary: "How medical review works, what reviewers check and how to join.",
      aliases: "editorial board medical reviewers",
      body: "reviewers physicians credentials medically reviewed",
    },
  ];

  return [...articles, ...hubs, ...glossary, ...pages];
}

/* ---------------------------------------------------------------- ranking */

const normalize = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const tokens = (s: string) => normalize(s).split(/[^a-z0-9]+/).filter(Boolean);

/** Only hidden body terms are unordered. Preserve phrases in titles and aliases. */
export function compactSearchIndex(entries: SearchEntry[]): SearchEntry[] {
  return entries.map((entry) => ({
    ...entry,
    body: [...new Set(tokens(entry.body))].join(" "),
  }));
}

/** How well one query term matches a block of text: whole word > word start > inside a word. */
function termScore(term: string, words: string[]): number {
  let best = 0;
  for (const w of words) {
    if (w === term) return 3;
    if (w.startsWith(term)) best = Math.max(best, 2);
    else if (term.length >= 4 && w.includes(term)) best = Math.max(best, 1);
  }
  return best;
}

export type PreparedEntry = SearchEntry & {
  _title: string[];
  _aliases: string[];
  _summary: string[];
  _body: string[];
};

export function prepare(entries: SearchEntry[]): PreparedEntry[] {
  return entries.map((e) => ({
    ...e,
    _title: tokens(e.title),
    _aliases: tokens(e.aliases ?? ""),
    _summary: tokens(e.summary),
    // Scoring only uses the best match per word. Repetitions add no weight.
    _body: [...new Set(tokens(e.body))],
  }));
}

/**
 * Rank entries for a query. Every term must match somewhere in the entry;
 * a match in the title outweighs the summary, which outweighs hidden body
 * text. The last term is treated as a prefix so results update as you type.
 */
export function search(entries: PreparedEntry[], query: string, limit = 8): PreparedEntry[] {
  const terms = tokens(query);
  if (!terms.length) return [];
  const phrase = terms.join(" ");

  const scored: { entry: PreparedEntry; score: number }[] = [];
  for (const entry of entries) {
    let score = 0;
    let matchedAll = true;
    for (const term of terms) {
      const s =
        Math.max(termScore(term, entry._title), termScore(term, entry._aliases)) * 10 +
        termScore(term, entry._summary) * 3 +
        termScore(term, entry._body);
      if (s === 0) {
        matchedAll = false;
        break;
      }
      score += s;
    }
    if (!matchedAll) continue;
    const title = entry._title.join(" ");
    if (title === phrase) score += 60;
    // Treat the first item in a comparison like any other title match.
    else if (title.startsWith(phrase) && !title.startsWith(phrase + " vs ")) score += 30;
    else if (title.includes(phrase)) score += 15;
    else if (terms.length > 1) {
      const aliases = entry._aliases.join(" ");
      if (aliases.startsWith(phrase)) score += 30;
      else if (aliases.includes(phrase)) score += 15;
    }
    // Full guides answer a search better than a one-line definition.
    if (entry.section !== "Glossary") score += 2;
    scored.push({ entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((s) => s.entry);
}

/** One substitution, omitted/extra letter, or adjacent transposition. */
function oneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  if (a.length < b.length) return oneEdit(b, a);
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i + 1) === b.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

/** Offer a single unambiguous title correction after a miss. Never redirect a query. */
export function suggestSpelling(entries: PreparedEntry[], query: string): string | undefined {
  const terms = tokens(query);
  if (!terms.length || terms.length > 6) return;
  const words = new Set(entries.flatMap((entry) => entry._title));
  const candidates = new Set<string>();
  for (const [i, term] of terms.entries()) {
    if (!/^[a-z]{5,32}$/.test(term) || words.has(term)) continue;
    for (const word of words) {
      if (!/^[a-z]{5,32}$/.test(word) || !oneEdit(term, word)) continue;
      const corrected = [...terms];
      corrected[i] = word;
      const candidate = corrected.join(" ");
      if (search(entries, candidate, 1).length) candidates.add(candidate);
      if (candidates.size > 1) return;
    }
  }
  return candidates.values().next().value;
}
