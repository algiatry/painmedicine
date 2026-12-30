import { symptomStudies } from "./symptomStudies";
import { papers } from "./figureSources";
import type { AnswerBlock, EvidenceTable, StudyTable } from "./evidence";
import type { PageMeta } from "./schema";

/**
 * "Understanding Pain" science explainers – spoke pages under the
 * /understanding-pain hub.
 *
 * These are EDUCATIONAL science pages built from cited primary sources
 * (IASP, WHO ICD-11, NIH/NINDS, peer-reviewed literature). They describe how
 * pain works; they make no individualized clinical recommendation, give no
 * dosing, and name no "best" treatment. Per the review model they ship as
 * `status: "sourced"` with an honest byline – not a fabricated review credit,
 * and not the orientation-only hold used for clinical guidance pages.
 *
 * The prose + figures for each article live in a matching component under
 * src/components/science/. The typed record here owns everything the review
 * model, schema, and byline depend on: status, dates, the AEO answer, the FAQ
 * block, and the reference list.
 */

export type Reference = {
  /** Human label, e.g. "IASP – Terminology" */
  source: string;
  /** Title of the specific document/page */
  title: string;
  url: string;
};

export type Article = PageMeta & {
  /** Owning hub slug, e.g. "understanding-pain" or "future-of-pain-medicine". */
  hub: string;
  /** ~50-60 word plain-English answer to the page's core question (AEO). */
  answer: string;
  faqs: { question: string; answer: string }[];
  references: Reference[];
  /** Question headings answered in place. Render each with <AnswerFirst>. */
  answerFirst?: AnswerBlock[];
  /** Structured comparison. Render it with <EvidenceTable>. */
  evidenceTable?: EvidenceTable;
  studyTable?: StudyTable;
  /** Cross-links to sibling pages (the science → science/treatment triangle). */
  related: { title: string; href: string; blurb: string }[];
};

const HUB = "understanding-pain" as const;
const LAST_UPDATED = "2026-08-26";

export const ARTICLES: Article[] = [
  {
    hub: HUB,
    slug: "how-pain-works",
    title: "How pain works",
    seoTitle: "How Pain Signals Reach the Brain",
    description:
      "Follow a pain signal from nerve endings through the spinal cord to the brain and learn why pain intensity can differ from the extent of an injury.",
    status: "sourced",
    lastUpdated: LAST_UPDATED,
    answer:
      "Pain begins when specialized nerve endings called nociceptors detect a threat – heat, pressure, or tissue damage, and send a signal up your nerves to the spinal cord and brain. But pain is not a simple readout of that signal. The spinal cord can turn the volume up or down, and the brain builds the final experience of hurting.",
    faqs: [
      {
        question: "Does more pain always mean more damage?",
        answer:
          "No. Pain is the nervous system's protective response, not a direct meter of tissue damage. Serious injuries can hurt little at first, and very real pain can persist long after tissue has healed. How much you hurt reflects how much threat your nervous system perceives, which many things can influence.",
      },
      {
        question: "If the brain makes pain, is it “all in my head”?",
        answer:
          "No. All pain is produced by the nervous system, and it is completely real. “Made by the brain” is not the same as “imagined.” The brain constructs pain from real signals and real biology – describing that process explains how pain works, it does not mean the pain is fake.",
      },
      {
        question: "Why does rubbing a sore spot make it feel better?",
        answer:
          "Rubbing activates large, fast touch nerves that can partly “close the gate” in the spinal cord, so fewer pain signals reach the brain. This everyday effect is the gate control theory in action, and it is part of why devices like TENS units are used for some kinds of pain.",
      },
    ],
    references: [
      {
        source: "IASP",
        title: "IASP Announces Revised Definition of Pain (2020)",
        url: "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/",
      },
      {
        source: "Science / PMC",
        title:
          "Melzack & Wall, gate control theory of pain – 50th-anniversary review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4676495/",
      },
      {
        source: "NCBI StatPearls",
        title: "Pain Theory",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK545194/",
      },
      {
        source: "IASP",
        title: "Everything you wanted to know about central sensitisation",
        url: "https://www.iasp-pain.org/publications/relief-news/article/central-sensitisation/",
      },
      {
        source: "NIH / NINDS",
        title: "Pain – patient information",
        url: "https://www.ninds.nih.gov/health-information/disorders/pain",
      },
      papers.gate.reference,
    ],
    related: [
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "How the same machinery produces very different kinds of pain.",
      },
      {
        title: "Acute vs. chronic pain",
        href: "/understanding-pain/acute-vs-chronic-pain",
        blurb: "What happens when the alarm system won't switch off.",
      },
      {
        title: "Central post-stroke pain",
        href: "/conditions/central-post-stroke-pain",
        blurb: "How the guide describes nerve pain after a stroke.",
      },
      {
        title: "Attention and distraction",
        href: "/understanding-pain/attention-and-distraction",
        blurb: "Explore the role of attention in the experience of pain.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "types-of-pain",
    title: "The three types of pain",
    seoTitle: "Three Types of Pain and How They Differ",
    description:
      "Learn the differences between nociceptive, neuropathic and nociplastic pain and why the distinction matters for treatment.",
    status: "sourced",
    lastUpdated: LAST_UPDATED,
    answer:
      "Clinicians group pain into three mechanism-based types. Nociceptive pain comes from actual or threatened tissue damage, like a sprain or arthritis. Neuropathic pain comes from damage or disease in the nervous system itself, like sciatica or diabetic neuropathy. Nociplastic pain, recognized by the IASP in 2017, comes from a changed, over-sensitive pain system, as in fibromyalgia.",
    faqs: [
      {
        question: "What is nociplastic pain in simple terms?",
        answer:
          "Nociplastic pain is real pain that comes from a pain system that has become over-sensitive, rather than from ongoing tissue damage or a nerve injury. Fibromyalgia is the classic example. The IASP added the term in 2017 to describe a large group of patients whose pain fit neither of the older categories.",
      },
      {
        question: "Can you have more than one type of pain at once?",
        answer:
          "Yes. “Mixed pain” is common. Chronic low back pain, for example, can have nociceptive, neuropathic, and nociplastic features together. That overlap is one reason some pain is complex to treat and benefits from a specialist's assessment.",
      },
      {
        question: "How do clinicians tell which type of pain I have?",
        answer:
          "Mostly from your story and an exam. Burning, shooting, or electric pain with numbness points toward neuropathic; aching or throbbing that tracks an injury points toward nociceptive; widespread pain with heightened sensitivity points toward nociplastic. There is no single blood test that sorts them.",
      },
    ],
    references: [
      {
        source: "IASP",
        title: "IASP Terminology – pain definitions (nociceptive / neuropathic / nociplastic)",
        url: "https://www.iasp-pain.org/resources/terminology/",
      },
      {
        source: "NCBI / PMC",
        title:
          "Nociplastic Pain: A Critical Paradigm for Multidisciplinary Recognition and Management",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11476668/",
      },
      {
        source: "UCSF Pain Management",
        title: "Types of Pain",
        url: "https://pain.ucsf.edu/understanding-pain-pain-basics/types-pain",
      },
      {
        source: "NIH / NINDS",
        title: "Peripheral Neuropathy",
        url: "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy",
      },
      papers.mechanisms.reference,
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The signal path behind all three types.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The second type in full, when the wiring becomes the alarm.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb: "The signature nociplastic condition – the third type, lived.",
      },
      {
        title: "Central post-stroke pain",
        href: "/conditions/central-post-stroke-pain",
        blurb: "How the guide describes nerve pain after a stroke.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "why-does-my-body-ache-all-over",
    title: "Why Does My Body Ache All Over? Common Causes, Warning Signs and Relief",
    seoTitle: "Why Does My Body Ache All Over?",
    description: "Body aches with or without a fever can have many causes. Compare symptoms after illness, activity or medication changes and learn when to get help.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "In adults, aches all over can follow a viral illness, unusual physical effort or a change in medication. The timing and other symptoms help narrow down the cause. Severe muscle pain, new weakness or dark brown urine need emergency assessment.",
    faqs: [
      { question: "Why do I have body aches without a fever?", answer: "Flu can occur without fever. Unfamiliar activity and medication changes can also leave you sore. Check for warning signs even if your temperature is normal." },
      { question: "Is aching all over a sign of fibromyalgia?", answer: "It can be, especially with ongoing fatigue and sleep problems. A clinician will look at the duration, distribution and other possible causes of your symptoms." },
      { question: "Can I take acetaminophen with a cold remedy?", answer: "Check the active ingredients first. Avoid combining products that contain acetaminophen. A pharmacist can help you check both labels." },
    ],
    references: [
      { source: "MedlinePlus", title: "Muscle aches", url: "https://medlineplus.gov/ency/article/003178.htm" },
      { source: "CDC", title: "Signs and symptoms of flu", url: "https://www.cdc.gov/flu/signs-symptoms/index.html" },
      { source: "CDC", title: "Signs and symptoms of rhabdomyolysis", url: "https://www.cdc.gov/niosh/rhabdo/signs-symptoms/index.html" },
      { source: "NHS", title: "Fibromyalgia", url: "https://www.nhs.uk/conditions/fibromyalgia/" },
      { source: "NHS", title: "Polymyalgia rheumatica", url: "https://www.nhs.uk/conditions/polymyalgia-rheumatica/" },
      { source: "NHS", title: "Temporal arteritis", url: "https://www.nhs.uk/conditions/temporal-arteritis/" },
      { source: "FDA", title: "Don’t overuse acetaminophen", url: "https://www.fda.gov/consumers/consumer-updates/dont-overuse-acetaminophen" },
      ...symptomStudies.bodyAches.references,
    ],
    answerFirst: [{
      id: "onset",
      question: "What changed before the aches started?",
      answer: "Start with the day the aches began. A cough and chills, an unusually strenuous activity or a recent medication change can each give your clinician a clue. Timing alone cannot identify the cause. Get emergency care for severe muscle pain, new weakness or dark brown urine.",
      requiredQualifiers: ["Timing alone cannot identify the cause", "Get emergency care"],
    }],
    studyTable: symptomStudies.bodyAches.table,
    related: [
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Learn how clinicians assess long-lasting widespread pain." },
      { title: "Pain and sleep", href: "/understanding-pain/pain-and-sleep", blurb: "Explore the connection between poor sleep and pain." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "Describe how symptoms affect your day." },
    ],
  },
  {
    hub: HUB,
    slug: "burning-tingling-pins-and-needles",
    title: "Burning, Tingling and Pins and Needles: What Your Symptoms Could Mean",
    seoTitle: "Burning and Tingling: When to Get Help",
    description: "Why do your hands tingle or your feet burn? Compare brief pins and needles with recurring numbness and learn which symptoms need emergency care.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Pins and needles after leaning on an arm often fade within minutes once you shift position. Burning or tingling that persists or keeps coming back deserves a check. Sudden numbness on one side can signal a stroke. Call emergency services immediately, even if it passes.",
    faqs: [
      { question: "Does tingling always mean permanent nerve damage?", answer: "No. Brief pressure from sitting or sleeping in one position can cause temporary tingling. Get recurring or persistent symptoms checked." },
      { question: "Can my feet feel numb and burn at the same time?", answer: "Yes. Affected nerves can send pain signals even as you lose the ability to feel touch or temperature. Check your feet for injuries you might have missed." },
      { question: "Should I take vitamin B12 for pins and needles?", answer: "Low B12 is one possible cause. A clinician can check for a deficiency and help you choose treatment. Bring your supplement labels to the visit so they can review the doses." },
    ],
    references: [
      { source: "MedlinePlus", title: "Numbness and tingling", url: "https://medlineplus.gov/ency/article/003206.htm" },
      { source: "NHS", title: "Pins and needles", url: "https://www.nhs.uk/symptoms/pins-and-needles/" },
      { source: "NHS", title: "Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
      { source: "NHS", title: "Sciatica", url: "https://www.nhs.uk/conditions/sciatica/" },
      { source: "NHS", title: "Carpal tunnel syndrome", url: "https://www.nhs.uk/conditions/carpal-tunnel-syndrome/" },
      { source: "NHS", title: "Peripheral neuropathy", url: "https://www.nhs.uk/conditions/peripheral-neuropathy/" },
      { source: "NIDDK", title: "Diabetes and foot problems", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/foot-problems" },
      { source: "NIDDK", title: "Peripheral neuropathy", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy" },
      ...symptomStudies.tingling.references,
    ],
    answerFirst: [{
      id: "patterns",
      question: "What can the location of tingling tell me?",
      answer: "Tell your clinician which fingers or toes tingle, whether both sides are affected and whether you also notice weakness. Location alone cannot identify the cause. Get persistent or recurring symptoms checked. Call emergency services immediately for sudden numbness on one side, even if it passes.",
      requiredQualifiers: ["Location alone cannot identify the cause", "sudden numbness on one side", "even if it passes"],
    }],
    studyTable: symptomStudies.tingling.table,
    related: [
      { title: "Nerve, muscle or joint pain?", href: "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain", blurb: "Compare common symptoms and triggers." },
      { title: "Neuropathic pain", href: "/conditions/neuropathic-pain", blurb: "Explore how clinicians evaluate and treat nerve pain." },
      { title: "Diabetic neuropathy", href: "/conditions/diabetic-neuropathy", blurb: "Understand changes in foot sensation and screening." },
    ],
  },
  {
    hub: HUB,
    slug: "nerve-pain-vs-muscle-pain-vs-joint-pain",
    title: "Nerve Pain vs. Muscle Pain vs. Joint Pain: How to Tell the Difference",
    seoTitle: "Nerve Pain vs. Muscle Pain vs. Joint Pain: Symptoms & Relief | PainMedicine.com",
    description: "Not sure if your pain is from a nerve, muscle, or joint? Compare symptoms, distinguishing features, safe treatment options, and when to seek medical care.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Nerve pain often burns, tingles or shoots along a path. Muscle pain usually feels tender or achy when you use a sore muscle. Joint pain often feels deep and comes with stiffness or swelling around a joint. These patterns can overlap, and the cause helps guide treatment.",
    faqs: [
      { question: "Can nerve pain feel like a pulled muscle?", answer: "Yes. Both can hurt when you move. Tingling, numbness or electric pain traveling down a limb can point toward a nerve problem. A clinician can check strength, sensation and movement." },
      { question: "How do I tell muscle soreness from joint pain?", answer: "Notice whether the tender area lies in the muscle or around the joint. Stiffness after rest and pain when the joint bears weight can suggest a joint problem. An exam may be needed to tell them apart." },
      { question: "Does a clicking joint mean I have arthritis?", answer: "A click alone cannot diagnose arthritis. Tell your clinician about pain, swelling, stiffness and any difficulty moving or putting weight on the joint." },
    ],
    references: [
      { source: "NHS", title: "Peripheral neuropathy symptoms", url: "https://www.nhs.uk/conditions/peripheral-neuropathy/symptoms/" },
      { source: "NICE", title: "Neuropathic pain in adults · Treatment recommendations", url: "https://www.nice.org.uk/guidance/cg173/chapter/1-Recommendations" },
      { source: "NHS", title: "Sprains and strains", url: "https://www.nhs.uk/conditions/sprains-and-strains/" },
      { source: "MedlinePlus", title: "Muscle aches", url: "https://medlineplus.gov/ency/article/003178.htm" },
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/conditions/joint-pain/" },
      { source: "NICE", title: "Osteoarthritis · Diagnosis and management", url: "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations" },
      { source: "NHS", title: "Osteoarthritis symptoms", url: "https://www.nhs.uk/conditions/osteoarthritis/symptoms/" },
      { source: "NHS", title: "Rheumatoid arthritis symptoms", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/symptoms/" },
      { source: "RadiologyInfo.org", title: "Nerve blocks", url: "https://www.radiologyinfo.org/en/info/nerveblock" },
      { source: "NHS", title: "Back pain", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "NHS", title: "Ibuprofen for adults", url: "https://www.nhs.uk/medicines/ibuprofen-for-adults/" },
      { source: "NHS", title: "Sciatica", url: "https://www.nhs.uk/conditions/sciatica/" },
      { source: "NIDDK", title: "Peripheral neuropathy", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy" },
      { source: "American Family Physician", title: "Trigger point management", url: "https://www.aafp.org/pubs/afp/issues/2023/0200/trigger-point-management.html" },
      { source: "FDA", title: "Don’t overuse acetaminophen", url: "https://www.fda.gov/consumers/consumer-updates/dont-double-acetaminophen" },
      ...symptomStudies.painComparison.references,
    ],
    answerFirst: [{
      id: "compare",
      question: "Can I tell nerve, muscle and joint pain apart by how they feel?",
      answer: "Burning or electric shocks can suggest nerve pain. Tenderness after using a muscle can point to soreness, while stiffness or swelling around a joint can suggest a joint problem. These clues overlap. The sensation alone cannot identify the source. Tell your clinician what brings it on and where it travels.",
      requiredQualifiers: ["These clues overlap", "alone cannot identify the source"],
    }],
    studyTable: symptomStudies.painComparison.table,
    related: [
      { title: "Neuropathic pain", href: "/conditions/neuropathic-pain", blurb: "Learn about nerve symptoms and testing." },
      { title: "Arthritis pain", href: "/conditions/arthritis-pain", blurb: "Compare patterns of joint inflammation." },
      { title: "Physical and behavioral therapies", href: "/treatments/physical-and-behavioral-therapies", blurb: "Explore ways to return to everyday activities." },
    ],
  },
  {
    hub: HUB,
    slug: "why-does-pain-come-and-go",
    title: "Why Does Pain Come and Go? Intermittent Pain, Flare-Ups and Possible Causes",
    seoTitle: "Why Does Pain Come and Go? Flare-Ups",
    description: "Learn why pain comes and goes, how intermittent pain differs from a flare-up, what to track between episodes and when to seek urgent help.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Pain may return with an activity, come in attacks or flare without a clear trigger. Notice whether it disappears completely or settles back to your usual level. Pain that stops can still need urgent attention.",
    faqs: [
      { question: "Can pain be chronic if I have pain-free days?", answer: "Yes. Pain that persists or keeps returning for more than three months can be chronic. You can ask for an assessment before then." },
      { question: "Why does my pain flare without an obvious trigger?", answer: "Symptoms can vary over time, and a trigger may be hard to identify. Ask your care team to review new symptoms and discuss what you can do during future flares." },
      { question: "Should I keep my appointment if the pain has stopped?", answer: "Yes, especially if episodes keep returning or have changed. Describe how long each episode lasts, what you were doing when it began and whether you felt well afterward." },
    ],
    references: [
      { source: "NICE", title: "Chronic pain in over 16s: assessment, care planning and flare-ups", url: "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations" },
      { source: "NHS", title: "Heart attack", url: "https://www.nhs.uk/conditions/heart-attack/" },
      { source: "NHS", title: "Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
      { source: "MedlinePlus", title: "Arterial embolism", url: "https://medlineplus.gov/ency/article/001102.htm" },
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
      { source: "NHS", title: "Trigeminal neuralgia", url: "https://www.nhs.uk/conditions/trigeminal-neuralgia/" },
      { source: "NHLBI", title: "Peripheral artery disease symptoms", url: "https://www.nhlbi.nih.gov/health/peripheral-artery-disease/symptoms" },
      { source: "NHS", title: "Migraine", url: "https://www.nhs.uk/conditions/migraine/" },
      { source: "NHS", title: "Osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/" },
      ...symptomStudies.intermittentPain.references,
    ],
    answerFirst: [{
      id: "between",
      question: "What should I notice between episodes of pain?",
      answer: "Notice whether you feel completely well between episodes or return to a familiar ache. Record how long each episode lasts, what you were doing when it began and what changed afterward. Timing alone cannot tell you the cause. Pain that stops can still need urgent care.",
      requiredQualifiers: ["Timing alone cannot", "still need urgent care"],
    }],
    studyTable: symptomStudies.intermittentPain.table,
    related: [
      { title: "Acute vs. chronic pain", href: "/understanding-pain/acute-vs-chronic-pain", blurb: "Explore why pain can persist after healing." },
      { title: "Pacing for pain", href: "/treatments/pacing-for-pain", blurb: "Plan activities around changing symptoms." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "Describe how pain affects everyday tasks." },
    ],
  },
  {
    hub: HUB,
    slug: "pain-despite-normal-tests",
    title: "Why Am I in Pain When All My Tests Are Normal? Understanding Persistent Pain and Next Steps",
    seoTitle: "Why Am I in Pain When Tests Are Normal?",
    description: "Still in pain after normal blood tests or an MRI? Learn what results can tell you, when to get checked again and what to ask at your next visit.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Your pain is real even when tests come back normal. Each test checks for specific findings. A normal result can make some causes less likely while leaving others open. Ask how the result fits your symptoms, what relief you can try and when to follow up.",
    faqs: [
      { question: "Can I have pain with a normal MRI?", answer: "Yes. An MRI shows structures in the area scanned. Your clinician also needs to know where you hurt, how the pain has changed and what you find difficult to do." },
      { question: "Do normal blood tests rule out inflammatory arthritis?", answer: "No. Persistent joint swelling needs assessment even with normal inflammation markers. Seek urgent help today for a hot, swollen, painful joint." },
      { question: "Does a normal result mean the pain is psychological?", answer: "No. A normal test by itself cannot explain why you hurt. It is reasonable to ask for a plan to manage symptoms and review changes while the cause remains uncertain." },
    ],
    references: [
      { source: "MedlinePlus", title: "How to understand your lab results", url: "https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/" },
      { source: "NICE", title: "Chronic pain in over 16s: assessment and care planning", url: "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations" },
      { source: "NICE", title: "Low back pain and sciatica: imaging and management", url: "https://www.nice.org.uk/guidance/ng59/chapter/Recommendations" },
      { source: "NICE", title: "Rheumatoid arthritis in adults: referral and diagnosis", url: "https://www.nice.org.uk/guidance/ng100/chapter/Recommendations" },
      { source: "IASP", title: "Terminology: pain and sensitization", url: "https://www.iasp-pain.org/resources/terminology/" },
      { source: "NHS", title: "Fibromyalgia", url: "https://www.nhs.uk/conditions/fibromyalgia/" },
      { source: "NHS", title: "Back pain", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
      { source: "NHS", title: "Heart attack", url: "https://www.nhs.uk/conditions/heart-attack/" },
      { source: "NHS", title: "Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
      ...symptomStudies.normalTests.references,
    ],
    answerFirst: [{
      id: "results",
      question: "Why can I still have pain when my tests are normal?",
      answer: "A normal test can make certain causes less likely. It cannot measure how much pain you feel or rule out every cause. Ask your clinician what the test checked, how it fits your examination and which changes should prompt another visit. Persistent joint swelling deserves assessment even with normal blood tests.",
      requiredQualifiers: ["cannot measure how much pain", "Persistent joint swelling deserves assessment"],
    }],
    studyTable: symptomStudies.normalTests.table,
    related: [
      { title: "Acute vs. chronic pain", href: "/understanding-pain/acute-vs-chronic-pain", blurb: "Explore why pain can persist after healing." },
      { title: "Central sensitization", href: "/understanding-pain/central-sensitization", blurb: "Learn about changes in pain sensitivity." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "Describe how pain affects everyday tasks." },
    ],
  },
  {
    hub: HUB,
    slug: "acute-vs-chronic-pain",
    title: "Acute vs. chronic pain",
    seoTitle: "Acute vs. Chronic Pain | Why Pain Persists After Healing",
    description: "How long does pain last? Learn why a healed injury can still hurt, when to seek care and what a five-year back pain study found about recovery.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer:
      "Acute pain usually eases as an injury or illness improves. Chronic pain lasts or keeps returning for more than three months. Even after tissue heals, nerves and the brain can remain sensitive to movement or touch. Ongoing inflammation or nerve injury can also contribute, and several causes can overlap.",
    faqs: [
      {
        question: "How long does pain last after an injury?",
        answer: "Recovery time depends on the injury and your treatment. Ask which activities should be getting easier and when. If pain worsens or stops you from doing everyday tasks, seek advice before the three-month mark.",
      },
      {
        question: "Does chronic pain mean something is still damaged?",
        answer: "Sometimes an injury or illness still needs treatment. In other cases, the nervous system stays sensitive after tissues heal. Pain is real in both situations. The duration alone cannot tell you which applies.",
      },
      {
        question: "Does chronic pain last forever?",
        answer: "Chronic describes how long pain has lasted so far. Pain can improve, and people may regain sleep, mobility or independence even while some symptoms continue.",
      },
    ],
    references: [
      { source: "NICE", title: "Chronic pain in over 16s · Assessment, care planning and flare-ups", url: "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations" },
      { source: "NHS", title: "Back pain · When to get help", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "PubMed", title: "Effect of Pain Reprocessing Therapy vs Placebo and Usual Care for Patients With Chronic Back Pain: A Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/34586357/" },
      { source: "PubMed", title: "Pain Reprocessing Therapy vs Placebo and Usual Care for Patients With Chronic Back Pain: 5-Year Follow-Up of a Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/40736996/" },
      {
        source: "European Pain Federation (EFIC)",
        title: "ICD-11 and Chronic Pain",
        url: "https://europeanpainfederation.eu/icd-11-and-chronic-pain/",
      },
      { source: "PubMed", title: "Classification of chronic pain for the International Classification of Diseases (ICD-11): results of the 2017 international World Health Organization field testing", url: "https://pubmed.ncbi.nlm.nih.gov/33863861/" },
      {
        source: "IASP",
        title: "Everything you wanted to know about central sensitisation",
        url: "https://www.iasp-pain.org/publications/relief-news/article/central-sensitisation/",
      },
      { source: "PubMed", title: "Central sensitization: implications for the diagnosis and treatment of pain", url: "https://pubmed.ncbi.nlm.nih.gov/20961685/" },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "Central sensitization – how the alarm gets stuck on.",
      },
      {
        title: "What is pain medicine?",
        href: "/what-is-pain-medicine",
        blurb: "The specialty built to treat pain that persists.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "The three-month line in practice, in the world's most common pain.",
      },
      {
        title: "Suzetrigine (Journavx)",
        href: "/treatments/suzetrigine",
        blurb: "What the approval covers and where evidence is limited.",
      },
      {
        title: "Endometriosis",
        href: "/conditions/endometriosis",
        blurb: "A guide to recurring pelvic pain and symptoms around periods.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "why-does-pain-move-around-my-body",
    title: "Why Does Pain Move Around My Body? Migratory Pain, Possible Causes and When to Seek Help",
    seoTitle: "Why Does Pain Move Around My Body?",
    description: "Learn why pain can shift between joints, travel down a leg or affect several areas at once. Compare patterns, warning signs and what to track.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Inflammation can flare in different joints at different times. Nerve pain can travel down a limb, and widespread aches can feel strongest in a different spot each day. A useful clue is whether the first area still hurts when the next one starts.",
    faqs: [
      { question: "What does migratory joint pain mean?", answer: "Pain settles in one joint as another starts to hurt. Tell your clinician whether swelling follows the same pattern and whether you feel well between episodes." },
      { question: "Is pain that moves around always fibromyalgia?", answer: "No. Fibromyalgia can cause widespread pain with fatigue and sleep problems. Changing pain locations alone cannot establish a diagnosis. Joint swelling deserves separate assessment." },
      { question: "Should I keep an appointment if my joint feels better?", answer: "Yes, especially if attacks recur. Bring a timeline of symptoms and any photos of swelling. Seek urgent help today for a hot, swollen, painful joint." },
    ],
    references: [
      { source: "American Family Physician", title: "Diagnostic approach to polyarticular joint pain", url: "https://www.aafp.org/pubs/afp/issues/2003/0915/p1151.html" },
      { source: "Arthritis UK", title: "Palindromic rheumatism", url: "https://www.arthritis-uk.org/information-and-support/understanding-arthritis/conditions/palindromic-rheumatism/" },
      { source: "CDC", title: "Clinical care and treatment of Lyme arthritis", url: "https://www.cdc.gov/lyme/hcp/clinical-care/lyme-arthritis.html" },
      { source: "CDC", title: "Clinical guidance for acute rheumatic fever", url: "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/acute-rheumatic-fever.html" },
      { source: "NHS", title: "Heart attack", url: "https://www.nhs.uk/conditions/heart-attack/" },
      { source: "NHS", title: "Appendicitis", url: "https://www.nhs.uk/conditions/appendicitis/" },
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
      { source: "NHS", title: "Sciatica", url: "https://www.nhs.uk/conditions/sciatica/" },
      { source: "NHS", title: "Fibromyalgia", url: "https://www.nhs.uk/conditions/fibromyalgia/" },
      ...symptomStudies.migratoryPain.references,
    ],
    answerFirst: [{
      id: "patterns",
      question: "Did the first spot stop hurting?",
      answer: "If one joint feels better as another starts to hurt, describe that sequence. If pain runs down a leg, trace its path. If several places still hurt, note which ones overlap. Location alone cannot identify the cause. Seek urgent care today for a hot, swollen, painful joint.",
      requiredQualifiers: ["Location alone cannot identify the cause", "Seek urgent care today"],
    }],
    studyTable: symptomStudies.migratoryPain.table,
    related: [
      { title: "Arthritis pain", href: "/conditions/arthritis-pain", blurb: "Compare joint pain and stiffness patterns." },
      { title: "Pain on one side", href: "/understanding-pain/pain-on-one-side-of-the-body", blurb: "Describe where pain starts and where it travels." },
      { title: "Morning stiffness", href: "/understanding-pain/why-do-i-wake-up-in-pain", blurb: "Track how long it takes to get moving." },
    ],
  },
  {
    hub: HUB,
    slug: "measuring-pain",
    title: "How to use the 0–10 pain scale",
    seoTitle: "0–10 Pain Scale Chart With Examples and Printable Diary",
    description:
      "See how to rate pain at rest, during activity and at its worst. Print a seven-day diary to share changes in pain, sleep and movement at your next visit.",
    status: "sourced",
    lastUpdated: "2026-12-23",
    answer:
      "On a 0–10 pain scale, 0 means no pain and 10 means the worst pain you can imagine. Choose a number for a specific moment or time period. Add an example of what you could do. “It was a 6 on the stairs, and I had to stop halfway” tells your clinician more than a number alone.",
    faqs: [
      {
        question: "What does a 5 out of 10 mean on the pain scale?",
        answer:
          "Five is halfway between the two ends of the scale. People who choose 5 may have very different experiences. Describe what that score means for you, such as whether you could finish a walk or sleep through the night.",
      },
      {
        question: "Is a higher pain number always worse?",
        answer:
          "The number reflects your own experience, not a comparison with anyone else – your “6” and another person's “6” are not the same thing. What is most useful is the trend over time for you: whether your own numbers, and what you can do, are improving or getting worse.",
      },
      {
        question: "What's a better way to describe my pain than a number?",
        answer:
          "Describe the quality (burning, aching, stabbing, electric), the pattern (constant or in flares), what makes it better or worse, and, most tellingly, what it stops you from doing. Concrete examples from daily life give your clinician far more to work with than a single score.",
      },
      {
        question: "Why does my clinician ask about mood and sleep?",
        answer:
          "Pain, mood, and sleep strongly influence one another. Poor sleep and low mood can amplify pain, and pain disrupts both in return. Good pain care looks at the whole picture, not intensity alone, because addressing these together often helps more than treating pain by itself.",
      },
      {
        question: "Can pain be measured in units, like temperature in degrees?",
        answer:
          "No – there is no accepted unit of pain. Researchers tried: in 1947 a Cornell team proposed the “dol” and built a 0-to-10.5 scale from controlled heat stimuli, but other laboratories could not reproduce the results and the unit was abandoned. Modern medicine measures pain by structured self-report instead, because your own report is the closest thing there is to the experience itself.",
      },
      {
        question: "What is a “dol” in pain measurement?",
        answer:
          "The dol, from dolor, the Latin word for pain – was a proposed unit of pain intensity from the 1940s. One dol equalled two “just noticeable differences” in pain, on a scale that ran from 0 to 10.5. It survives in the history of pain research and in trivia, but it was never adopted in clinical care, and none of the pain scales used today are built on it.",
      },
    ],
    references: [
      {
        source: "IASP",
        title: "IASP Announces Revised Definition of Pain – notes on personal report",
        url: "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/",
      },
      {
        source: "Wong-Baker FACES Foundation",
        title: "Wong-Baker FACES Pain Rating Scale",
        url: "https://wongbakerfaces.org/",
      },
      {
        source: "NCBI StatPearls",
        title: "Pain Assessment",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK556098/",
      },
      {
        source: "NIH / NINDS",
        title: "Pain – patient information",
        url: "https://www.ninds.nih.gov/health-information/disorders/pain",
      },
      {
        source: "J Clin Invest (1947)",
        title:
          "Hardy, Wolff & Goodell – Discrimination of differences in intensity of a pain stimulus as a basis of a scale of pain intensity (the dol)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC439460/",
      },
      {
        source: "Pharmacol Rev (1957)",
        title: "Beecher – The measurement of pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/13431416/",
      },
      {
        source: "Wellcome Collection",
        title: "Getting the measure of pain – the dolorimeter's rise and fall",
        url: "https://wellcomecollection.org/stories/getting-the-measure-of-pain",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "Why the same injury produces different numbers in different people.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Describing quality helps identify the mechanism.",
      },
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb: "Why what pain means changes how much it hurts – the insight that retired the dol.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "why-does-my-skin-hurt-to-touch",
    title: "Why Does My Skin Hurt to Touch? Allodynia, Nerve Sensitivity and Possible Causes",
    seoTitle: "Why Does My Skin Hurt to Touch? Allodynia",
    description: "Does brushing your hair or wearing a shirt hurt? Learn why light touch can cause pain, what may help and which skin or scalp symptoms need urgent care.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer: "Pain from a normally gentle touch is called allodynia. It can happen during migraine, after shingles or with nerve damage, even when the skin looks normal. If the skin is painful, hot and swollen, get urgent medical advice today.",
    faqs: [
      { question: "Why does my skin hurt to touch without a rash?", answer: "Migraine can make touch painful without any visible skin changes. Shingles pain can start before a rash appears or last after it heals. Get unexplained or ongoing sensitivity checked." },
      { question: "Does allodynia mean I have permanent nerve damage?", answer: "Allodynia describes what you feel. It can be temporary, as during a migraine attack. The symptom alone cannot tell you whether a nerve is damaged or how long the pain will last." },
      { question: "What is the difference between allodynia and hyperalgesia?", answer: "With allodynia, normally painless contact hurts. With hyperalgesia, something painful hurts more than expected." },
    ],
    references: [
      { source: "IASP", title: "Terminology: allodynia and hyperalgesia", url: "https://www.iasp-pain.org/resources/terminology/" },
      { source: "American Migraine Foundation", title: "What to know about allodynia", url: "https://americanmigrainefoundation.org/resource-library/what-to-know-about-allodynia/" },
      { source: "NHS", title: "Migraine", url: "https://www.nhs.uk/conditions/migraine/" },
      { source: "NHS", title: "Cellulitis", url: "https://www.nhs.uk/conditions/cellulitis/" },
      { source: "NHS", title: "Temporal arteritis", url: "https://www.nhs.uk/conditions/temporal-arteritis/" },
      { source: "NHS", title: "Shingles", url: "https://www.nhs.uk/conditions/shingles/" },
      { source: "NHS", title: "Post-herpetic neuralgia", url: "https://www.nhs.uk/conditions/post-herpetic-neuralgia/" },
      { source: "NIDDK", title: "Peripheral neuropathy", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy" },
      papers.touch.reference,
    ],
    related: [
      { title: "Central sensitization", href: "/understanding-pain/central-sensitization", blurb: "Learn how the nervous system can amplify pain." },
      { title: "Shingles pain", href: "/conditions/shingles-pain", blurb: "Explore care during and after a rash." },
      { title: "Migraine", href: "/conditions/migraine", blurb: "Recognize symptoms and discuss treatment options." },
    ],
  },
  {
    hub: HUB,
    slug: "pain-on-one-side-of-the-body",
    title: "Pain on One Side of the Body: Possible Causes",
    seoTitle: "Pain on One Side of the Body: Causes",
    description: "What can cause pain on the left or right side? Compare symptoms in the head, ribs, abdomen and leg, and learn when to get emergency help.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer: "Pain on one side can come from migraine, shingles, sciatica or a kidney stone. Where it starts and how it spreads help narrow the possibilities. Call emergency services for sudden one-sided weakness or numbness, facial droop or trouble speaking, even if it passes.",
    faqs: [
      { question: "Can a stroke cause symptoms on just one side?", answer: "Yes. Sudden weakness or numbness in the face, arm or leg on one side can signal a stroke, even without pain. Call emergency services immediately, even if you feel better." },
      { question: "What is the difference between flank pain and pain on one side of the body?", answer: "The flank is the area between your lower ribs and hip. Pain across one side of the body may involve several areas, such as an arm and leg together. Tell your clinician which areas are affected." },
      { question: "Can shingles hurt before a rash appears?", answer: "Yes. Tingling or painful skin can start several days before blisters appear. Get prompt advice if a rash develops, especially near the eye or nose." },
    ],
    references: [
      { source: "NHS", title: "Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
      { source: "NHS", title: "Heart attack", url: "https://www.nhs.uk/conditions/heart-attack/" },
      { source: "PubMed", title: "Central post-stroke pain: clinical characteristics, pathophysiology, and management", url: "https://pubmed.ncbi.nlm.nih.gov/19679277/" },
      { source: "NHS", title: "Migraine", url: "https://www.nhs.uk/conditions/migraine/" },
      { source: "NHS", title: "Shingles", url: "https://www.nhs.uk/conditions/shingles/" },
      { source: "NHS", title: "Sciatica", url: "https://www.nhs.uk/conditions/sciatica/" },
      { source: "NHS", title: "DVT (deep vein thrombosis)", url: "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/" },
      { source: "NHS", title: "Stomach ache", url: "https://www.nhs.uk/symptoms/stomach-ache/" },
      { source: "NHS", title: "Kidney stones", url: "https://www.nhs.uk/conditions/kidney-stones/" },
      { source: "NHS", title: "Ectopic pregnancy", url: "https://www.nhs.uk/conditions/ectopic-pregnancy/" },
    ],
    related: [
      { title: "Central post-stroke pain", href: "/conditions/central-post-stroke-pain", blurb: "Explore changes in sensation after stroke." },
      { title: "Shingles pain", href: "/conditions/shingles-pain", blurb: "Learn why skin can hurt before and after a rash." },
      { title: "Sciatica", href: "/conditions/sciatica", blurb: "Understand pain traveling down one leg." },
    ],
  },
  {
    hub: HUB,
    slug: "pain-and-sleep",
    title: "Pain and sleep",
    seoTitle: "Why Is Pain Worse at Night? Causes and Sleep Tips",
    description: "Learn why nerve pain can flare at bedtime, what to try when pain wakes you, when back pain needs urgent care and how insomnia treatment can help.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer:
      "Pain can feel worse at night because sensitivity changes with your body clock, nerve pain may build through the evening, and even light pressure from bedding can hurt. Pain can interrupt sleep, and a poor night can make you more sensitive to pain the next day.",
    faqs: [
      {
        question: "Why do my feet burn more at night?",
        answer: "Some forms of nerve pain intensify through the day. Even a sheet touching sensitive skin can hurt. New burning, tingling or numbness deserves an assessment, especially if you have diabetes.",
      },
      {
        question: "Can one bad night really make the next day's pain worse?",
        answer: "Yes. People in a laboratory study became more sensitive to painful heat after a sleepless night. In daily life, worse sleep quality also predicted more pain the following day.",
      },
      {
        question: "Does pain waking me up mean something is seriously wrong?",
        answer: "Timing alone cannot tell you the cause. Arrange a check if pain repeatedly wakes you or is getting worse. Back pain with new bladder or bowel problems or numbness around the groin needs emergency care.",
      },
      {
        question: "Will treating insomnia stop my pain?",
        answer: "Cognitive behavioral therapy for insomnia (CBT-I) can improve sleep even when pain continues. Its average effect on pain is smaller. Sleep, daytime fatigue and pain are worth tracking separately.",
      },
    ],
    references: [
      { source: "NHS", title: "Leg cramps", url: "https://www.nhs.uk/conditions/leg-cramps/" },
      { source: "NHS", title: "Restless legs syndrome", url: "https://www.nhs.uk/conditions/restless-legs-syndrome/" },
      { source: "NHS", title: "DVT (deep vein thrombosis)", url: "https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/" },
      { source: "PubMed", title: "Circadian rhythmicity of pain sensitivity in humans", url: "https://pubmed.ncbi.nlm.nih.gov/36103407/" },
      { source: "PubMed", title: "A Scoping Review of the Diurnal Variation in the Intensity of Neuropathic Pain", url: "https://pubmed.ncbi.nlm.nih.gov/34850188/" },
      { source: "PubMed", title: "Effect of Telephone Cognitive Behavioral Therapy for Insomnia in Older Adults With Osteoarthritis Pain: A Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/33616613/" },
      { source: "NIDDK", title: "Peripheral neuropathy", url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy" },
      { source: "NHS", title: "Back pain and when to get help", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "NICE", title: "Spondyloarthritis · Recognition and referral", url: "https://www.nice.org.uk/guidance/ng65/chapter/Recommendations" },
      { source: "NHLBI", title: "Insomnia treatment", url: "https://www.nhlbi.nih.gov/health/insomnia/treatment" },
      { source: "NHLBI", title: "Sleep apnea symptoms", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms" },
      { source: "NHS", title: "Insomnia and sleep habits", url: "https://www.nhs.uk/conditions/insomnia/" },
      {
        source: "J Pain / PMC",
        title:
          "Finan, Goodin & Smith – The Association of Sleep and Pain: An Update and a Path Forward",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4046588/",
      },
      {
        source: "J Neurosci / PMC",
        title:
          "Krause et al. – The Pain of Sleep Loss: A Brain Characterization in Humans",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6433768/",
      },
      {
        source: "Sleep Med Rev / PubMed",
        title:
          "Sun et al. – Prevalence of sleep disturbances in patients with chronic non-cancer pain: systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/33827029/",
      },
      {
        source: "PLoS One / PMC",
        title:
          "Staffe et al. – Total sleep deprivation increases pain sensitivity, impairs conditioned pain modulation and facilitates temporal summation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6892491/",
      },
      {
        source: "Sleep Med Rev / PubMed",
        title:
          "Selvanathan et al. – Cognitive behavioral therapy for insomnia in patients with chronic pain: systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/33610967/",
      },
      {
        source: "NIH / NHLBI",
        title: "Sleep Deprivation and Deficiency – patient information",
        url: "https://www.nhlbi.nih.gov/health/sleep-deprivation",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "How the nervous system can reduce pain signals.",
      },
      {
        title: "Measuring pain",
        href: "/understanding-pain/measuring-pain",
        blurb: "Why your clinician asks about sleep – it is part of the picture.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb:
          "The condition the deep-sleep-disruption experiment points straight at.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "why-do-i-wake-up-in-pain",
    title: "Why Do I Wake Up in Pain? Morning Stiffness, Joint Pain and Possible Causes",
    seoTitle: "Why Do I Wake Up in Pain? Stiff Joints",
    description: "Compare morning stiffness in your hands, knees and back with first-step heel pain. Learn what may help, what to track and when to seek care.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer: "Joints can feel stiff after hours of rest. Inflammation can make stiffness linger, and poor sleep can make pain feel stronger. Notice where it hurts and how long movement takes to get easier. A hot, swollen, painful joint needs urgent care today.",
    faqs: [
      { question: "Does morning stiffness always mean arthritis?", answer: "No. For example, heel pain on the first steps after rest can come from the tissue along the bottom of your foot. Location, swelling and changes with movement help a clinician assess the cause." },
      { question: "Does stiffness lasting over 30 minutes mean rheumatoid arthritis?", answer: "Duration alone cannot diagnose rheumatoid arthritis. Book an assessment if stiffness regularly lasts this long. Get persistent swelling checked even if you loosen up sooner." },
      { question: "Why does my back feel better once I get moving?", answer: "Movement can ease stiffness after rest. If back pain also wakes you late at night and has lasted for months, mention both details to your clinician. They may check for inflammatory back pain." },
    ],
    references: [
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
      { source: "NICE", title: "Osteoarthritis in over 16s: diagnosis and management", url: "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations" },
      { source: "NHS", title: "Symptoms of rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/symptoms/" },
      { source: "NICE", title: "Rheumatoid arthritis in adults: referral and diagnosis", url: "https://www.nice.org.uk/guidance/ng100/chapter/Recommendations" },
      { source: "NHS", title: "Plantar fasciitis", url: "https://www.nhs.uk/conditions/plantar-fasciitis/" },
      { source: "NHS", title: "Back pain", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "NICE", title: "Spondyloarthritis: recognition and referral", url: "https://www.nice.org.uk/guidance/ng65/chapter/Recommendations" },
      { source: "NHS", title: "Polymyalgia rheumatica", url: "https://www.nhs.uk/conditions/polymyalgia-rheumatica/" },
      { source: "NHS", title: "Temporal arteritis", url: "https://www.nhs.uk/conditions/temporal-arteritis/" },
      { source: "PubMed", title: "The Pain of Sleep Loss: A Brain Characterization in Humans", url: "https://pubmed.ncbi.nlm.nih.gov/30692228/" },
    ],
    related: [
      { title: "Arthritis pain", href: "/conditions/arthritis-pain", blurb: "Compare symptoms of osteoarthritis and inflammatory arthritis." },
      { title: "Pain and sleep", href: "/understanding-pain/pain-and-sleep", blurb: "Explore how a disturbed night affects the next day." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "Track changes in everyday tasks." },
    ],
  },
  {
    hub: HUB,
    slug: "pain-and-emotion",
    title: "Pain and emotion",
    seoTitle: "How Stress and Fear Can Affect Pain",
    description:
      "Learn how emotion and physical pain share brain pathways and why psychological therapies are part of some pain treatment plans.",
    status: "sourced",
    lastUpdated: "2026-08-27",
    answer:
      "Pain is defined by the world's pain scientists as an unpleasant sensory and emotional experience – emotion is part of pain, not a contaminant of it. Brain regions that process pain overlap with those that process feeling, and the brain's own volume-control system can amplify or dampen pain signals. That is why stress worsens pain, and why brain-targeted therapies can genuinely help.",
    faqs: [
      {
        question: "Is my pain just depression in disguise?",
        answer:
          "No. Pain and depression are distinct conditions that share brain machinery and feed each other – around 65% of people with depression report pain, and depression affects roughly half of patients in pain clinics. Having both does not make either less real, and good care takes both seriously at the same time.",
      },
      {
        question: "Why does stress make my pain worse?",
        answer:
          "Your brain runs a volume-control system that can amplify or suppress pain signals on their way through the spinal cord. Emotional state, anxiety, attention, and expectation all feed into it. Under stress the system tips toward amplification – the same signal genuinely hurts more. It is physiology, not weakness.",
      },
      {
        question: "If therapy helps my pain, does that mean it was all in my head?",
        answer:
          "No. Psychological therapies like CBT produce measurable, usually modest, reductions in pain and disability across dozens of randomized trials. They work because pain-processing and emotion-processing circuits overlap, so treatments that calm one can quiet the other. Using the brain's own machinery is working with real biology, not imagining things.",
      },
    ],
    references: [
      {
        source: "IASP",
        title: "IASP Announces Revised Definition of Pain (2020)",
        url: "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/",
      },
      {
        source: "Arch Intern Med / JAMA",
        title: "Bair et al. – Depression and pain comorbidity: a literature review",
        url: "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/216320",
      },
      {
        source: "Nat Rev Neurosci / PMC",
        title:
          "Bushnell, Čeko & Low – Cognitive and emotional control of pain and its disruption in chronic pain",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4465351/",
      },
      {
        source: "J Clin Invest / PMC",
        title: "Ossipov, Dussor & Porreca – Central modulation of pain",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2964993/",
      },
      {
        source: "Curr Opin Psychol / PMC",
        title:
          "Zale & Ditre – Pain-related fear, disability, and the fear-avoidance model of chronic pain",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4383173/",
      },
      {
        source: "Expert Rev Neurother / PMC",
        title: "Quartana, Campbell & Edwards – Pain catastrophizing: a critical review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2696024/",
      },
      {
        source: "Annu Rev Neurosci / PMC",
        title:
          "Atlas – How Instructions, Learning, and Expectations Shape Pain and Neurobiological Responses",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11793868/",
      },
      {
        source: "Psychosom Med / PMC",
        title:
          "Eisenberger – The neural bases of social pain: evidence for shared representations with physical pain",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3273616/",
      },
      {
        source: "Cochrane",
        title:
          "Williams et al. – Psychological therapies for the management of chronic pain in adults (plain-language summary)",
        url: "https://www.cochrane.org/CD007407/SYMPT_what-are-benefits-and-risks-psychological-therapies-adults-persistent-and-distressing-pain-neither",
      },
      papers.affect.reference,
      papers.fear.reference,
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The signal path the brain's volume control acts on.",
      },
      {
        title: "Pain and sleep",
        href: "/understanding-pain/pain-and-sleep",
        blurb: "The other everyday amplifier, and the same modulatory circuits.",
      },
      {
        title: "The mind and the brain",
        href: "/future-of-pain-medicine/mind-and-brain",
        blurb: "Treatments now being built on exactly this circuitry.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "The treatments that work this circuitry today.",
      },
      {
        title: "Attention and distraction",
        href: "/understanding-pain/attention-and-distraction",
        blurb: "Explore the role of attention in the experience of pain.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "the-placebo-effect",
    title: "What is the placebo effect?",
    seoTitle: "What Is the Placebo Effect? A Psychology Example",
    description:
      "Can a cream with no pain medicine change how much you hurt? See how expectations and learned associations can affect pain and how researchers test this.",
    status: "sourced",
    lastUpdated: "2026-12-23",
    answer:
      "The placebo effect is a change in symptoms that comes from the experience of receiving treatment. In psychology, expectation and learning help explain it. For example, if a cream has eased pain before, a similar cream without the active ingredient may also bring real relief.",
    faqs: [
      {
        question: "Can the placebo effect happen with an active pain medicine?",
        answer:
          "Yes. Expectations and past learning can influence pain even when a medicine has an active ingredient. That is one reason researchers try to give both groups in a trial the same instructions and attention.",
      },
      {
        question: "What is the difference between a placebo and the placebo effect?",
        answer:
          "A placebo is a comparison treatment, such as a pill without the drug being tested. The placebo effect is the change linked to receiving care, including expectations and past learning. The placebo response includes all change observed in the placebo group, whatever the cause.",
      },
      {
        question: "If a placebo helped me, does that mean my pain wasn't real?",
        answer:
          "No. Pain and relief are real experiences. In some experiments, blocking the body’s opioid receptors reduced placebo pain relief. An individual response cannot establish why a person felt better or how much pain they had.",
      },
      {
        question: "Do placebos work if you know it's a placebo?",
        answer:
          "Some people report relief even when they know a pill is a placebo. Small, short studies in irritable bowel syndrome and chronic low back pain found differences in self-reported symptoms. Results vary and cannot predict how one person will respond.",
      },
      {
        question: "How long does the placebo effect last?",
        answer:
          "There is no fixed duration. Some experiments measure changes during a single session. A back pain study compared groups after three weeks. A later follow-up cannot isolate the effect of the placebo over five years because symptoms and other treatments may have changed.",
      },
      {
        question: "Can expecting side effects give me side effects?",
        answer:
          "Expectations can sometimes contribute to symptoms, a phenomenon called the nocebo effect. Symptoms after a medicine can also come from the medicine itself or another condition. Ask a clinician to evaluate new or concerning symptoms.",
      },
    ],
    references: [
      {
        source: "BMJ / PMC",
        title: "Kaptchuk et al. – Components of placebo effect: randomised controlled trial in patients with irritable bowel syndrome",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2364862/",
      },
      {
        source: "Lancet / PubMed",
        title: "Levine, Gordon & Fields – The mechanism of placebo analgesia (1978)",
        url: "https://pubmed.ncbi.nlm.nih.gov/80579/",
      },
      {
        source: "Nat Rev Neurosci / PMC",
        title:
          "Wager & Atlas – The neuroscience of placebo effects: connecting context, learning and health",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013051/",
      },
      {
        source: "Science / PubMed",
        title:
          "Eippert et al. – Direct evidence for spinal cord involvement in placebo analgesia",
        url: "https://pubmed.ncbi.nlm.nih.gov/19833962/",
      },
      {
        source: "PLoS ONE",
        title:
          "Kaptchuk et al. – Placebos without deception: a randomized controlled trial in irritable bowel syndrome",
        url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0015591",
      },
      {
        source: "PAIN / PMC",
        title:
          "Carvalho et al. – Open-label placebo treatment in chronic low back pain: a randomized controlled trial",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5113234/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Kaptchuk et al. – Open-label placebo for chronic low back pain: a 5-year follow-up",
        url: "https://pubmed.ncbi.nlm.nih.gov/33259459/",
      },
      {
        source: "JAMA Netw Open",
        title:
          "Haas et al. – Frequency of adverse events in the placebo arms of COVID-19 vaccine trials: systematic review and meta-analysis",
        url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2788172",
      },
      {
        source: "Cochrane / PMC",
        title:
          "Hróbjartsson & Gøtzsche – Placebo interventions for all clinical conditions",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7156905/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Tuttle et al. – Increasing placebo responses over time in U.S. clinical trials of neuropathic pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/26307858/",
      },
      {
        source: "NIH / NCCIH",
        title: "Placebo Effect – patient information",
        url: "https://www.nccih.nih.gov/health/placebo-effect",
      },
      {
        source: "Psychother Psychosom (2018)",
        title:
          "Evers et al. – Implications of placebo and nocebo effects for clinical practice: expert consensus (terminology)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29895014/",
      },
      {
        source: "AMA",
        title:
          "AMA Code of Medical Ethics Opinion 2.1.4 – Use of Placebo in Clinical Practice",
        url: "https://code-medical-ethics.ama-assn.org/ethics-opinions/use-placebo-clinical-practice",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The descending pain-control system placebo relief runs on.",
      },
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb: "Expectation is one dial on the same volume control.",
      },
      {
        title: "Measuring pain",
        href: "/understanding-pain/measuring-pain",
        blurb: "Why self-reported relief is real data, and how to give better data.",
      },
      {
        title: "The nocebo effect",
        href: "/understanding-pain/the-nocebo-effect",
        blurb: "The evil twin gets its own page: expectation running in reverse.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "the-nocebo-effect",
    title: "The nocebo effect",
    seoTitle: "Why Expecting Pain Can Make It Worse",
    description:
      "Learn about the nocebo effect, how expectations can influence pain and side effects, and why the words clinicians use matter.",
    status: "sourced",
    lastUpdated: "2026-09-08",
    answer:
      "The nocebo effect is a real, measurable worsening of symptoms caused by expecting harm – the mirror image of the placebo effect. Warnings, labels, and past experiences set the expectation; the nervous system then produces more pain or more side effects to match. It has its own chemistry (anxiety and cholecystokinin), can be blocked with a drug, and can cancel out a real painkiller. The symptoms are not imagined – they are the body responding to the story it was given.",
    faqs: [
      {
        question: "What is the nocebo effect, in plain terms?",
        answer:
          "It is a genuine increase in pain or side effects produced by expecting them, rather than by a treatment's ingredients. The name is Latin for “I shall harm,” the opposite of placebo (“I shall please”). In pain it has a known pathway: expecting harm raises anxiety, which recruits the brain chemical cholecystokinin and turns pain signaling up. Blocking that chemical with proglumide erases the extra pain.",
      },
      {
        question: "What is the difference between placebo and nocebo?",
        answer:
          "Both are the nervous system responding to expectation. Placebo relief runs on the body's own opioid chemistry and is blocked by naloxone; nocebo pain runs partly on anxiety and cholecystokinin and is blocked by proglumide. They are separate circuits pointed in opposite directions, and both produce real, measurable changes in what you feel.",
      },
      {
        question: "Can expecting side effects really cause them?",
        answer:
          "Yes. Men warned about sexual side effects of finasteride reported them nearly three times as often (43.6% vs 15.3%). About 35% of people given only saline in COVID-19 vaccine trials reported systemic side effects. In the SAMSON statin trial, placebo months were nearly as symptomatic as statin months – about 90% of the symptom burden was present on an inert tablet.",
      },
      {
        question: "Does nocebo mean my symptoms are all in my head?",
        answer:
          "No. A symptom produced by expectation is produced by the same nervous system as any other symptom and feels identical. In one study a sentence cancelled the relief from a real opioid infusion that was still running. That shows how powerful the system is, not that the symptoms are fake. Knowing where a symptom comes from can change what you do about it, which is why the science matters.",
      },
      {
        question: "How can I reduce nocebo effects?",
        answer:
          "Ask how many people out of 100 get a side effect, so rare things are heard as rare. Ask what alarming words on a scan report mean. Tell your clinician if you have read frightening things about a treatment, so they can frame the plan. And treat new symptoms during a medication change as data to record and discuss, not as a verdict. Informed consent stays intact – the evidence favors better framing, not less information.",
      },
    ],
    references: [
      {
        source: "N Engl J Med / PubMed",
        title: "Colloca & Barsky – Placebo and Nocebo Effects (2020 review)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32023375/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Benedetti et al. – Blockade of nocebo hyperalgesia by the cholecystokinin antagonist proglumide (1997)",
        url: "https://pubmed.ncbi.nlm.nih.gov/9211474/",
      },
      {
        source: "Sci Transl Med / PubMed",
        title:
          "Bingel et al. – The effect of treatment expectation on drug efficacy: imaging the analgesic benefit of the opioid remifentanil (2011)",
        url: "https://pubmed.ncbi.nlm.nih.gov/21325618/",
      },
      {
        source: "Anesth Analg / PubMed",
        title:
          "Varelmann et al. – Nocebo-induced hyperalgesia during local anesthetic injection (2010)",
        url: "https://pubmed.ncbi.nlm.nih.gov/20042440/",
      },
      {
        source: "J Sex Med / PubMed",
        title:
          "Mondaini et al. – Finasteride 5 mg and sexual side effects: how many are related to a nocebo phenomenon? (2007)",
        url: "https://pubmed.ncbi.nlm.nih.gov/17655657/",
      },
      {
        source: "N Engl J Med / PubMed",
        title:
          "Wood et al. – N-of-1 trial of a statin, placebo, or no treatment to assess side effects (SAMSON, 2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33196154/",
      },
      {
        source: "J Am Coll Cardiol / PubMed",
        title:
          "Howard et al. – Side effect patterns in a crossover trial of statin, placebo, and no treatment (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/34531021/",
      },
      {
        source: "JAMA Netw Open",
        title:
          "Haas et al. – Frequency of adverse events in the placebo arms of COVID-19 vaccine trials: systematic review and meta-analysis (2022)",
        url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2788172",
      },
      {
        source: "Psychother Psychosom / PubMed",
        title:
          "Evers et al. – Implications of placebo and nocebo effects for clinical practice: expert consensus (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29895014/",
      },
      {
        source: "Int Rev Neurobiol / PubMed",
        title: "Faasse & Martin – The power of labeling in nocebo effects (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/30146055/",
      },
      {
        source: "NIH / NCCIH",
        title: "Placebo Effect – patient information (includes nocebo)",
        url: "https://www.nccih.nih.gov/health/placebo-effect",
      },
    ],
    related: [
      {
        title: "The placebo effect",
        href: "/understanding-pain/the-placebo-effect",
        blurb: "The same machinery pointed the other way: expectation as relief.",
      },
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb: "The fear-avoidance loop is nocebo played out over months.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "What the alarming words on an imaging report mean.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "attention-and-distraction",
    title: "Attention and distraction",
    seoTitle: "Why Distraction Can Ease Pain",
    description:
      "See how attention changes pain signals between the brain and spinal cord, what brain scans reveal and where distraction has limits.",
    status: "sourced",
    lastUpdated: "2026-10-04",
    answer:
      "Distraction reduces pain because attention is a real dial on the pain system, not a trick. Focusing elsewhere activates the periaqueductal grey, the brainstem's pain-control hub, which damps incoming signals at the spinal cord – brain scans show pain regions quieting as reported pain falls. The effect is strongest for brief, procedural pain like needles and dressing changes, and it cuts both ways: watching for pain turns the dial up.",
    faqs: [
      {
        question: "Does distraction really reduce pain?",
        answer:
          "Yes, measurably. In imaging studies, people rate the same painful heat as less intense when absorbed in a demanding task, and activity across the brain's pain-processing regions falls in step. A 2018 Cochrane review of 59 trials found distraction lowered children's self-reported pain and distress during needle procedures, though most trials were small and the evidence quality was low. The effect is moderate, real, and strongest for brief pain.",
      },
      {
        question: "How does attention change pain?",
        answer:
          "Through the descending pain-modulation pathway. Signals from the cortex reach the periaqueductal grey in the brainstem, which sends fibers down to the spinal cord's dorsal horn and adjusts how much incoming pain signal is passed upward. A 2002 Oxford study showed periaqueductal grey activity rising during distraction, and the more it rose, the more reported pain fell. Attention is one input to that dial.",
      },
      {
        question: "Why does music help with pain?",
        answer:
          "Music pulls on two dials at once. It occupies attention, more when you chose it and follow it closely, and it shifts mood. Research separating the two found attention mainly lowers how intense pain feels, while mood mainly lowers how unpleasant it feels, through partly different brain circuits. That is also why the effect is personal: music that bores you barely distracts at all.",
      },
      {
        question: "Can focusing on pain make it worse?",
        answer:
          "It can. The same volunteers who felt less pain while distracted felt more when asked to focus on the heat. Persistent pain tends to train vigilance – scanning, bracing, checking, which is understandable but holds the dial up. Warnings and expectations work the same way, which is the nocebo effect. This does not mean attention causes pain; it means the pain system has an amplifier, and attention feeds it in both directions.",
      },
      {
        question: "Does distraction work for chronic pain?",
        answer:
          "Less well. Distraction is strongest for brief, predictable pain, because the absorbing task has to last as long as the pain does. For pain lasting months, it can help through the worst hours but is not a plan. The more useful descendant of this science is attention retraining – structured approaches taught in cognitive-behavioral, acceptance-based, and mindfulness programs, which work the same dial with more patience. A pain psychologist or your clinician can match the approach to your pain.",
      },
    ],
    references: [
      {
        source: "J Neurosci / PubMed",
        title:
          "Tracey et al. – Imaging attentional modulation of pain in the periaqueductal gray in humans (2002)",
        url: "https://pubmed.ncbi.nlm.nih.gov/11923440/",
      },
      {
        source: "Brain / PubMed",
        title:
          "Bantick et al. – Imaging how attention modulates pain in humans using functional MRI (2002)",
        url: "https://pubmed.ncbi.nlm.nih.gov/11844731/",
      },
      {
        source: "Pain / PubMed",
        title:
          "Villemure & Bushnell – Cognitive modulation of pain: how do attention and emotion influence pain processing? (2002)",
        url: "https://pubmed.ncbi.nlm.nih.gov/11839418/",
      },
      {
        source: "J Neurosci / PubMed",
        title:
          "Villemure & Bushnell – Mood influences supraspinal pain processing separately from attention (2009)",
        url: "https://pubmed.ncbi.nlm.nih.gov/19158297/",
      },
      {
        source: "Cochrane / PubMed",
        title:
          "Birnie et al. – Psychological interventions for needle-related procedural pain and distress in children and adolescents (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/30284240/",
      },
      {
        source: "Pain Management Nursing",
        title:
          "Tavakolnia et al. – Efficacy of distraction techniques on pre-school children's pain and physiological indicators during venipuncture: a randomized controlled trial (2026)",
        url: "https://doi.org/10.1016/j.pmn.2026.09.020",
      },
      {
        source: "Pain / PubMed",
        title:
          "Hoffman et al. – Virtual reality as an adjunctive pain control during burn wound care in adolescent patients (2000)",
        url: "https://pubmed.ncbi.nlm.nih.gov/10692634/",
      },
      {
        source: "Front Virtual Real / PubMed",
        title:
          "Hoffman et al. – Virtual reality analgesia for children with large severe burn wounds during burn wound debridement (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33585833/",
      },
      {
        source: "NCBI StatPearls",
        title: "Pain Theory (gate control and descending modulation)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK545194/",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The spinal gate this dial is wired into.",
      },
      {
        title: "The nocebo effect",
        href: "/understanding-pain/the-nocebo-effect",
        blurb: "What happens when attention and expectation turn the dial up.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "Attention retraining for pain that persists.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "central-sensitization",
    title: "Central sensitization",
    seoTitle: "Why Pain Gets Amplified in Central Sensitization",
    description:
      "Learn what central sensitization feels like, how the brain and spinal cord amplify signals and how it relates to nociplastic pain.",
    status: "sourced",
    lastUpdated: "2026-11-14",
    answer:
      "Central sensitization is a state in which the spinal cord and brain become more responsive to incoming signals, so the same input produces more pain. Light touch can hurt, pain can spread beyond the original site, and it can outlast its cause. It is a real, measurable change in the nervous system, and researchers describe it as reversible.",
    faqs: [
      {
        question: "Does central sensitization mean the pain is in my head?",
        answer:
          "No. It means the pain system itself has become more sensitive – a physical change in how nerve cells in the spinal cord and brain respond, which can be detected with electrical recordings and brain imaging. The pain is as real as pain from an injury. What differs is where the problem sits: in the amplifier rather than only at the source.",
      },
      {
        question: "What are the signs of central sensitization?",
        answer:
          "Pain from things that should not hurt, such as light touch or clothing; stronger pain than expected from things that do hurt; tenderness that spreads beyond the original area; and pain that lingers after a stimulus has stopped. It often comes with fatigue and poor sleep. There is no single test – clinicians recognize it from the overall pattern.",
      },
      {
        question: "Is central sensitization the same as nociplastic pain?",
        answer:
          "Not quite. Central sensitization is a mechanism: nerve cells in the central nervous system becoming more excitable. Nociplastic pain is a clinical category for pain that arises from altered pain processing rather than from tissue damage or nerve injury. Sensitization is thought to be a major contributor to nociplastic pain, but researchers say the mechanisms are not fully understood.",
      },
      {
        question: "Can central sensitization be reversed?",
        answer:
          "The original scientific definition describes it as a prolonged but reversible increase in nerve-cell excitability, and in healthy volunteers it can be switched on briefly and fades again. In long-standing pain the realistic picture is gradual improvement rather than a switch being flipped. Reviews find that both medicines and non-drug approaches can reduce sensitization and improve outcomes in several conditions.",
      },
      {
        question: "What helps a sensitized pain system?",
        answer:
          "Approaches that act on the nervous system as a whole rather than on one sore spot: regular movement and exercise, understanding how pain works, and certain medicines that act on pain processing. The evidence shows modest average benefits. Treatments aimed only at the tissues, including anti-inflammatory drugs, opioids, injections, and surgery, tend to help less with this kind of pain. If opioid use is becoming hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
    ],
    references: [
      {
        source: "IASP",
        title: "IASP Terminology – pain definitions (central sensitization, nociplastic pain)",
        url: "https://www.iasp-pain.org/resources/terminology/",
      },
      {
        source: "Pain / PubMed",
        title: "Woolf – Central sensitization: implications for the diagnosis and treatment of pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/20961685/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Fitzcharles et al. – Nociplastic pain: towards an understanding of prevalent pain conditions",
        url: "https://pubmed.ncbi.nlm.nih.gov/34062144/",
      },
      {
        source: "The Lancet Rheumatology / PubMed",
        title: "Nijs et al. – Central sensitisation in chronic pain conditions: latest discoveries and their potential for precision medicine",
        url: "https://pubmed.ncbi.nlm.nih.gov/38279393/",
      },
      {
        source: "Pain / PubMed",
        title: "Kosek et al. – Chronic nociplastic pain affecting the musculoskeletal system: clinical criteria and grading system",
        url: "https://pubmed.ncbi.nlm.nih.gov/33974577/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Geneen et al. – Physical activity and exercise for chronic pain in adults: an overview of Cochrane Reviews",
        url: "https://pubmed.ncbi.nlm.nih.gov/28436583/",
      },
      {
        source: "The Journal of Pain / PubMed",
        title: "Watson et al. – Pain neuroscience education for adults with chronic musculoskeletal pain: a mixed-methods systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/30831273/",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The signal, the spinal gate, and the brain – the system that sensitization turns up.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Nociceptive, neuropathic, nociplastic: where a sensitized system fits.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb: "The condition where a sensitized pain system is the main event.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "The treatments that retrain pain rather than mask it.",
      },
      {
        title: "Precision pain medicine",
        href: "/future-of-pain-medicine/precision-pain-medicine",
        blurb: "Matching treatment to the mechanism, not just the diagnosis.",
      },
    ],
  },
];

export function getArticle(hub: string, slug: string): Article | undefined {
  return ARTICLES.find((a) => a.hub === hub && a.slug === slug);
}
