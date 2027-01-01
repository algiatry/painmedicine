// Direct readers to a section or an existing FAQ. An omitted topic stays
// a question for the clinician. No estimated outcomes or treatment rankings.
export const focuses = {
  evidence: "Evidence",
  benefits: "Benefits",
  safety: "Risks & safety",
  daily: "Recovery & daily life",
} as const;

export type Focus = keyof typeof focuses;
type Destination = string | [id: string, heading: string];

export const readingMap: Record<string, Partial<Record<Focus, Destination>>> = {
  "pain-management-without-opioids": {
    evidence: ["evidence", "How did nonopioid medicines compare in a trial?"],
    benefits: ["choices", "Which options fit my kind of pain?"],
    safety: ["safety", "What risks should I check?"],
    daily: ["progress", "How will I know whether treatment is helping?"],
  },
  "medications-for-pain": {
    benefits: "What is a good pain reliever?",
  },
  "cgrp-and-headache-treatments": {
    evidence: ["numbers", "What the numbers show"],
    benefits: "Is Botox a real treatment for migraine?",
    safety: "Are gepants safer than triptans if I have heart disease?",
  },
  "antidepressants-and-anticonvulsants": {
    evidence: ["numbers", "How many people get extra relief compared with placebo?"],
    benefits: "Do gabapentin and Lyrica work for every kind of pain?",
    safety: ["risks", "Which side effects need urgent help?"],
    daily: ["review", "What should I track before my follow-up?"],
  },
  "topicals-for-pain": {
    evidence: ["gel", "Diclofenac gel, and what the numbers show"],
    benefits: "Does Voltaren gel work as well as an anti-inflammatory pill?",
    safety: "If gel doesn't enter the bloodstream, is it risk-free?",
  },
  "muscle-relaxants-for-pain": {
    evidence: ["numbers", "What the evidence measured"],
    benefits: "Do they work for back pain?",
    safety: ["risks", "The tax, and the one that is controlled"],
  },
  "suzetrigine": {
    evidence: ["trials", "What the acute-pain trials showed"],
    benefits: "Does it work better than ibuprofen after surgery?",
    safety: "What are the side effects?",
  },
  "acetaminophen-and-nsaids": {
    evidence: ["sprain", "Does swelling mean I need an NSAID?"],
    benefits: "Is Tylenol or ibuprofen better for pain?",
    safety: "Are NSAIDs hard on the heart?",
    daily: ["acetaminophen", "How can I avoid taking acetaminophen twice?"],
  },
  "interventional-procedures": {
    evidence: ["blocks", "What do injections and nerve blocks do?"],
    benefits: "Do epidural steroid injections work?",
    daily: ["window-rule", "How long might relief last?"],
  },
  "nerve-blocks-and-rfa": {
    evidence: ["mint", "What MINT found, and why the argument continues"],
    benefits: "How long does radiofrequency ablation last?",
    safety: ["risks", "What can go wrong"],
    daily: ["window", "The window still has to be filled"],
  },
  "epidural-steroid-injections": {
    evidence: ["numbers", "What the reviews measured"],
    benefits: "Do epidural steroid injections work?",
    safety: "How dangerous is an epidural steroid injection?",
  },
  "joint-steroid-injections": {
    evidence: ["numbers", "What the reviews measured"],
    benefits: "How long does a cortisone shot in the knee last?",
    safety: "What are the risks?",
  },
  "vertebroplasty-and-kyphoplasty": {
    evidence: ["trials", "What 2009 showed"],
    benefits: "Does vertebroplasty work?",
    safety: "What can go wrong?",
  },
  "intrathecal-pumps": {
    safety: ["risks", "What can go wrong"],
  },
  "spinal-cord-stimulation": {
    evidence: ["placebo", "Does it work better than placebo?"],
    benefits: "What is the success rate of a spinal cord stimulator, and does it wear off?",
    safety: "What are the risks?",
    daily: ["trial-first", "What happens in the trial period?"],
  },
  "physical-and-behavioral-therapies": {
    evidence: ["movement", "How can movement help?"],
    benefits: "How can exercise reduce pain when moving is what hurts?",
    daily: "What is pacing, and why do I crash after every good day?",
  },
  "movement-as-medicine": {
    evidence: ["evidence", "What the reviews measured"],
    benefits: "Does exercise really help pain, or just fitness?",
    daily: "Why does it hurt at first?",
  },
  "pacing-for-pain": {
    evidence: "Is there a trial of pacing itself?",
    daily: "How do I find a baseline?",
  },
  "cbt-and-mindfulness-for-pain": {
    evidence: ["evidence", "What the trials measured"],
    benefits: "Is mindfulness as good as CBT?",
    daily: "Do I still need exercise?",
  },
  "piriformis-syndrome": {
    benefits: ["what-pt-does", "What physical therapy is built to do"],
  },
  "comparing-your-options": {
    evidence: ["four-rules", "Four rules for reading the evidence"],
    benefits: "Why do all these treatments only work “modestly”?",
    daily: ["fair-trial", "Running a fair trial on yourself"],
  },
  "complementary-pain-treatments": {
    evidence: ["acu", "Acupuncture"],
    benefits: "Does acupuncture work, or is it placebo?",
  },
  "pain-medicines-and-kidney-disease": {
    safety: "Why does my kidney team ask about cold medicine?",
    daily: ["sick-days", "What if I get sick between appointments?"],
  },
  "pain-medicines-and-liver-disease": {
    safety: "Can the package directions answer what is safe with cirrhosis?",
  },
  "medication-organ-safety": {
    safety: "What medication combinations are most dangerous for pain patients?",
    daily: ["practical", "What should I bring to a medication review?"],
  },
  "opioid-stewardship": {
    safety: "What are the most dangerous opioid combinations?",
    daily: ["storage", "How to store and dispose of opioids"],
  },
  "opioids-for-acute-pain": {
    evidence: ["what-it-found", "What the overview found, condition by condition"],
    benefits: "Do opioids work for acute pain?",
    safety: ["harms", "The harms column"],
  },
  "ketamine": {
    evidence: ["evidence", "What the evidence shows, and doesn’t"],
    benefits: "Does ketamine infusion work for pain?",
    safety: ["risks", "Risks with repeated use"],
  },
  "buprenorphine-for-pain": {
    evidence: ["the-trial", "What the 2025 trial showed"],
    benefits: "Does buprenorphine work for chronic pain?",
    safety: "Is buprenorphine safer than other opioids?",
    daily: ["switching", "What switching involves, in general terms"],
  },
  "kratom": {
    evidence: ["evidence", "What the evidence shows, and doesn’t"],
    benefits: "Does kratom work for chronic pain?",
    safety: ["risks", "The risks"],
  },
  "cannabis-and-cannabinoids": {
    evidence: ["evidence", "What the trials found"],
    benefits: "Does cannabis help chronic pain?",
    safety: ["risks", "Risks beyond the trials"],
  },
  "tapering-opioids": {
    evidence: ["outcomes", "What happens to pain afterwards"],
    benefits: "Will my pain get worse if I taper?",
    safety: ["risks", "Why abrupt and forced tapers are dangerous"],
    daily: "How long does an opioid taper take?",
  },
};

// Match the question text so a reordered FAQ still points to the right answer.
export function readingLinks(slug: string, questions: string[]) {
  const result: Partial<Record<Focus, { id: string; title: string }>> = {};
  for (const focus of Object.keys(focuses) as Focus[]) {
    const target = readingMap[slug]?.[focus];
    if (!target) continue;
    if (typeof target === "string") {
      const index = questions.indexOf(target);
      if (index >= 0) result[focus] = { id: `guide-question-${index + 1}`, title: target };
    } else {
      result[focus] = { id: target[0], title: target[1] };
    }
  }
  return result;
}
