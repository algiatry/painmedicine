import type { PageMeta } from "./schema";

export type Hub = PageMeta & {
  heading: string;
  intro: string[];
  /**
   * Spoke pages. A `href` marks a spoke that is live – the hub renders it as a
   * link; items without `href` render as a roadmap of what is still coming.
   */
  planned: { title: string; blurb: string; href?: string }[];
  faqs?: { question: string; answer: string }[];
};


/**
 * Hub landing pages. Status is "pending-review" – structural/orientational
 * copy only, no clinical claims, until council reviewer credentials are
 * confirmed (see CONTENT-TEMPLATE.md gating rules).
 */
export const HUBS: Hub[] = [
  {
    slug: "what-is-pain-medicine",
    title: "What is pain medicine?",
    seoTitle: "What Does a Pain Specialist Do?",
    description:
      "Learn how pain medicine works, who is on a pain care team and when to ask about a referral to a specialist.",
    status: "sourced",
    lastUpdated: "2026-11-15",
    heading: "What is pain medicine?",
    intro: [
      "Pain medicine is a recognized medical specialty – physicians who complete additional fellowship training focused specifically on diagnosing and treating pain, then earn board certification in the field.",
      "Modern pain medicine is multidisciplinary. A pain specialist typically works alongside physical therapists, psychologists, and pharmacists, because chronic pain involves far more than the site where it hurts.",
      "This hub explains the specialty in plain language: how pain physicians train, how a pain clinic differs from primary care, what happens at a first appointment, and when it makes sense to ask for a referral.",
    ],
    planned: [
      {
        title: "When should I see a pain specialist?",
        blurb: "Decide when to ask about a referral, what needs urgent care and how to plan a follow-up.",
        href: "/what-is-pain-medicine/when-to-see-a-pain-specialist",
      },
      {
        title: "What kind of doctor should I see for pain?",
        blurb: "Compare specialties, ask for a referral and check coverage before booking.",
        href: "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain",
      },
      {
        title: "What does a pain doctor do?",
        blurb: "Follow one patient’s goal from the exam through testing, treatment choices and follow-up.",
        href: "/what-is-pain-medicine/what-does-a-pain-management-doctor-do",
      },
      {
        title: "How pain physicians train",
        blurb:
          "The nine-year road: six residency doors, one 12-month accredited fellowship, one shared board exam, and how to verify the credential.",
        href: "/what-is-pain-medicine/how-pain-physicians-train",
      },
      {
        title: "The pain team",
        blurb:
          "Why good pain care combines medical, physical, and behavioral expertise – the biopsychosocial model, and the evidence for team-based care.",
        href: "/what-is-pain-medicine/the-pain-team",
      },
      {
        title: "Your first visit",
        blurb:
          "What to expect, what to bring, how long it takes, and the safety habits that mark a careful clinic.",
        href: "/what-is-pain-medicine/your-first-visit",
      },
      {
        title: "Pain clinics vs. pain medicine",
        blurb:
          "“Pain clinic” is a sign anyone can hang. The five checkable signals of a credentialed practice.",
        href: "/what-is-pain-medicine/pain-clinics-vs-pain-medicine",
      },
    ],
    faqs: [
      {
        question: "Is pain medicine a real medical specialty?",
        answer:
          "Yes. Pain medicine is a fellowship-trained subspecialty with formal board certification pathways in the United States, entered most commonly from anesthesiology, physical medicine and rehabilitation, neurology, or psychiatry.",
      },
      {
        question: "When should I see a pain specialist?",
        answer:
          "A common reason for referral is pain that persists beyond expected healing time or does not respond to initial treatment from your primary care clinician. Your primary care physician can help you decide whether a referral makes sense for your situation.",
      },
    ],
  },
  {
    slug: "understanding-pain",
    title: "Understanding pain",
    seoTitle: "What Is Pain? Types, Causes and How Pain Works",
    description:
      "Learn what pain means, follow a signal from nerves to brain and see how to describe pain intensity and its impact on daily life.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    heading: "What is pain?",
    intro: [
      "Pain is an unpleasant experience that involves both physical sensations and emotions. It can signal an injury, and it can also continue after tissues heal.",
      "The same injury can feel different to two people. Sleep, stress and past experiences can all shape how much it hurts.",
    ],
    planned: [
      {
        title: "How pain works",
        blurb:
          "Nociceptors, the spinal “gate,” and central sensitization – the science of hurting, made readable.",
        href: "/understanding-pain/how-pain-works",
      },
      {
        title: "The three types of pain",
        blurb:
          "Nociceptive, neuropathic, and nociplastic pain – the modern classification and why it guides treatment.",
        href: "/understanding-pain/types-of-pain",
      },
      {
        title: "Nerve pain vs. muscle pain vs. joint pain",
        blurb: "Compare burning, tenderness and stiffness, see what may help and learn when to seek care.",
        href: "/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain",
      },
      {
        title: "Why does my body ache all over?",
        blurb: "Compare causes of body aches with or without fever and learn when to seek help.",
        href: "/understanding-pain/why-does-my-body-ache-all-over",
      },
      {
        title: "Burning, tingling and pins and needles",
        blurb: "Learn when a sleeping limb needs a change of position and when numbness needs urgent care.",
        href: "/understanding-pain/burning-tingling-pins-and-needles",
      },
      {
        title: "Why does pain come and go?",
        blurb: "Compare separate episodes with flare-ups and learn what to track between them.",
        href: "/understanding-pain/why-does-pain-come-and-go",
      },
      {
        title: "Pain despite normal tests",
        blurb: "Understand what a blood test or scan can tell you and plan the next conversation with your clinician.",
        href: "/understanding-pain/pain-despite-normal-tests",
      },
      {
        title: "Acute vs. chronic pain",
        blurb:
          "Why an injury can still hurt after healing, when to seek care and what recovery can look like.",
        href: "/understanding-pain/acute-vs-chronic-pain",
      },
      {
        title: "Why does pain move around my body?",
        blurb: "Compare pain that shifts between joints, travels down a limb or affects several areas at once.",
        href: "/understanding-pain/why-does-pain-move-around-my-body",
      },
      {
        title: "Measuring pain",
        blurb:
          "Why the 0-to-10 scale is imperfect, and better ways to describe pain to your clinician.",
        href: "/understanding-pain/measuring-pain",
      },
      {
        title: "Why does my skin hurt to touch?",
        blurb: "Explore painful light touch, scalp tenderness and skin sensitivity without a rash.",
        href: "/understanding-pain/why-does-my-skin-hurt-to-touch",
      },
      {
        title: "Pain on one side of the body",
        blurb: "Compare pain in one area with symptoms across one side and check urgent warning signs.",
        href: "/understanding-pain/pain-on-one-side-of-the-body",
      },
      {
        title: "Pain and sleep",
        blurb:
          "Why pain can feel worse at night, what to try when it wakes you and when to get help.",
        href: "/understanding-pain/pain-and-sleep",
      },
      {
        title: "Why do I wake up in pain?",
        blurb: "Compare morning stiffness with first-step heel pain and learn what to track as you get moving.",
        href: "/understanding-pain/why-do-i-wake-up-in-pain",
      },
      {
        title: "Pain and emotion",
        blurb:
          "Emotion is in the definition of pain itself. The shared brain circuitry, the fear-avoidance loop, and why brain-targeted care is not an insult.",
        href: "/understanding-pain/pain-and-emotion",
      },
      {
        title: "The placebo effect",
        blurb:
          "Real, blockable-with-a-drug biology: expectation switching on the brain's own pain-relief chemistry, and the limits of what it can do.",
        href: "/understanding-pain/the-placebo-effect",
      },
      {
        title: "The nocebo effect",
        blurb:
          "Expectation running in reverse: the chemistry that turns pain up, the sentence that cancelled an opioid, and why side effects you were warned about arrive on schedule.",
        href: "/understanding-pain/the-nocebo-effect",
      },
      {
        title: "Attention and distraction",
        blurb:
          "Why a cartoon helps a child through a blood draw: attention is a real dial on the brainstem's pain-control pathway, caught on brain scans, and it turns both ways.",
        href: "/understanding-pain/attention-and-distraction",
      },
      {
        title: "Central sensitization",
        blurb:
          "When the amplifier is the problem: how the nervous system turns up its own gain, what that feels like, and why it changes which treatments help.",
        href: "/understanding-pain/central-sensitization",
      },
    ],
  },
  {
    slug: "treatments",
    title: "Pain treatments today",
    seoTitle: "Pain Relief Options and How They Compare",
    description:
      "Compare pain medicines, injections, physical therapy and behavioral approaches. See what the evidence says about each option.",
    status: "sourced",
    lastUpdated: "2026-12-16",
    heading: "Know your options",
    intro: [
      "Pain medicine today offers far more than pills. Treatment spans medication classes with very different mechanisms, image-guided procedures, neuromodulation devices, and physical and psychological therapies with real evidence behind them.",
      "This hub maps the whole landscape so you can understand what each option is, what the evidence says, and what questions to bring to your physician. It describes – it does not prescribe. Treatment decisions belong with you and your care team.",
    ],
    planned: [
      {
        title: "Chronic pain management without opioids",
        blurb: "Compare nonopioid treatments for chronic back pain, knee arthritis and painful diabetic neuropathy.",
        href: "/treatments/pain-management-without-opioids",
      },
      {
        title: "Medications for pain",
        blurb:
          "What pain medications are and the different types of pain relievers – acetaminophen and the NSAIDs, topicals, the nerve-pain medications, opioids, and the first new class in decades, and how to tell which one is right for you.",
        href: "/treatments/medications-for-pain",
      },
      {
        title: "CGRP therapies and headache medications",
        blurb:
          "The antibodies and gepants designed for migraine, how they differ from triptans, what the trials show, and where Botox and cluster-headache care fit.",
        href: "/treatments/cgrp-and-headache-treatments",
      },
      {
        title: "Antidepressants and anticonvulsants for pain",
        blurb:
          "Gabapentin vs. pregabalin vs. duloxetine for nerve pain. Compare side effects, see where amitriptyline fits and plan your follow-up.",
        href: "/treatments/antidepressants-and-anticonvulsants",
      },
      {
        title: "Topical treatments for pain",
        blurb:
          "Lidocaine, capsaicin, and diclofenac gel: local tools for a joint or a strip of skin you can reach, and what the trials add over rubbing.",
        href: "/treatments/topicals-for-pain",
      },
      {
        title: "Muscle relaxants for pain",
        blurb:
          "Most of these pills sedate the nervous system, not the muscle. Short-term for a seized-up back, little for staying on them, and adding cyclobenzaprine to naproxen did not help in an ED trial.",
        href: "/treatments/muscle-relaxants-for-pain",
      },
      {
        title: "Suzetrigine (Journavx)",
        blurb:
          "The NaV1.8 blocker approved in January 2025 for acute pain, not for chronic pain.",
        href: "/treatments/suzetrigine",
      },
      {
        title: "Acetaminophen and NSAIDs",
        blurb:
          "Compare ibuprofen, naproxen and acetaminophen for pain relief, timing and safety. Learn what to check before combining products.",
        href: "/treatments/acetaminophen-and-nsaids",
      },
      {
        title: "Interventional procedures",
        blurb:
          "The image-guided middle layer between pills and surgery: blocks, radiofrequency ablation, stimulators you can test-drive, and the window rule that makes them all work.",
        href: "/treatments/interventional-procedures",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        blurb:
          "A diagnostic block is a question. Ablation is the next step only if the answer was yes. What MINT found, and what NICE still considers.",
        href: "/treatments/nerve-blocks-and-rfa",
      },
      {
        title: "Epidural steroid injections",
        blurb:
          "The most common interventional shot: modest short-term relief for radiating nerve-root pain, little for ordinary back pain, and a rare neurologic warning from the FDA.",
        href: "/treatments/epidural-steroid-injections",
      },
      {
        title: "Joint steroid injections",
        blurb:
          "Cortisone into a knee, shoulder, or hip: weeks of relief, not a cartilage rebuild, and not an epidural.",
        href: "/treatments/joint-steroid-injections",
      },
      {
        title: "Vertebroplasty and kyphoplasty",
        blurb:
          "Two 2009 sham trials found vertebroplasty no better than a simulated procedure. Kyphoplasty is a cousin, not a rebuttal.",
        href: "/treatments/vertebroplasty-and-kyphoplasty",
      },
      {
        title: "Intrathecal pumps",
        blurb:
          "A reservoir under the skin for cancer pain that outruns pills. Hardware, refills, and real risks.",
        href: "/treatments/intrathecal-pumps",
      },
      {
        title: "Spinal cord stimulation",
        blurb:
          "The implanted stimulator, the test-first trial, success rates, the newer closed-loop devices, and the real limits.",
        href: "/treatments/spinal-cord-stimulation",
      },
      {
        title: "Physical & behavioral therapies",
        blurb:
          "The active half of pain medicine: movement as medicine, the pacing skill that ends the boom-bust cycle, and what CBT and mindfulness deliver.",
        href: "/treatments/physical-and-behavioral-therapies",
      },
      {
        title: "Movement as medicine",
        blurb:
          "Exercise for pain: Hayden's Cochrane review, why guidelines put it first, and why adherence is the active ingredient.",
        href: "/treatments/movement-as-medicine",
      },
      {
        title: "Pacing for pain",
        blurb:
          "The boom-bust escape: a bad-day baseline, increased by plan not by pain.",
        href: "/treatments/pacing-for-pain",
      },
      {
        title: "CBT and mindfulness for pain",
        blurb:
          "Cochrane CBT evidence and Cherkin's JAMA trial: MBSR and CBT both beat usual care for chronic low back pain.",
        href: "/treatments/cbt-and-mindfulness-for-pain",
      },
      {
        title: "Piriformis syndrome and the deep hip",
        blurb:
          "The sciatica that does not start at the spine: the deep-hip muscle over the nerve, the four-feature diagnosis, and what a physical therapy program for it is built to do.",
        href: "/treatments/piriformis-syndrome",
      },
      {
        title: "Comparing your options",
        blurb:
          "The evidence map: why almost everything helps “modestly,” why modest wins stack, and how to read any treatment claim like the field does.",
        href: "/treatments/comparing-your-options",
      },
      {
        title: "Complementary treatments for pain",
        blurb:
          "Acupuncture, TENS, and spinal manipulation: small average effects, sometimes real, never a substitute for the active plan.",
        href: "/treatments/complementary-pain-treatments",
      },
      {
        title: "Pain medicines and kidney disease",
        href: "/treatments/pain-medicines-and-kidney-disease",
        blurb: "What eGFR means for a medication review and how to plan for sick days.",
      },
      {
        title: "Pain medicines and liver disease",
        href: "/treatments/pain-medicines-and-liver-disease",
        blurb: "How to spot duplicate ingredients and prepare questions about cirrhosis.",
      },
      {
        title: "Pain medications & your organs",
        blurb:
          "Liver, kidneys, heart, and gut: the established label limits printed as literacy – acetaminophen stacking, the kidney “triple whammy,” and the 2015 FDA heart warning in plain terms.",
        href: "/treatments/medication-organ-safety",
      },
      {
        title: "Opioids, honestly",
        blurb:
          "Dependence vs. addiction, tolerance and the trap at the end of it, the combinations that kill, naloxone, safe storage, and how tapers succeed.",
        href: "/treatments/opioid-stewardship",
      },
      {
        title: "Opioids for acute pain",
        blurb:
          "What the largest evidence overview found: real relief after procedures and in abdominal emergencies, very little for sprains and strains, none for acute back or neck pain, and why ibuprofen is often the evidence working.",
        href: "/treatments/opioids-for-acute-pain",
      },
      {
        title: "Ketamine",
        blurb:
          "The anesthetic now sold by mail: what blocking NMDA receptors does to amplified pain, what infusion trials show, and why a monitored clinic differs from a lozenge at home.",
        href: "/treatments/ketamine",
      },
      {
        title: "Buprenorphine for chronic pain",
        blurb:
          "Not only the addiction drug: a partial-agonist opioid with a ceiling on breathing suppression, its pain-specific products, and what the 2025 trial of switching from high-dose opioids found.",
        href: "/treatments/buprenorphine-for-pain",
      },
      {
        title: "Kratom",
        blurb: "What studies say about pain relief, dependence and concentrated 7-OH products.",
        href: "/treatments/kratom",
      },
      {
        title: "Cannabis and cannabinoids for pain",
        blurb:
          "Compare THC and CBD trials for nerve pain, arthritis and fibromyalgia, including effects on sleep and daily life.",
        href: "/treatments/cannabis-and-cannabinoids",
      },
      {
        title: "Tapering opioids safely",
        blurb:
          "Slow and agreed, never abrupt: what the CDC's 2022 guideline says, what withdrawal means, and why forced tapers proved dangerous.",
        href: "/treatments/tapering-opioids",
      },
    ],
  },
  {
    slug: "conditions",
    title: "Pain conditions",
    seoTitle: "Pain Conditions A–Z and Treatment Options",
    description:
      "Find your condition by name and learn about possible causes, treatment options and when to ask for specialist care.",
    status: "sourced",
    lastUpdated: "2026-12-16",
    heading: "Pain Atlas",
    intro: [
      "Every pain condition has its own mechanism, its own treatment ladder, and its own research pipeline. These guides connect all three – what it is, what helps today, and what science is working on next.",
      "Guides are written from cited primary sources (WHO, NIH, guideline bodies, peer-reviewed literature) and publish with a byline while independent physician review is arranged.",
    ],
    planned: [
      {
        title: "Low back pain",
        blurb:
          "The world's leading cause of disability: what can hurt, why most cases are “non-specific,” what an MRI really shows, the red flags, and today's treatment playbook.",
        href: "/conditions/low-back-pain",
      },
      {
        title: "Neuropathic pain",
        blurb:
          "When the wiring becomes the alarm: burning feet, the numb-yet-painful paradox, and the map of nerve-pain treatment from first-line drugs to stimulators.",
        href: "/conditions/neuropathic-pain",
      },
      {
        title: "Migraine",
        blurb:
          "An inherited neurological disease, not a bad headache: the four-phase attack, the trigeminal-CGRP engine, the medication-overuse trap, and the designed drugs that changed everything.",
        href: "/conditions/migraine",
      },
      {
        title: "Arthritis pain",
        blurb:
          "One word, two diseases: osteoarthritis (not “wear and tear”) vs. the immune-driven arthritides – the day-pattern that tells them apart, and why one of them is a race.",
        href: "/conditions/arthritis-pain",
      },
      {
        title: "Fibromyalgia",
        blurb:
          "The signature disease of a sensitized pain system: the measurable evidence it's real, and why gentleness, tai chi included, beats most pills.",
        href: "/conditions/fibromyalgia",
      },
      {
        title: "Sciatica",
        blurb:
          "The pinched nerve root behind nine cases in ten, the disappearing-disc science, and what surgery does and doesn't change.",
        href: "/conditions/sciatica",
      },
      {
        title: "Cancer pain",
        blurb:
          "One of the most treatable parts of cancer: the three sources, why opioids are a different conversation here, and the trial that proved palliative care is not giving up.",
        href: "/conditions/cancer-pain",
      },
      {
        title: "Complex regional pain syndrome (CRPS)",
        blurb:
          "Rare, severe, and time-sensitive: pain out of proportion in a limb that visibly changes – the Budapest signs, the mirror-therapy science, and why the first months decide so much.",
        href: "/conditions/crps",
      },
      {
        title: "Neck pain",
        blurb:
          "Mostly mechanical, rarely dangerous: what arm symptoms reveal about a nerve or the spinal cord, when imaging helps, and the guideline-backed options.",
        href: "/conditions/neck-pain",
      },
      {
        title: "Lumbar spinal stenosis",
        blurb:
          "The shopping-cart sign: why standing and walking hurt and sitting helps, why a narrow MRI is not a diagnosis by itself, and when decompression enters the conversation.",
        href: "/conditions/spinal-stenosis",
      },
      {
        title: "Diabetic neuropathy",
        blurb:
          "Toes first, stocking pattern: how diabetes damages nerves, how feet can be numb and painful at once, and why daily foot checks are treatment, not housekeeping.",
        href: "/conditions/diabetic-neuropathy",
      },
      {
        title: "Endometriosis",
        blurb:
          "Why pain spreads beyond the visible lesions, how diagnosis moved past mandatory surgery, and how hormones, surgery, pelvic-floor care, and fertility goals shape a plan.",
        href: "/conditions/endometriosis",
      },
      {
        title: "Persistent postsurgical pain",
        blurb:
          "When pain outlasts the healing: the three-month definition, nerve injury and sensitization, who is at higher risk, and how transitional pain care prevents a hard recovery from becoming a chronic one.",
        href: "/conditions/persistent-postsurgical-pain",
      },
      {
        title: "TMJ pain and jaw disorders (TMD)",
        blurb:
          "Three places jaw pain lives, why a clicking jaw is usually harmless, what the OPPERA studies found predicts TMD, and why reversible care comes first.",
        href: "/conditions/tmj-disorders",
      },
      {
        title: "Chronic pelvic pain",
        blurb:
          "One neighborhood, many tenants: the shared nerve supply, the pelvic floor muscles found in most cases, the six-domain approach for men and women, and why a normal scan is not the end of the story.",
        href: "/conditions/chronic-pelvic-pain",
      },
      {
        title: "Central post-stroke pain",
        blurb:
          "Pain from inside the pathway: the thalamic lesion science, why it starts months after the stroke and gets missed, and the state of treatment.",
        href: "/conditions/central-post-stroke-pain",
      },
      {
        title: "Shoulder pain",
        blurb:
          "Rotator cuff, bursa, frozen shoulder, or the neck in disguise: why a cortisone shot works faster but exercise tends to hold, what a scan can mislead about, and the signs that need urgent care.",
        href: "/conditions/shoulder-pain",
      },
      {
        title: "Shingles pain and postherpetic neuralgia",
        blurb:
          "One nerve, one side: the 72-hour treatment window, the nerve pain that can outlast the rash, and a vaccine that prevents about nine cases in ten.",
        href: "/conditions/shingles-pain",
      },
      {
        title: "Trigeminal neuralgia",
        blurb:
          "Electric-shock facial pain set off by a touch: the blood vessel behind most cases, why ordinary painkillers fail, and what surgery offers.",
        href: "/conditions/trigeminal-neuralgia",
      },
      {
        title: "Tension-type and cluster headache",
        blurb:
          "The world's most common headache and one of its most severe: how to tell them apart, the medication-overuse trap, and why oxygen treats a cluster attack.",
        href: "/conditions/tension-and-cluster-headache",
      },
      {
        title: "Knee and hip osteoarthritis",
        blurb:
          "The treatment ladder: why exercise is the base, how long a steroid injection lasts, which injections guidelines recommend against, and how long a new knee lasts.",
        href: "/conditions/knee-and-hip-osteoarthritis",
      },
    ],
  },
  {
    slug: "future-of-pain-medicine",
    title: "Future of Pain Medicine: New and Emerging Treatments",
    seoTitle: "New Pain Treatments and Clinical Trials",
    description:
      "See which new pain treatments are available, which are still in trials, and what to ask about study evidence, coverage, and access.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    heading: "The future of pain medicine",
    intro: [
      "Explore how pain treatment is changing, from new non-opioid medicines and advances in nerve stimulation to research on how to match treatments to individual patients.",
    ],
    planned: [
      {
        title: "The pain treatment pipeline",
        blurb:
          "Which new pain treatments are approved, in trials, or no longer in development? The tracker follows selected drugs and devices.",
        href: "/future-of-pain-medicine/pipeline",
      },
      {
        title: "VX-993 and diabetic nerve pain",
        href: "/future-of-pain-medicine/vx-993",
        blurb: "What two different trials can tell us about a nerve signal blocker.",
      },
      {
        title: "Cebranopadol for acute pain",
        href: "/future-of-pain-medicine/cebranopadol",
        blurb: "Check the US application status and evidence from surgery trials.",
      },
      {
        title: "Regenerative medicine for pain",
        href: "/future-of-pain-medicine/regenerative-medicine",
        blurb: "Compare PRP, stem cells, exosomes and prolotherapy. See how teams around the world measured relief and quality of life.",
      },
      {
        title: "Psychedelics for chronic pain",
        href: "/future-of-pain-medicine/psychedelics",
        blurb: "Compare psilocybin and LSD research with ketamine trials. See what changed for pain, sleep and everyday life.",
      },
      {
        title: "Longevity medicine and chronic pain",
        href: "/future-of-pain-medicine/longevity",
        blurb: "Compare changes in pain, movement and quality of life with changes in markers of aging.",
      },
      {
        title: "GLP-1 medications and chronic pain",
        href: "/future-of-pain-medicine/glp-1",
        blurb: "Compare semaglutide and placebo for knee pain. See what tirzepatide studies tell us about joint symptoms.",
      },
      {
        title: "The gut microbiome and chronic pain",
        href: "/future-of-pain-medicine/microbiome",
        blurb: "Compare probiotic and diet studies in migraine and fibromyalgia. Learn what a home gut test can tell you.",
      },
      {
        title: "Neuroinflammation and chronic pain",
        href: "/future-of-pain-medicine/neuroinflammation",
        blurb: "Explore the role of microglia and what human trials found for back pain, migraine and fibromyalgia.",
      },
      {
        title: "Mitochondrial dysfunction and chronic pain",
        href: "/future-of-pain-medicine/mitochondria",
        blurb: "Compare CoQ10 trials for migraine, fibromyalgia fatigue and diabetic nerve pain.",
      },
      {
        title: "Epigenetics and chronic pain",
        href: "/future-of-pain-medicine/epigenetics",
        blurb: "Can DNA marks predict pain after surgery or explain relief from yoga? See what human studies found.",
      },
      {
        title: "Can BPC-157 or TB-500 relieve pain?",
        href: "/future-of-pain-medicine/peptides",
        blurb: "Look behind the knee pain numbers and see what peptide studies measured in people.",
      },
      {
        title: "Can human growth hormone relieve pain?",
        href: "/future-of-pain-medicine/growth-hormone",
        blurb: "Compare fibromyalgia pain scores and see what trials in arthritis and surgery measured.",
      },
      {
        title: "How to read a pain clinical trial",
        href: "/future-of-pain-medicine/reading-clinical-trials",
        blurb: "Try a fictional trial and see how a placebo group changes what a headline means.",
      },
      {
        title: "Neuromodulation for pain",
        blurb:
          "Compare implanted and noninvasive devices by diagnosis, pain relief, daily function and risks.",
        href: "/future-of-pain-medicine/neuromodulation",
      },
      {
        title: "Biologics & gene-targeted therapy",
        blurb:
          "How do antibody treatments for migraine work, and what are researchers studying in gene therapy for pain?",
        href: "/future-of-pain-medicine/biologics-and-gene-therapy",
      },
      {
        title: "Precision medicine and chronic pain",
        blurb:
          "See when genetic tests can flag drug risks and whether personalized care improved pain and function.",
        href: "/future-of-pain-medicine/precision-pain-medicine",
      },
      {
        title: "Mind, brain, and new frontiers",
        blurb:
          "What does the research say about pain reprocessing therapy and virtual reality for pain?",
        href: "/future-of-pain-medicine/mind-and-brain",
      },
    ],
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find((h) => h.slug === slug);
}
