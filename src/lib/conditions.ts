import { papers } from "./figureSources";
import { migraineStudies, migraineReferences } from "./migraineStudies";
import type { Article } from "./understanding";

/**
 * "Pain Conditions" spoke pages under the /conditions hub.
 *
 * Same model as the understanding/treatments modules: EDUCATIONAL pages
 * built from cited primary sources (WHO, NIH, IASP, guideline bodies,
 * peer-reviewed literature). A condition page explains what the condition
 * is, why it hurts, and how it is treated today – described, never
 * prescribed. No dosing, no individualized recommendation; every treatment
 * mention routes decisions to the reader's own clinician. Ship as
 * `status: "sourced"` with the honest byline per CONTENT-TEMPLATE.md.
 */

const HUB = "conditions" as const;

export const CONDITION_ARTICLES: Article[] = [
  {
    hub: HUB,
    slug: "low-back-pain",
    title: "Low back pain",
    seoTitle: "Low Back Pain Causes, Sciatica and When to Get Help",
    description:
      "Learn when lower back pain needs emergency care, how sciatica and spinal stenosis can affect the legs and when an MRI may help.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Most low back pain improves over days to weeks, often without a clear cause. Pain that travels down a leg can involve a nerve. Seek emergency care for new groin numbness, trouble passing urine, loss of bladder or bowel control, or worsening leg weakness.",
    faqs: [
      {
        question: "What causes pain in the lower back?",
        answer:
          "Many parts of the lower back can hurt: muscles, ligaments, discs, the small joints of the spine and the nerve roots. In about 90% of cases, no single part can be blamed. Clinicians call this non-specific low back pain. About 5 to 10% of cases come from an irritated nerve root, as in sciatica. About 1% have a serious cause, such as a fracture, infection, inflammatory disease or cancer.",
      },
      {
        question: "How do I know if my back pain is serious?",
        answer:
          "Seek emergency care for new numbness in the groin or inner thighs, difficulty passing urine, loss of bladder or bowel control or worsening leg weakness. Any one of these can signal cauda equina syndrome. Back pain with fever or after significant trauma also needs immediate assessment. A history of cancer, osteoporosis or unexplained weight loss warrants prompt medical advice.",
      },
      {
        question: "Should I get an MRI for low back pain?",
        answer:
          "Usually not right away. Major guidelines advise against an early scan unless you have red flags or significant nerve symptoms. Early scans rarely change treatment, and they often show changes that sound alarming but are common at your age. Among adults with no back pain, worn discs show up in about 37% of 20-year-olds and 96% of 80-year-olds. Ask your clinician whether a scan would change your plan.",
      },
      {
        question: "Why does my back still hurt if my scan looks normal?",
        answer:
          "A scan shows structure, not pain, and the two often do not match. Some people have worn discs and feel fine. Others hurt badly and have a normal scan. When pain lasts, the nervous system can become more sensitive and keep it going. Your pain is real even when a scan cannot show it.",
      },
      {
        question: "Is bed rest good for a bad back?",
        answer:
          "Usually no. Staying gently active helps most people recover faster than bed rest. Keep up your normal movement as much as the pain allows. If pain stops you from moving at all, contact your clinician rather than waiting it out in bed.",
      },
    ],
    references: [
      {
        source: "WHO",
        title: "Low back pain – fact sheet",
        url: "https://www.who.int/news-room/fact-sheets/detail/low-back-pain",
      },
      {
        source: "The Lancet / PubMed",
        title:
          "Hartvigsen et al. – What low back pain is and why we need to pay attention (Lancet Low Back Pain Series)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29573870/",
      },
      {
        source: "AJNR / PMC",
        title:
          "Brinjikji et al. – Systematic literature review of imaging features of spinal degeneration in asymptomatic populations",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/",
      },
      {
        source: "Annals of Internal Medicine",
        title:
          "Qaseem et al. – Noninvasive treatments for acute, subacute, and chronic low back pain: ACP clinical practice guideline",
        url: "https://www.acpjournals.org/doi/10.7326/M16-2367",
      },
      {
        source: "NIH / NINDS",
        title: "Back pain – patient information",
        url: "https://www.ninds.nih.gov/health-information/disorders/back-pain",
      },
      {
        source: "NCBI StatPearls",
        title: "Cauda Equina and Conus Medullaris Syndromes",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK537200/",
      },
    ],
    related: [
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb: "How to recognize pain that travels from the lower back down a leg.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Chronic low back pain is the classic mixed-mechanism pain, often all three types at once.",
      },
      {
        title: "Acute vs. chronic pain",
        href: "/understanding-pain/acute-vs-chronic-pain",
        blurb: "Why the three-month line matters for a back that keeps hurting.",
      },
      {
        title: "Your first visit to a pain physician",
        href: "/what-is-pain-medicine/your-first-visit",
        blurb: "What happens when back pain reaches a specialist.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb:
          "Movement, pacing, and cognitive behavioral approaches – the active care that retrains pain rather than masking it.",
      },
      {
        title: "Mind, brain, and new frontiers",
        href: "/future-of-pain-medicine/mind-and-brain",
        blurb:
          "Pain reprocessing therapy and an FDA-authorized virtual-reality program, both tested in chronic back pain.",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        href: "/treatments/nerve-blocks-and-rfa",
        blurb: "Diagnostic medial branch blocks, facet RFA, and what the MINT trials found.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "A short-term bridge for radiating leg pain, not a shot for ordinary backache.",
      },
      {
        title: "Muscle relaxants for pain",
        href: "/treatments/muscle-relaxants-for-pain",
        blurb: "A short course for spasm, not a stronger painkiller, and not a maintenance plan.",
      },
      {
        title: "Piriformis syndrome",
        href: "/treatments/piriformis-syndrome",
        blurb: "How clinicians investigate buttock pain that travels down the leg.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "sciatica",
    title: "Sciatica",
    seoTitle: "Sciatica Symptoms, Emergency Signs and Treatment Options",
    description:
      "Find out why pain can travel down the leg, how a herniated disc affects nerve roots and when surgery may help.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Sciatica often feels like sharp or burning pain traveling from the lower back or buttock down the leg, usually on one side. A herniated disc can irritate a nerve root in the lower back. Many people improve over weeks to months. Sciatica on both sides, new groin numbness, bladder or bowel changes or worsening leg weakness need emergency assessment.",
    faqs: [
      {
        question: "What causes sciatica?",
        answer:
          "The most common cause is a herniated disc that presses on a nerve root in the lower back and can inflame it. Other causes are spinal stenosis, which narrows the space around the nerves, and a bone in the spine that has slipped forward. Less often, the nerve is irritated outside the spine. You feel the pain in your leg, but the problem is usually in your back.",
      },
      {
        question: "How long does sciatica take to go away?",
        answer:
          "Most people improve within a few weeks to a few months without surgery. For some it lasts longer, and it can come back. See a clinician if it is not improving after a few weeks, is getting worse or stops you doing normal activities. Some signs need emergency care: worsening leg weakness, pain down both legs, groin numbness, or new bladder or bowel trouble.",
      },
      {
        question: "Can a herniated disc heal on its own?",
        answer:
          "Yes. In a systematic review of people treated without surgery, follow-up scans showed some shrinkage in 96% of free fragments and 70% of extrusions. Complete disappearance was less common, at 43% and 15% respectively. These figures describe changes on scans. They do not predict when your pain will improve.",
      },
      {
        question: "Do I need surgery for sciatica?",
        answer:
          "Most people do not. In one trial of people with severe sciatica, early surgery eased leg pain faster, but after a year 95% of both groups said they had recovered. Of those who waited, 39% had surgery in the end. Surgery may be an option if severe pain does not improve with other care. Worsening leg weakness, groin numbness, or bladder or bowel trouble needs emergency assessment.",
      },
      {
        question: "How can I tell sciatica from ordinary back pain?",
        answer:
          "With sciatica, the leg often hurts more than the back. The pain may run below the knee and feel electric, burning or shooting. You may also have numbness or tingling, and coughing or sneezing can make it worse. Ordinary back pain mostly stays in the back. A clinician can usually tell by asking about your symptoms and examining you. Most people do not need a scan right away.",
      },
    ],
    references: [
      {
        source: "NHS",
        title: "Sciatica – symptoms and when to get emergency help",
        url: "https://www.nhs.uk/conditions/sciatica/",
      },
      {
        source: "NCBI StatPearls",
        title: "Sciatica",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK507908/",
      },
      {
        source: "NEJM / PubMed",
        title: "Ropper & Zafonte – Sciatica (review)",
        url: "https://pubmed.ncbi.nlm.nih.gov/25806916/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Peul et al. – Surgery versus prolonged conservative treatment for sciatica",
        url: "https://pubmed.ncbi.nlm.nih.gov/17538084/",
      },
      {
        source: "Clinical Rehabilitation / PubMed",
        title:
          "Chiu et al. – The probability of spontaneous regression of lumbar herniated disc: a systematic review",
        url: "https://pubmed.ncbi.nlm.nih.gov/25009200/",
      },
      {
        source: "NEJM / PubMed",
        title: "Mathieson et al. – Trial of Pregabalin for Acute and Chronic Sciatica",
        url: "https://pubmed.ncbi.nlm.nih.gov/28328324/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Sciatica – patient information",
        url: "https://medlineplus.gov/sciatica.html",
      },
      {
        source: "Cochrane / PubMed",
        title: "Oliveira et al. – Epidural corticosteroid injections for lumbosacral radicular pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/32271952/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Rasmussen-Barr et al. – Non-steroidal anti-inflammatory drugs for sciatica",
        url: "https://pubmed.ncbi.nlm.nih.gov/27743405/",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb:
          "The parent territory, and where sciatica fits among the causes of a hurting back.",
      },
      {
        title: "Piriformis syndrome",
        href: "/treatments/piriformis-syndrome",
        blurb:
          "The one-in-ten that does not start at the spine, and the deep-hip rehab built for it.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Sciatica is the everyday face of neuropathic pain.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "Why nerve pain gets different drugs, and what the sciatica trials showed.",
      },
      {
        title: "Antidepressants and anticonvulsants for pain",
        href: "/treatments/antidepressants-and-anticonvulsants",
        blurb: "The PRECISE trial in context: pregabalin did not beat placebo for sciatica.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "A short-term bridge for radiating nerve-root pain, not a disc repair.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb:
          "The new drugs and devices moving through trials, each with its real status.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "neuropathic-pain",
    title: "Neuropathic pain",
    seoTitle: "Neuropathic Pain Symptoms, Causes and Treatment Options",
    description:
      "Learn how neuropathic pain can cause burning in numb areas, why symptoms often start in the feet and what treatment options exist.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Nerve pain, also called neuropathic pain, can feel like burning, tingling or sudden electric shocks. It happens when disease or damage affects the parts of the nervous system that carry or process sensations. An area can feel numb and still hurt when clothing brushes against it.",
    answerFirst: [{
      id: "treatment",
      question: "How is neuropathic pain treated?",
      answer: "A clinician can look for causes that can be treated, such as a vitamin deficiency or a trapped nerve. For pain relief, options include gabapentin, pregabalin and certain antidepressants. Relief varies from person to person. A study average cannot predict how much relief you will feel.",
      requiredQualifiers: ["varies", "cannot predict"],
    }],
    studyTable: {
      kind: "studies",
      id: "nerve-pain-studies",
      caption: "How the evidence for nerve pain differs",
      rows: [
        { topic: "Medicines and non-invasive stimulation", measure: "A systematic review compared pain relief across studies.", limit: "A pooled result cannot predict an individual response.", source: "https://pubmed.ncbi.nlm.nih.gov/40252663/" },
        { topic: "Spinal cord stimulation", measure: "A randomized trial studied painful diabetic neuropathy.", limit: "The findings concern a specific cause of nerve pain.", source: "https://pubmed.ncbi.nlm.nih.gov/33818600/" },
      ],
    },
    faqs: [
      {
        question: "What does neuropathic pain feel like?",
        answer:
          "Some people describe burning, shooting pain or pins and needles. Others notice that a light touch hurts, even where their skin feels numb. Tell your clinician where the sensation starts and whether it spreads.",
      },
      {
        question: "What causes neuropathic pain?",
        answer:
          "Damage or disease that affects the nerves, spinal cord or brain. Diabetes is the most common cause of nerve damage in the feet and hands. Other causes include shingles, some chemotherapy medicines, a pressed nerve (as in sciatica), heavy alcohol use, low vitamin B12 and inherited conditions. A stroke, multiple sclerosis or a spinal cord injury can also cause it. Sometimes no cause is found. That does not make the pain less real.",
      },
      {
        question: "Why do my feet burn at night?",
        answer:
          "Burning feet may be more noticeable in bed. One possible cause is peripheral neuropathy. The longest nerves can be affected first, so symptoms may begin in the toes and spread up the legs, with hands joining later. Ask a clinician about new or worsening symptoms and whether to check for diabetes.",
      },
      {
        question: "Why might ibuprofen do little for nerve pain?",
        answer:
          "Pain from an injured nerve can feel different from pain caused by inflammation. An anti-inflammatory such as ibuprofen may help an inflamed joint yet do little for nerve pain. A clinician may consider medicines that change how nerves send signals, such as gabapentin or duloxetine.",
      },
      {
        question: "Can neuropathic pain be treated?",
        answer:
          "Yes. A clinician can look for a treatable cause, such as nerve compression, and discuss options for pain relief. Medicines help some people more than others. Agree on a goal, such as sleeping through the night, and a time to review benefits and side effects.",
      },
    ],
    references: [
      {
        source: "Lancet Neurology / PubMed",
        title: "Soliman et al. – Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis (NeuPSIG, 2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40252663/",
      },
      {
        source: "NIH / NINDS",
        title: "Peripheral Neuropathy – patient information",
        url: "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy",
      },
      {
        source: "Nat Rev Dis Primers / PMC",
        title: "Colloca et al. – Neuropathic pain (primer)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "van Hecke et al. – Neuropathic pain in the general population: a systematic review of epidemiological studies",
        url: "https://pubmed.ncbi.nlm.nih.gov/24291734/",
      },
      {
        source: "Lancet Neurology / PMC",
        title:
          "Finnerup et al. – Pharmacotherapy for neuropathic pain in adults: systematic review, meta-analysis and updated NeuPSIG recommendations",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493167/",
      },
      {
        source: "JAMA Neurology / PubMed",
        title:
          "Petersen et al. – Effect of high-frequency (10-kHz) spinal cord stimulation in patients with painful diabetic neuropathy: a randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/33818600/",
      },
      {
        source: "NCBI StatPearls",
        title: "Postherpetic Neuralgia",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK493198/",
      },
      {
        source: "IASP",
        title: "IASP Terminology – neuropathic pain definition",
        url: "https://www.iasp-pain.org/resources/terminology/",
      },
      {
        source: "NHS",
        title: "Peripheral neuropathy",
        url: "https://www.nhs.uk/conditions/peripheral-neuropathy/",
      },
    ],
    related: [
      {
        title: "Antidepressants and anticonvulsants for pain",
        href: "/treatments/antidepressants-and-anticonvulsants",
        blurb:
          "Gabapentin, pregabalin, duloxetine, and the tricyclics: first-line for nerve pain, not a general pill.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The nerve-pain medications explained, and why their names confuse everyone.",
      },
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb: "The most common face of nerve-root neuropathic pain.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "Where spinal cord stimulation is headed for pain that medications miss.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Where neuropathic pain sits beside nociceptive and nociplastic pain, and why the type shapes treatment.",
      },
      {
        title: "Shingles pain and postherpetic neuralgia",
        href: "/conditions/shingles-pain",
        blurb: "The nerve pain that can follow shingles, and how well the vaccine prevents it.",
      },
      {
        title: "Central post-stroke pain",
        href: "/conditions/central-post-stroke-pain",
        blurb: "How the guide describes nerve pain after a stroke.",
      },
      {
        title: "Nerve pain research",
        href: "/research-observatory/nerve-pain",
        blurb: "Compare four studies by cause, trial phase and outcome.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "migraine",
    title: "Migraine",
    seoTitle: "Migraine Symptoms, Aura, Warning Signs and Treatment",
    description:
      "Learn how a migraine attack can unfold, when headache or aura needs emergency care and how treating an attack differs from preventing one.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Migraine is a neurological condition with recurring attacks. Headache is one phase of an attack. Nausea and sensitivity to light or sound are also common. Some people experience aura, such as spreading zigzag lines in their vision. Treatment can help relieve an attack or reduce how often attacks happen.",
    answerFirst: [{
      id: "treatment",
      question: "How do migraine attack treatment and prevention differ?",
      answer: "Acute treatment aims to relieve an attack already underway. Prevention aims to reduce how often migraine interferes with daily life. A medicine that helps during an attack may not prevent future attacks. Researchers measure these goals separately, even when they study the same medicine.",
      requiredQualifiers: ["may not prevent", "separately"],
    }],
    studyTable: migraineStudies,
    faqs: [
      {
        question: "Is migraine just a bad headache?",
        answer:
          "No. Migraine is a condition of the brain and nerves, and the headache is only one part of an attack. You may also have nausea, trouble thinking, and pain or discomfort from light, sound or smells. Many people feel drained the next day. In a 2019 worldwide study, migraine was the second leading cause of disability, and the first among young women.",
      },
      {
        question: "What causes migraine?",
        answer:
          "The exact cause is not fully known, but migraine often runs in families. During an attack, a nerve that carries feeling from the head and face becomes active and releases a chemical messenger called CGRP, which helps drive the pain. Stress, poor sleep, skipped meals or hormone changes can set off an attack in some people. Early signs such as yawning or cravings can start hours before the pain.",
      },
      {
        question: "What is a migraine aura, and how do I know it isn't a stroke?",
        answer:
          "Aura is a set of short-lived symptoms that about one in three people with migraine get. Many see zigzag lines or a blind spot that slowly spreads and fades. Each symptom usually lasts 5 to 60 minutes, though some last longer. You cannot reliably tell aura from a stroke by timing alone. Get emergency care for a first aura, for weakness or trouble speaking, or for a sudden, severe headache.",
      },
      {
        question: "Can taking painkillers make migraine worse?",
        answer:
          "Yes. Taking headache medicine on too many days can lead to more headaches. This is called medication-overuse headache. The usual mark is 10 or more days a month for triptans, opioids or combination painkillers, or 15 or more for acetaminophen or anti-inflammatory medicines, for over three months. It is not your fault, and it can be treated. Talk to your clinician before you stop a medicine you take often.",
      },
      {
        question: "What are the new migraine treatments?",
        answer:
          "Since 2018, several medicines that block CGRP, a messenger involved in migraine pain, have been approved. Antibodies are given by injection or infusion to prevent attacks. Gepants are used to treat an attack, and some can also prevent them. Another newer medicine, lasmiditan, treats attacks without narrowing blood vessels the way triptans can. They do not work for everyone. Your clinician can help you compare benefits and risks.",
      },
    ],
    references: [
      ...migraineReferences,
      {
        source: "ICHD-3 (IHS)",
        title: "The International Classification of Headache Disorders, 3rd edition – migraine criteria",
        url: "https://ichd-3.org/",
      },
      {
        source: "Front Hum Neurosci / PubMed",
        title: "Symptoms and patterns of symptom propagation in incipient ischemic stroke and migraine aura",
        url: "https://pubmed.ncbi.nlm.nih.gov/36741781/",
      },
      {
        source: "J Headache Pain / PubMed",
        title:
          "Steiner et al. – Migraine remains second among the world's causes of disability, and first among young women: findings from GBD2019",
        url: "https://pubmed.ncbi.nlm.nih.gov/33267788/",
      },
      {
        source: "NEJM / PubMed",
        title: "Ashina – Migraine (review)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33211930/",
      },
      {
        source: "Lancet Neurology / PubMed",
        title:
          "Charles – The pathophysiology of migraine: implications for clinical management",
        url: "https://pubmed.ncbi.nlm.nih.gov/29229375/",
      },
      {
        source: "NCBI StatPearls",
        title: "Medication-Overuse Headache",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK538150/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Migraine – patient information",
        url: "https://medlineplus.gov/migraine.html",
      },
      {
        source: "Nat Rev Neurol / PubMed",
        title: "Global epidemiology of migraine and its implications for public health and health policy",
        url: "https://pubmed.ncbi.nlm.nih.gov/36693999/",
      },
      {
        source: "Nat Rev Neurol / PMC",
        title: "Diagnosis and management of migraine in ten steps",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8321897/",
      },
      {
        source: "NEJM / PubMed",
        title: "Ashina et al. – A Monoclonal Antibody to PACAP for Migraine Prevention",
        url: "https://pubmed.ncbi.nlm.nih.gov/39231342/",
      },
    ],
    related: [
      {
        title: "CGRP therapies and headache medications",
        href: "/treatments/cgrp-and-headache-treatments",
        blurb:
          "The antibodies, gepants, triptans, and Botox: what the trials show, and what they do not.",
      },
      {
        title: "Biologics & gene-targeted therapy",
        href: "/future-of-pain-medicine/biologics-and-gene-therapy",
        blurb:
          "The CGRP antibody story in full – migraine as proof that designed pain drugs work.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "What's in trials next, PACAP antibodies included.",
      },
      {
        title: "Pain and sleep",
        href: "/understanding-pain/pain-and-sleep",
        blurb:
          "Why sleep regularity is a migraine treatment, not a platitude.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb:
          "What the everyday painkillers ask of the liver, kidneys, heart, and stomach when they are used often.",
      },
      {
        title: "Tension-type and cluster headache",
        href: "/conditions/tension-and-cluster-headache",
        blurb: "The other two primary headaches, and how to tell them from migraine.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "arthritis-pain",
    title: "Arthritis pain",
    seoTitle: "Arthritis Pain and How the Types Differ",
    description:
      "Compare osteoarthritis, rheumatoid arthritis and gout. Learn why X-rays may tell only part of the story and how treatments differ.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Arthritis can cause aching, stiffness and swelling in one or more joints. The cause matters because treatments differ. Seek urgent care for a painful joint that feels hot and swollen, or for joint pain with fever, chills or a feeling of being generally unwell.",
    faqs: [
      {
        question: "What is the difference between osteoarthritis and rheumatoid arthritis?",
        answer:
          "Osteoarthritis often affects the knees, hips, hands, and spine. Pain can increase with use. In rheumatoid arthritis, the immune system attacks the joint lining. The small joints of both hands may feel swollen and stiff in the morning. A clinician can help identify the cause.",
      },
      {
        question: "Is osteoarthritis just wear and tear?",
        answer:
          "No. Osteoarthritis affects the entire joint. Even when cartilage changes, strengthening the muscles around a joint can improve how it feels and moves.",
      },
      {
        question: "Why doesn't my X-ray match how much I hurt?",
        answer:
          "An X-ray shows changes in bone and joint space. It cannot measure how much you hurt. Tell your clinician how pain affects your sleep, walking and daily activities, even if the changes on your X-ray look small.",
      },
      {
        question: "Does exercise make arthritis worse?",
        answer:
          "Exercise can reduce pain and improve movement in osteoarthritis. A physical therapist can help you start gradually and adjust activities if they make your symptoms worse.",
      },
      {
        question: "When should I see a rheumatologist quickly?",
        answer:
          "Ask for prompt assessment if swelling persists or morning stiffness makes everyday tasks difficult, especially in both hands or feet. Early treatment can limit joint damage in rheumatoid arthritis. A hot, swollen, painful joint needs urgent assessment even if you have had arthritis for years.",
      },
    ],
    references: [
      {
        source: "Arthritis Care Res / PubMed",
        title:
          "Kolasinski et al. – 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee",
        url: "https://pubmed.ncbi.nlm.nih.gov/31908163/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Smolen et al. – Rheumatoid arthritis (seminar)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27156434/",
      },
      {
        source: "BMC Musculoskelet Disord / PubMed",
        title:
          "Bedson & Croft – The discordance between clinical and radiographic knee osteoarthritis: a systematic search and summary of the literature",
        url: "https://pubmed.ncbi.nlm.nih.gov/18764949/",
      },
      {
        source: "NIH / NIAMS",
        title: "Osteoarthritis – patient information",
        url: "https://www.niams.nih.gov/health-topics/osteoarthritis",
      },
      {
        source: "NCBI StatPearls",
        title: "Gout",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK546606/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Arthritis – patient information",
        url: "https://medlineplus.gov/arthritis.html",
      },
      {
        source: "NHS",
        title: "Joint pain – when to get urgent help",
        url: "https://www.nhs.uk/symptoms/joint-pain/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Lawford et al. – Exercise for osteoarthritis of the knee",
        url: "https://pubmed.ncbi.nlm.nih.gov/39625083/",
      },
      {
        source: "NEJM / PubMed",
        title: "Skou et al. – A Randomized, Controlled Trial of Total Knee Replacement",
        url: "https://pubmed.ncbi.nlm.nih.gov/26488691/",
      },
      {
        source: "NHS",
        title: "Rheumatoid arthritis – treatment",
        url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb:
          "The same imaging honesty applies to the spine's facet-joint arthritis.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "Where NSAIDs and topicals genuinely earn their keep – inflamed, tissue-driven pain.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Diclofenac gel for a reachable joint, and why a hip is not a knee.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb:
          "The hunt for osteoarthritis drugs that modify the disease, not just the pain.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Nociceptive, neuropathic, nociplastic, where joint pain sits on the mechanism map.",
      },
      {
        title: "Knee and hip osteoarthritis",
        href: "/conditions/knee-and-hip-osteoarthritis",
        blurb: "The treatment ladder for the two joints that limit daily life most.",
      },
      {
        title: "Shoulder pain",
        href: "/conditions/shoulder-pain",
        blurb: "A closer look at shoulder symptoms and evaluation.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "fibromyalgia",
    title: "Fibromyalgia",
    seoTitle: "Fibromyalgia Symptoms, Diagnosis and Care",
    description:
      "Learn how the nervous system processes widespread pain, how clinicians diagnose fibromyalgia and where sleep, exercise and medicines fit.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Fibromyalgia causes chronic widespread pain, often with fatigue, poor sleep and trouble thinking clearly. Estimates range from 2% to 8% of people. Research points to a nervous system that has become more sensitive to pain. Exercise that builds up slowly is a core treatment. Sleep care, therapy and medicines can also help.",
    faqs: [
      {
        question: "Is fibromyalgia a real disease or is it in my head?",
        answer:
          "Fibromyalgia is real. Studies have found differences in how groups with and without fibromyalgia respond to pressure and regulate pain. These findings help explain symptoms, but a brain scan or spinal fluid measurement cannot establish the diagnosis in one person.",
      },
      {
        question: "What causes fibromyalgia?",
        answer:
          "No one knows the exact cause. It can run in families, so genes may play a part. For some people it starts after an illness, an injury or a long spell of stress. The nervous system seems to become more sensitive, so things that would not usually hurt can cause pain. Poor sleep is a symptom, and it may also make pain worse.",
      },
      {
        question: "How is fibromyalgia diagnosed?",
        answer:
          "A clinician asks how widespread your pain is and how badly fatigue, sleep and thinking problems affect you. Symptoms need to have lasted at least three months. No blood test can confirm it, but you may have tests to look for other causes, such as thyroid disease or inflammatory arthritis. Counting tender points is no longer required. You can have fibromyalgia and another condition at the same time.",
      },
      {
        question: "What is fibro fog?",
        answer:
          "Fibro fog is a name for trouble with thinking, memory and focus. You may lose your train of thought or struggle to find a word. Poor sleep and constant pain can make it worse. Sleep care, pacing and gentle exercise may help. Tell your clinician if your thinking or memory gets worse or changes suddenly, because something else could be the cause.",
      },
      {
        question: "What helps fibromyalgia?",
        answer:
          "Exercise is a core treatment. Start with a small amount and build up slowly. In one trial, tai chi worked as well as or better than aerobic exercise. Good sleep habits, pacing and cognitive behavioral therapy can also help. Four medicines are approved for fibromyalgia in the United States: duloxetine, milnacipran, pregabalin and Tonmya, a form of cyclobenzaprine taken at bedtime. Each helps some people, usually by a modest amount. Opioids are usually a poor choice.",
      },
    ],
    references: [
      papers.substanceP.reference,
      papers.modulation.reference,
      {
        source: "JAMA / PubMed",
        title: "Clauw – Fibromyalgia: a clinical review",
        url: "https://pubmed.ncbi.nlm.nih.gov/24737367/",
      },
      {
        source: "Semin Arthritis Rheum / PubMed",
        title:
          "Wolfe et al. – 2016 revisions to the 2010/2011 fibromyalgia diagnostic criteria",
        url: "https://pubmed.ncbi.nlm.nih.gov/27916278/",
      },
      {
        source: "Arthritis Rheum / PubMed",
        title:
          "Gracely et al. – Functional magnetic resonance imaging evidence of augmented pain processing in fibromyalgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/12115241/",
      },
      {
        source: "BMJ / PubMed",
        title:
          "Wang et al. – Effect of tai chi versus aerobic exercise for fibromyalgia: comparative effectiveness randomized controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/29563100/",
      },
      {
        source: "NIH / NIAMS",
        title: "Fibromyalgia – patient information",
        url: "https://www.niams.nih.gov/health-topics/fibromyalgia",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Fibromyalgia – patient information",
        url: "https://medlineplus.gov/fibromyalgia.html",
      },
      {
        source: "Cochrane / PubMed",
        title: "Bidonde et al. – Aerobic exercise training for adults with fibromyalgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/28636204/",
      },
      {
        source: "Pain Medicine / PubMed",
        title: "Pain relief by targeting nonrestorative sleep in fibromyalgia: a phase 3 randomized trial of bedtime sublingual cyclobenzaprine",
        url: "https://pubmed.ncbi.nlm.nih.gov/40627411/",
      },
      {
        source: "Arthritis Care Res / PubMed",
        title: "Efficacy and Safety of Sublingual Cyclobenzaprine for the Treatment of Fibromyalgia: Results From a Randomized, Double-Blind, Placebo-Controlled Trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/37165930/",
      },
      {
        source: "Ann Med / PubMed",
        title: "Sublingual cyclobenzaprine for fibromyalgia: a critical evaluation of clinical development and therapeutic positioning",
        url: "https://pubmed.ncbi.nlm.nih.gov/43017918/",
      },
      {
        source: "FDA label / DailyMed",
        title: "Tonmya (cyclobenzaprine sublingual tablets)",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6fa59588-ce9b-48cf-8c5f-725a448f8571",
      },
      {
        source: "FDA label / DailyMed",
        title: "Savella (milnacipran)",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8b720a1e-034b-4583-b80d-105a794cce74",
      },
      {
        source: "FDA label / DailyMed",
        title: "Lyrica (pregabalin)",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d4734e7d-5079-455e-8ff5-8f4539c998a9",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Duloxetine",
        url: "https://medlineplus.gov/druginfo/meds/a604030.html",
      },
    ],
    related: [
      {
        title: "Pacing for chronic pain",
        href: "/treatments/pacing-for-pain",
        blurb: "How to plan activity around good days and flare-ups.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Fibromyalgia is the signature nociplastic condition – the third type, explained.",
      },
      {
        title: "Pain and sleep",
        href: "/understanding-pain/pain-and-sleep",
        blurb:
          "The experiment that produced fibromyalgia-like tenderness by disrupting deep sleep.",
      },
      {
        title: "Mind, brain, and new frontiers",
        href: "/future-of-pain-medicine/mind-and-brain",
        blurb:
          "The retraining therapies being built for exactly this kind of pain.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb:
          "Graded movement, pacing, and cognitive behavioral approaches, and what each delivers.",
      },
      {
        title: "Antidepressants and anticonvulsants for pain",
        href: "/treatments/antidepressants-and-anticonvulsants",
        blurb: "Duloxetine's fibromyalgia evidence, and why gabapentinoids are not the default.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "cancer-pain",
    title: "Cancer pain",
    seoTitle: "Cancer Pain Causes and Relief Options",
    description:
      "Learn why pain can occur during or after cancer treatment and how palliative care teams approach opioids and other ways to relieve pain.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Pain affects about half of people during cancer treatment and about two-thirds of those with advanced disease. It can be treated, and treating it is part of cancer care. Tell your team about pain early. Options include medicines, radiation, nerve blocks and palliative care, which you can have at any stage.",
    faqs: [
      {
        question: "Is pain an inevitable part of cancer?",
        answer:
          "No. Pain is common, but not everyone has it. Studies find it in about 55% of people during treatment and 66% of those with advanced disease. There are many ways to treat it. The first step is to tell your team, because pain that no one knows about often goes untreated. Say where it hurts, what it feels like and what it stops you from doing.",
      },
      {
        question: "Will I get addicted to pain medicine during cancer treatment?",
        answer:
          "Most people with cancer use opioids safely, but addiction can happen to anyone. One study estimated that up to 8% of people with cancer may be addicted to opioids. Needing a higher dose over time, or having withdrawal if you stop suddenly, is not the same as addiction. Tell your team early if you are worried. You can also call the SAMHSA helpline at 1-800-662-4357, which is free and confidential.",
      },
      {
        question: "What is “breakthrough” pain?",
        answer:
          "Breakthrough pain is a sudden flare that comes through even when your usual medicine is working. It can be intense but usually passes quickly. Moving may set it off, or it may come without warning. Ask your team for a plan to treat it. Note when it happens, what set it off and how long it lasts, so they can adjust your treatment.",
      },
      {
        question: "Is palliative care the same as giving up?",
        answer:
          "No. Palliative care treats symptoms and supports your quality of life. You can have it alongside cancer treatment, at any stage. In one trial of people newly diagnosed with advanced lung cancer, those who got it early had better quality of life and fewer symptoms of depression. They also lived longer on average, though one trial cannot predict what will happen for you.",
      },
      {
        question: "Why do I still have pain years after beating cancer?",
        answer:
          "Treatment can have lasting effects. Common causes are nerve damage from chemotherapy, pain near a surgery site, joint pain from hormone therapy and late effects of radiation. About 39% of people have pain after treatment meant to get rid of their cancer. Tell your team about any new pain, even years later. It needs to be checked, because it can be a sign that cancer has come back.",
      },
    ],
    references: [
      {
        source: "J Pain Symptom Manage / PubMed",
        title:
          "van den Beuken-van Everdingen et al. – Update on prevalence of pain in patients with cancer: systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/27112310/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Temel et al. – Early palliative care for patients with metastatic non-small-cell lung cancer",
        url: "https://pubmed.ncbi.nlm.nih.gov/20818875/",
      },
      {
        source: "J Clin Oncol / PubMed",
        title: "Kwon – Overcoming barriers in cancer pain management",
        url: "https://pubmed.ncbi.nlm.nih.gov/24799490/",
      },
      {
        source: "J Clin Oncol / PubMed",
        title:
          "Paice et al. – Management of chronic pain in survivors of adult cancers: ASCO clinical practice guideline",
        url: "https://pubmed.ncbi.nlm.nih.gov/27458286/",
      },
      {
        source: "WHO",
        title:
          "WHO guidelines for the pharmacological and radiotherapeutic management of cancer pain in adults and adolescents (2018)",
        url: "https://www.who.int/publications/i/item/9789241550390",
      },
      {
        source: "NIH / NCI",
        title: "Cancer pain – patient information",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/pain",
      },
      {
        source: "NIH / NCI",
        title: "Cancer Pain (PDQ) – health professional version",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/pain/pain-hp-pdq",
      },
    ],
    related: [
      {
        title: "Intrathecal pain pumps",
        href: "/treatments/intrathecal-pumps",
        blurb: "When a pain team might discuss a pump and what ongoing care involves.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb:
          "Chemotherapy-induced neuropathy is nerve pain, and it is treated as such.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The full drug-class map, including where opioids genuinely belong.",
      },
      {
        title: "Measuring pain",
        href: "/understanding-pain/measuring-pain",
        blurb:
          "How to report pain so your team can act on it.",
      },
      {
        title: "Precision pain medicine",
        href: "/future-of-pain-medicine/precision-pain-medicine",
        blurb:
          "Why the same pain medicine can work differently from one person to the next – pharmacogenomics, explained.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "persistent-postsurgical-pain",
    title: "Persistent postsurgical pain",
    seoTitle: "Why Pain Can Persist After Surgery",
    description:
      "Learn about persistent postsurgical pain, nerve injury and sensitization, what clinicians check for and how transitional pain clinics help.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Persistent postsurgical pain is new or worse pain that lasts at least three months after an operation. It is in the area of the surgery or an area served by a nerve there. It affects about 1 in 10 people who have surgery. It does not always mean the operation failed. A clinician should first check for other causes, such as an infection. Treatment then depends on the likely cause.",
    faqs: [
      {
        question: "How long is pain normal after surgery?",
        answer:
          "It depends on the operation. Week by week, you should hurt less and do more. Pain that is new or worse and lasts three months or more may be persistent postsurgical pain. Do not wait three months if your pain is severe or getting worse. Call your surgical team sooner.",
      },
      {
        question: "Does pain after surgery mean something went wrong?",
        answer:
          "Not always. An operation can go well and still leave an injured nerve, a sore scar, weak muscles or a more sensitive nervous system. But pain that lasts or gets worse should be checked. Causes such as an infection, a loose implant or a problem that has come back need their own treatment.",
      },
      {
        question: "What does nerve pain after surgery feel like?",
        answer:
          "It may burn, shoot, stab or feel like an electric shock. Skin near the scar may be numb but still hurt, or light touch may hurt. A small numb patch can be normal after some cuts. Go to an emergency department for new weakness or new loss of feeling.",
      },
      {
        question: "Who is more likely to develop persistent postsurgical pain?",
        answer:
          "Risk is higher if you had pain or took opioids before surgery, had severe pain right after it, had a nerve injured or had repeat operations. Anxiety, depression and poor sleep can raise the risk too. None of this is your fault. It tells your team that you may need more support.",
      },
      {
        question: "How is persistent pain after surgery treated?",
        answer:
          "Your surgical team should first check for a problem they can fix. After that, care may include physical therapy, treatment for nerve pain, pain coping skills, sleep treatment and, for some people, a nerve block. In one trial after knee replacement, a planned check and follow-up eased pain a little more than usual care.",
      },
      {
        question: "When should postoperative pain be evaluated urgently?",
        answer:
          "Call 911 for trouble breathing, chest pain, fainting, sudden confusion or bleeding that will not stop. Go to an emergency department for a cold or pale arm or leg, new weakness or loss of feeling, new loss of bladder or bowel control, or pain that is quickly getting worse. Get care the same day for new swelling in one leg, or for a fever with spreading redness or fluid from the wound.",
      },
    ],
    references: [
      {
        source: "PAIN / PubMed",
        title: "Schug et al. – The IASP classification of chronic pain for ICD-11: chronic postsurgical or posttraumatic pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/30586070/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Glare, Aubrey & Myles – Transition from acute to chronic pain after surgery",
        url: "https://pubmed.ncbi.nlm.nih.gov/30983589/",
      },
      {
        source: "BJA Education / PMC",
        title: "Chronic post-surgical pain – update on incidence, risk factors and preventive treatment options",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9039436/",
      },
      {
        source: "International Association for the Study of Pain",
        title: "Prevention of chronic post-surgical pain",
        url: "https://www.iasp-pain.org/resources/fact-sheets/prevention-of-chronic-post-surgical-pain/",
      },
      {
        source: "PAIN / PubMed",
        title: "Haroutiunian et al. – The neuropathic component in persistent postsurgical pain: systematic review",
        url: "https://pubmed.ncbi.nlm.nih.gov/23273105/",
      },
      {
        source: "J Pain Research / PMC",
        title: "Katz et al. – Toronto General Hospital Transitional Pain Service: development and implementation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4610888/",
      },
      {
        source: "Lancet Rheumatology / PubMed",
        title: "Wylde et al. – The STAR care pathway for patients with pain at 3 months after total knee replacement: a randomised controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/35243362/",
      },
      {
        source: "Anesthesiology / PubMed",
        title: "Shanthanna & Khaled – Transitional pain service for preventing chronic postsurgical pain: a scoping review",
        url: "https://pubmed.ncbi.nlm.nih.gov/40853027/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Chaparro et al. – Pharmacotherapy for the prevention of chronic pain after surgery in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/23881791/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Peyton et al. – Perioperative ketamine for prevention of chronic post-surgical pain: a multicentre randomised controlled clinical trial (ROCKet, 2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/43132082/",
      },
    ],
    related: [
      {
        title: "Acute vs. chronic pain",
        href: "/understanding-pain/acute-vs-chronic-pain",
        blurb: "What changes when pain lasts longer than healing.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "Why an injured nerve can burn, shock or feel numb and sore at once.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "How exercise, therapy and pain skills can help you do more.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb:
          "The first new-class non-opioid approved for acute pain, and what else is in trials.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "endometriosis",
    title: "Endometriosis",
    seoTitle: "Endometriosis Pain, Diagnosis and Treatment Options",
    description:
      "Learn why pain can extend beyond visible lesions and how hormones, surgery, pelvic floor care and fertility goals shape treatment decisions.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "In endometriosis, tissue like the lining of the uterus grows outside the uterus. It can cause severe period pain, persistent pelvic pain, pain with sex, and trouble getting pregnant. A normal scan does not rule it out. You do not always need surgery to be diagnosed or to start treatment. Treatment may include pain relievers, hormones and surgery.",
    faqs: [
      {
        question: "What does endometriosis pain feel like?",
        answer:
          "It varies. Common signs are period pain that keeps you from school, work or sleep, pelvic pain between periods, deep pain during or after sex, and pain with bowel movements or passing urine. Pain may spread to your back, hips or legs. How bad it feels does not tell you how much endometriosis there is. Some people have no symptoms.",
      },
      {
        question: "Can an ultrasound or MRI rule out endometriosis?",
        answer:
          "No. These scans can often show cysts on the ovaries and deep endometriosis. They often miss small patches on the surface of the pelvis. A scan is still useful. It can find other causes and help plan surgery.",
      },
      {
        question: "Do I need surgery to be diagnosed with endometriosis?",
        answer:
          "Not always. Current guidelines allow a clinician to make a likely diagnosis from your symptoms, an exam and scans, then start treatment. Surgery may still make sense if the cause is unclear, treatment has not helped, or it could change a decision about pregnancy.",
      },
      {
        question: "How is endometriosis pain treated?",
        answer:
          "Options include pain relievers, hormone treatment and surgery. The choice depends on your symptoms, side effects, cost and whether you want to get pregnant. Pelvic floor therapy may help with tight, sore muscles. Pain can come back after treatment, so follow-up matters.",
      },
      {
        question: "Does a hysterectomy eliminate endometriosis?",
        answer:
          "Not always. A hysterectomy removes the uterus, but not endometriosis in other places. Pain may continue. Guidelines say it can be considered when other treatments have not helped and you do not want to get pregnant. Ask what else would be removed and what to expect.",
      },
      {
        question: "When should pelvic pain be evaluated urgently?",
        answer:
          "Go to an emergency department for sudden severe pelvic pain, fainting, very heavy bleeding, a hard or quickly swelling belly, or pelvic pain when you are or could be pregnant. Get care the same day for pelvic pain with a fever, or if you keep vomiting. These can be signs of a pregnancy outside the uterus, a twisted ovary, a burst cyst, appendicitis or an infection.",
      },
    ],
    references: [
      papers.endoMuscles.reference,
      {
        source: "American College of Obstetricians and Gynecologists",
        title: "ACOG Clinical Practice Guideline No. 11 – Evaluation and Diagnosis of Endometriosis",
        url: "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2026/03/diagnosis-of-endometriosis",
      },
      {
        source: "Human Reproduction Open / PMC",
        title: "ESHRE guideline: endometriosis",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/",
      },
      {
        source: "American College of Obstetricians and Gynecologists",
        title: "Chronic Pelvic Pain – Practice Bulletin No. 218, reaffirmed 2026",
        url: "https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2020/03/chronic-pelvic-pain",
      },
      {
        source: "NEJM / PubMed",
        title: "Taylor et al. – Treatment of endometriosis-associated pain with elagolix",
        url: "https://pubmed.ncbi.nlm.nih.gov/28525302/",
      },
      {
        source: "NIH / NICHD",
        title: "Endometriosis – condition information",
        url: "https://www.nichd.nih.gov/health/topics/endometriosis",
      },
      {
        source: "WHO",
        title: "Endometriosis – fact sheet",
        url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
      },
      {
        source: "Cochrane / PubMed",
        title: "Chen et al. – Progestagens for pain symptoms associated with endometriosis (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/41065045/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Giudice et al. – Once daily oral relugolix combination therapy versus placebo in patients with endometriosis-associated pain (SPIRIT 1 and 2)",
        url: "https://pubmed.ncbi.nlm.nih.gov/35717987/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Bafort et al. – Laparoscopic surgery for endometriosis",
        url: "https://pubmed.ncbi.nlm.nih.gov/33095458/",
      },
      {
        source: "BMJ / PubMed",
        title: "Cooper et al. – Long acting progestogens versus combined oral contraceptive pill for preventing recurrence of endometriosis related pain: PRE-EMPT",
        url: "https://pubmed.ncbi.nlm.nih.gov/38749550/",
      },
      {
        source: "J Physiother / PubMed",
        title: "Gabrielsen et al. – Supervised exercise and pelvic floor muscle training in women with endometriosis: a randomised trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/41006088/",
      },
      {
        source: "Trials / PubMed",
        title: "Mackenzie et al. – Effectiveness of laparoscopic removal of isolated superficial peritoneal endometriosis (ESPriT2): trial protocol",
        url: "https://pubmed.ncbi.nlm.nih.gov/37349849/",
      },
    ],
    related: [
      {
        title: "Chronic pelvic pain",
        href: "/conditions/chronic-pelvic-pain",
        blurb: "How nerves and pelvic floor muscles can contribute to persistent pain.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Why more than one kind of pain can be present at once.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "What physical therapy and pain skills can do.",
      },
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb: "Why stress can change pain, and why the pain is still real.",
      },
      {
        title: "Precision pain medicine",
        href: "/future-of-pain-medicine/precision-pain-medicine",
        blurb:
          "Matching treatment to the mechanism of the pain, not the diagnosis alone, where the field is heading.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "diabetic-neuropathy",
    title: "Diabetic neuropathy",
    seoTitle: "Diabetic Neuropathy Symptoms, Foot Checks and Pain Relief",
    description:
      "Recognize the signs of diabetic neuropathy, learn why burning and numbness can occur together and explore foot checks and treatment options.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Diabetic neuropathy is nerve damage caused by diabetes. It usually starts in the toes or feet on both sides and moves up. It can cause burning, tingling, shocks, numbness, or all of these. Medicines can ease the pain. Checking your feet every day matters just as much, because you may not feel a cut or blister.",
    faqs: [
      {
        question: "What does diabetic neuropathy feel like?",
        answer:
          "It may burn, tingle, stab or feel like an electric shock. A light touch may hurt. Your feet may also be numb. It usually starts in the toes or feet on both sides and moves up. Your hands may become involved later. Some people notice nothing, so a yearly foot exam matters.",
      },
      {
        question: "Why is diabetic neuropathy worse at night?",
        answer:
          "At night there is less to take your mind off the pain. Bedsheets may also hurt skin that is too sensitive, and poor sleep can make pain worse. Pain at night is common. But a hot, red or swollen foot, or an open sore, needs care the same day.",
      },
      {
        question: "Can diabetic neuropathy be reversed?",
        answer:
          "No treatment can repair the nerve damage yet. Good blood sugar control helps prevent it in type 1 diabetes and may slow it in type 2. Ask about other causes too. Low vitamin B12, thyroid disease, alcohol and some medicines can also damage nerves, and some of these can be treated.",
      },
      {
        question: "What treatments help painful diabetic neuropathy?",
        answer:
          "Medicines to try first include gabapentin or pregabalin, duloxetine, and older antidepressants such as amitriptyline. They work about equally well, so side effects often decide the choice. If one does not help, another may, or two together. A strong capsaicin patch is another option. Opioids, including tramadol, are not recommended. For free, confidential help with opioid use, call SAMHSA at 1-800-662-HELP (4357).",
      },
      {
        question: "Why should I check my feet if they do not hurt?",
        answer:
          "You may not feel a cut, blister or burn if your feet are numb. Diabetes can also make wounds slow to heal, so a small sore can become a serious infection. Look at your feet every day. Get care the same day for an open sore or a hot, red, swollen foot.",
      },
      {
        question: "How is diabetic neuropathy diagnosed?",
        answer:
          "Usually with your history and a simple foot exam that checks whether you can feel pressure, sharpness and vibration. You should be checked when you are told you have type 2 diabetes, or five years after you are told you have type 1. After that, get checked every year. Most people do not need nerve tests.",
      },
    ],
    references: [
      {
        source: "American Diabetes Association / Diabetes Care",
        title: "Standards of Care in Diabetes—2027: Retinopathy, Neuropathy, and Foot Care",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13875137/",
      },
      {
        source: "American Academy of Neurology / PubMed",
        title: "Price et al. – Oral and topical treatment of painful diabetic polyneuropathy: practice guideline update",
        url: "https://pubmed.ncbi.nlm.nih.gov/34965987/",
      },
      {
        source: "NIH / NIDDK",
        title: "Peripheral neuropathy in diabetes – symptoms, diagnosis, and foot protection",
        url: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy",
      },
      {
        source: "Nature Reviews Disease Primers / PMC",
        title: "Feldman et al. – Diabetic neuropathy",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7096070/",
      },
      {
        source: "JAMA Neurology / PubMed",
        title: "Petersen et al. – High-frequency spinal cord stimulation for painful diabetic neuropathy: randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/33818600/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Diabetic nerve problems – patient information",
        url: "https://medlineplus.gov/diabeticnerveproblems.html",
      },
      {
        source: "The Lancet / PubMed",
        title: "Tesfaye et al. – Comparison of amitriptyline, pregabalin and duloxetine pathways for diabetic peripheral neuropathic pain (OPTION-DM)",
        url: "https://pubmed.ncbi.nlm.nih.gov/36007534/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Callaghan et al. – Enhanced glucose control for preventing and treating diabetic neuropathy",
        url: "https://pubmed.ncbi.nlm.nih.gov/22696371/",
      },
      {
        source: "Pain Manag Nurs / PubMed",
        title: "Shen et al. – Efficacy of exercise for pain management in diabetic peripheral neuropathy: network meta-analysis (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42173777/",
      },
    ],
    related: [
      {
        title: "Spinal cord stimulation",
        href: "/treatments/spinal-cord-stimulation",
        blurb: "What studies of stimulation for painful diabetic neuropathy have found.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "What nerve pain is, and why numb skin can also burn.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "How common pain medicines work, and what they cannot do.",
      },
      {
        title: "Antidepressants and anticonvulsants for pain",
        href: "/treatments/antidepressants-and-anticonvulsants",
        blurb: "Duloxetine, gabapentinoids, and the tricyclics for diabetic nerve pain.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb: "New devices that are being tested for nerve pain.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Nerve pain is one of three types. The type affects which treatments may help.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "spinal-stenosis",
    title: "Lumbar spinal stenosis",
    seoTitle: "Leg Pain When Walking and Lumbar Spinal Stenosis",
    description:
      "Learn why leaning forward may ease symptoms, how clinicians interpret MRI findings and how therapy, injections and surgery compare.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Lumbar spinal stenosis is a narrowing around the nerves in the lower spine. It can cause pain, heaviness, tingling or weakness in the buttocks or legs when you stand or walk. Sitting or bending forward usually helps. A narrow spine on a scan is not enough for a diagnosis. Your symptoms have to match.",
    faqs: [
      {
        question: "What does spinal stenosis feel like?",
        answer:
          "You may feel aching, burning, heavy legs, tingling, numbness or weakness in one or both buttocks and legs when standing or walking. It usually eases when you sit or bend forward. That is why leaning on a shopping cart can help you walk farther. Doctors call this neurogenic claudication.",
      },
      {
        question: "Is spinal stenosis the same as a pinched nerve?",
        answer:
          "Not quite. Stenosis means the space around the nerves is narrow, often in more than one place. It can cause symptoms in both legs when you walk. It can also pinch one nerve and cause pain down one leg, like sciatica. Some people have a narrow spine and no symptoms.",
      },
      {
        question: "Why does leaning forward help spinal stenosis?",
        answer:
          "Bending forward makes a little more room around the nerves in your lower back. Standing up straight does the opposite. That is why sitting, cycling or leaning on a cart can ease leg symptoms faster than standing still. This is a useful clue, but it does not prove that you have stenosis.",
      },
      {
        question: "Can exercise help lumbar spinal stenosis?",
        answer:
          "Yes. The best support is for a program that combines exercise, hands-on therapy and education. In one study, this helped people walk farther than exercising at home on their own. Exercise does not widen the spine, but it can help you do more.",
      },
      {
        question: "Do epidural steroid injections work for spinal stenosis?",
        answer:
          "They are not likely to help much. A 2022 review found no meaningful benefit from adding a steroid, and a 2021 guideline advised against these injections for leg symptoms from stenosis. A later review found that they may ease disability for some people, but not pain. They may help more with pain from a slipped disc.",
      },
      {
        question: "When is surgery considered for spinal stenosis?",
        answer:
          "Surgery may be an option when leg symptoms still limit your life after other care, and your scan matches them. In one trial, people assigned to surgery or physical therapy improved by about the same amount, but many in the therapy group went on to have surgery. Worsening weakness or trouble with your bladder or bowels needs emergency care. Fusion is a separate decision, so ask why you need it.",
      },
    ],
    references: [
      {
        source: "J Pain / PubMed",
        title: "Bussières et al. – Non-surgical interventions for lumbar spinal stenosis leading to neurogenic claudication: clinical practice guideline",
        url: "https://pubmed.ncbi.nlm.nih.gov/33857615/",
      },
      {
        source: "BMJ Open / PMC",
        title: "Ammendolia et al. – Non-operative treatment for lumbar spinal stenosis with neurogenic claudication: updated systematic review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8772406/",
      },
      {
        source: "Spine Surgery and Related Research / PMC",
        title: "The Essence of Clinical Practice Guidelines for Lumbar Spinal Stenosis, 2021: Diagnosis and Evaluation",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10447202/",
      },
      {
        source: "JAMA / PMC",
        title: "Suri et al. – Does this older adult with lower-extremity pain have lumbar spinal stenosis?",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3260477/",
      },
      {
        source: "Annals of Internal Medicine / PMC",
        title: "Delitto et al. – Surgery versus nonsurgical treatment of lumbar spinal stenosis: randomized trial",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6252248/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Spinal stenosis – patient information",
        url: "https://medlineplus.gov/spinalstenosis.html",
      },
      {
        source: "Cochrane / PubMed",
        title: "Zaina et al. – Surgical versus non-surgical treatment for lumbar spinal stenosis (2016)",
        url: "https://pubmed.ncbi.nlm.nih.gov/26824399/",
      },
      {
        source: "NEJM / PubMed",
        title: "Försth et al. – A Randomized, Controlled Trial of Fusion Surgery for Lumbar Spinal Stenosis (2016)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27074066/",
      },
      {
        source: "NEJM / PubMed",
        title: "Austevoll et al. – Decompression with or without Fusion in Degenerative Lumbar Spondylolisthesis (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/34347953/",
      },
      {
        source: "Neurology / PubMed",
        title: "Epidural Steroids for Cervical and Lumbar Radicular Pain and Spinal Stenosis Systematic Review Summary: Report of the AAN Guidelines Subcommittee (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/39938000/",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "The larger territory, and why scan findings do not always identify the pain source.",
      },
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb: "How single-root leg pain differs from the walking-limited stenosis pattern.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The evidence and limits behind injections and spine procedures.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "The LESS trial: steroid plus lidocaine no better than lidocaine alone at six weeks.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb:
          "Why pain is not a simple readout of what a scan shows.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "Closed-loop and high-frequency spinal cord stimulation, where implanted devices are heading.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "neck-pain",
    title: "Neck pain",
    seoTitle: "Neck Pain and When to Seek Care",
    description:
      "Find out when arm symptoms can point to a nerve or spinal cord problem, when imaging helps and how clinicians approach neck pain.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Most neck pain comes from the muscles, joints and discs of the neck, also called the cervical spine. It is usually not dangerous and often improves within weeks. Pain, tingling or weakness can also come from an irritated nerve running into an arm. Clumsy hands or trouble walking can mean pressure on the spinal cord and need prompt care.",
    faqs: [
      {
        question: "What causes neck pain?",
        answer:
          "Most neck pain comes from the muscles, joints, discs and ligaments of the neck. Doctors often cannot point to one cause. Sometimes a nerve in the neck is irritated, which can cause pain, tingling or weakness in one arm. Serious causes, such as a fracture, infection, cancer or pressure on the spinal cord, are uncommon.",
      },
      {
        question: "Is neck pain from bad posture or looking down at a phone?",
        answer:
          "Probably not by itself. In a one-year study, people who bent their necks more while texting were not more likely to get neck pain. Poor sleep and too little activity did raise the chance. Changing position often and taking breaks to move may help more than trying to hold a perfect posture.",
      },
      {
        question: "When is neck pain an emergency?",
        answer:
          "Call 911 for neck pain after a serious injury, or with sudden weakness on one side, a drooping face, trouble speaking, severe trouble with balance, passing out, or a sudden severe headache. Go to an emergency department for new loss of bladder or bowel control. Get prompt care for clumsy hands, trouble walking, weakness in more than one limb, or neck pain with a fever.",
      },
      {
        question: "Do I need an X-ray or MRI for neck pain?",
        answer:
          "Often not. Scans commonly show worn discs in people with no pain. A scan helps when the result could change your care, such as after a serious injury, or if an infection, cancer or pressure on the spinal cord is possible. MRI is usually the most useful scan for new or worsening nerve pain in the arm.",
      },
      {
        question: "What does a pinched nerve in the neck feel like?",
        answer:
          "You may feel sharp, electric or burning pain that runs from your neck or shoulder into one arm. Tingling, numbness or weakness often comes with it. Most people with a slipped disc in the neck get much better within four to six months. Get checked soon if your arm is weak or getting weaker.",
      },
      {
        question: "What treatments help neck pain?",
        answer:
          "Staying active and exercise are the main treatments. Strengthening and stretching the neck, shoulders and upper back can ease long-lasting neck pain. Hands-on therapy may also help. Medicines may bring short-term relief. Injections and surgery are mostly for nerve pain in the arm or pressure on the spinal cord.",
      },
    ],
    references: [
      {
        source: "J Orthop Sports Phys Ther",
        title: "Blanpied et al. – Neck Pain: Revision 2017 Clinical Practice Guidelines",
        url: "https://www.jospt.org/doi/10.2519/jospt.2017.0302",
      },
      {
        source: "European Journal of Pain / PMC",
        title: "Corp et al. – Evidence-based treatment recommendations for neck and low back pain across Europe",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7839780/",
      },
      {
        source: "Archives of Physiotherapy / PMC",
        title: "Feller et al. – Red flags for potential serious pathologies in people with neck pain",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11618059/",
      },
      {
        source: "American College of Radiology / PubMed",
        title: "ACR Appropriateness Criteria: Cervical Neck Pain or Cervical Radiculopathy",
        url: "https://pubmed.ncbi.nlm.nih.gov/31054759/",
      },
      {
        source: "BMJ / PubMed",
        title: "Cohen & Hooten – Advances in the diagnosis and management of neck pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/28807894/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Neck injuries and disorders – patient information",
        url: "https://medlineplus.gov/neckinjuriesanddisorders.html",
      },
      {
        source: "Cochrane / PubMed",
        title: "Gross et al. – Exercises for mechanical neck disorders (2015)",
        url: "https://pubmed.ncbi.nlm.nih.gov/25629215/",
      },
      {
        source: "Braz J Phys Ther / PubMed",
        title: "Cervical flexion posture during smartphone use was not a risk factor for neck pain, but low sleep quality and insufficient levels of physical activity were. A longitudinal investigation (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40845624/",
      },
      {
        source: "Spine J / PubMed",
        title: "The course and prognostic factors of symptomatic cervical disc herniation with radiculopathy: a systematic review of the literature (2014)",
        url: "https://pubmed.ncbi.nlm.nih.gov/24614255/",
      },
      {
        source: "Eur J Orthop Surg Traumatol / PubMed",
        title: "Nonsurgical versus surgical treatment for cervical radiculopathy: a systematic review and meta-analysis of randomized controlled trials (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42029974/",
      },
      {
        source: "Neurology / PubMed",
        title: "Epidural Steroids for Cervical and Lumbar Radicular Pain and Spinal Stenosis Systematic Review Summary: Report of the AAN Guidelines Subcommittee (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/39938000/",
      },
    ],
    related: [
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Why a hurting neck can mix tissue, nerve, and sensitization mechanisms.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "How movement, graded loading, and pain skills fit into recovery.",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        href: "/treatments/nerve-blocks-and-rfa",
        blurb: "Cervical facet pain uses the same test-then-treat sequence as the low back.",
      },
      {
        title: "Muscle relaxants for pain",
        href: "/treatments/muscle-relaxants-for-pain",
        blurb: "A short course for a seized-up neck, and why the name oversells the mechanism.",
      },
      {
        title: "Your first visit to a pain physician",
        href: "/what-is-pain-medicine/your-first-visit",
        blurb: "What happens when persistent neck or arm pain reaches a specialist.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "The more adaptive stimulation devices being studied for carefully selected nerve-related pain.",
      },
      {
        title: "Shoulder pain",
        href: "/conditions/shoulder-pain",
        blurb: "A closer look at shoulder symptoms and evaluation.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "crps",
    title: "Complex regional pain syndrome",
    seoTitle: "Pain After Injury and Complex Regional Pain Syndrome",
    description:
      "Learn which limb changes can suggest CRPS, how the Budapest criteria guide diagnosis and where movement and mirror therapy fit.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Complex regional pain syndrome (CRPS) is severe, lasting pain in an arm or leg, usually after a fracture, surgery or sprain. The pain is far greater than the injury explains, and the limb may change color, temperature or size. Recovery varies. Starting treatment early may improve symptoms, so ask about CRPS soon if you notice these signs.",
    faqs: [
      {
        question: "What is CRPS and what does it feel like?",
        answer:
          "CRPS is severe, lasting limb pain that usually follows an injury, such as a wrist fracture or sprain, or surgery. It often burns or squeezes, and it can spread beyond the injured area. Even a light touch can hurt. The limb changes too. It may look redder or bluer, feel warmer or colder, swell, or sweat differently from the other side. Skin, hair, nails and movement can change over time.",
      },
      {
        question: "What causes CRPS?",
        answer:
          "CRPS often follows an injury. Inflammation, changes in nerve signaling and changes in blood flow may all play a role. Research has not established a single cause or a consistent change in how the brain represents the affected limb.",
      },
      {
        question: "How is CRPS diagnosed?",
        answer:
          "A clinician asks about your symptoms and examines the limb, using a checklist called the Budapest criteria. It covers pain and sensitivity, color and temperature, swelling and sweating, and movement, skin, hair and nails. No blood test or scan can confirm CRPS, but tests may rule out other causes. If your limb fits this picture, ask, “Could this be CRPS?”",
      },
      {
        question: "Does CRPS go away?",
        answer:
          "It varies. Pain may ease over time, and daily activities may get easier. Some people still have pain or other symptoms for months or years. Children and younger people may be more likely to recover fully. Starting treatment early may improve symptoms, so do not wait to ask for help.",
      },
      {
        question: "Is it safe to move a limb with CRPS?",
        answer:
          "Ask your clinician or therapist which movements are appropriate for your injury and symptoms. Rehabilitation may include gradual movement, desensitization or mirror therapy. The plan can change as you recover.",
      },
    ],
    references: [
      {
        source: "Cochrane / PubMed",
        title: "Physiotherapy for pain and disability in adults with complex regional pain syndrome (CRPS) types I and II",
        url: "https://pubmed.ncbi.nlm.nih.gov/35579382/",
      },
      {
        source: "PubMed",
        title: "Fine-Grained Mapping of Cortical Somatotopies in Chronic Complex Regional Pain Syndrome",
        url: "https://pubmed.ncbi.nlm.nih.gov/31570533/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Harden et al. – Validation of proposed diagnostic criteria (the “Budapest criteria”) for complex regional pain syndrome",
        url: "https://pubmed.ncbi.nlm.nih.gov/20493633/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "de Mos et al. – The incidence of complex regional pain syndrome: a population-based study",
        url: "https://pubmed.ncbi.nlm.nih.gov/17084977/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Kemler et al. – Spinal cord stimulation in patients with chronic reflex sympathetic dystrophy",
        url: "https://pubmed.ncbi.nlm.nih.gov/10965008/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Deer et al. – Dorsal root ganglion stimulation yielded higher treatment success rate for complex regional pain syndrome and causalgia at 3 and 12 months (ACCURATE trial)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28030470/",
      },
      {
        source: "NCBI StatPearls",
        title: "Complex Regional Pain Syndrome",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK430719/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Complex regional pain syndrome – patient information",
        url: "https://medlineplus.gov/complexregionalpainsyndrome.html",
      },
    ],
    related: [
      {
        title: "Spinal cord stimulation",
        href: "/treatments/spinal-cord-stimulation",
        blurb: "What a stimulation trial involves and how to weigh benefits and risks.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb:
          "CRPS type II begins with a documented nerve injury – the family resemblance explained.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "DRG stimulation – the device therapy that proved itself in CRPS first.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb:
          "The nervous-system plasticity that CRPS turns against a limb, and rehab turns back.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb:
          "Nerve blocks and spinal cord and DRG stimulation – what each does, and the evidence.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "tmj-disorders",
    title: "TMJ pain and jaw disorders (TMD)",
    seoTitle: "Jaw Pain and Clicking With TMJ Disorders",
    description:
      "Explore common sources of jaw pain, what clicking can mean and why clinicians usually start with reversible care for TMD.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "TMJ is the jaw joint in front of each ear; temporomandibular disorders (TMD) are the pain and movement problems involving that joint, the chewing muscles, or both. About 1 in 20 US adults have it. Muscle pain is the most common form, a clicking jaw by itself is usually harmless, and nearly every authority recommends starting with self-care, physical therapy, and reversible treatments rather than surgery or bite changes.",
    faqs: [
      {
        question: "What does TMJ pain feel like?",
        answer:
          "Most often a dull ache in the cheek or temple that worsens with chewing, yawning, or after a night of clenching, sometimes radiating to the ear. Joint-centered TMD is sharper and sits right in front of the ear, sometimes with limited opening or catching. A temple headache reproduced by pressing the jaw muscles is the third recognized form.",
      },
      {
        question: "Is a clicking jaw serious?",
        answer:
          "Usually not. Clicking generally means the joint's cushioning disc slips forward and pops back on opening, a common and often lifelong finding that by itself is usually painless. A painless click does not need treatment. Locking, inability to open enough to eat, or pain that is steadily worsening are the signs that deserve evaluation.",
      },
      {
        question: "What causes TMD?",
        answer:
          "Mostly overworked chewing muscles combined with a pain system that is turned up. The OPPERA studies found that new TMD was predicted by prior pain elsewhere, worsening sleep, and psychological distress far more than by jaw anatomy. True joint arthritis occurs but is the minority, and imaging findings correlate poorly with pain.",
      },
      {
        question: "How is TMD treated?",
        answer:
          "Least invasive first: softer foods during flares, heat, gentle jaw exercises, and releasing daytime clenching; then physical therapy and behavioral care for sleep and stress; a night-time stabilization splint for muscle pain in some people; short medication courses for flares. Joint procedures are reserved for locked or arthritic joints, and the National Academies specifically warned against irreversible surgery and bite adjustment as routine care.",
      },
      {
        question: "What kind of doctor treats TMJ disorders?",
        answer:
          "Many people start with a dentist or an ear specialist. For persistent pain, an orofacial pain specialist, a recognized dental specialty, or a pain medicine physician is appropriate, often working with a physical therapist. If a proposed treatment is irreversible, ask what reversible options come first.",
      },
    ],
    references: [
      {
        source: "National Academies of Sciences, Engineering, and Medicine (2020)",
        title: "Temporomandibular Disorders: Priorities for Research and Care",
        url: "https://nap.nationalacademies.org/catalog/25652/temporomandibular-disorders-priorities-for-research-and-care",
      },
      {
        source: "NIH / NIDCR",
        title: "TMD (Temporomandibular Disorders) – patient information",
        url: "https://www.nidcr.nih.gov/health-info/tmd",
      },
      {
        source: "J Oral Facial Pain Headache / PubMed",
        title:
          "Schiffman et al. – Diagnostic Criteria for Temporomandibular Disorders (DC/TMD) for clinical and research applications (2014)",
        url: "https://pubmed.ncbi.nlm.nih.gov/24482784/",
      },
      {
        source: "J Dent Res / PubMed",
        title: "Slade et al. – Painful temporomandibular disorder: decade of discovery from OPPERA studies (2016)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27339423/",
      },
      {
        source: "J Dent Res / PubMed",
        title: "Harper, Schrepf & Clauw – Pain mechanisms and centralized pain in temporomandibular disorders (2016)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27422858/",
      },
      {
        source: "J Dent Res / PubMed",
        title: "Ohrbach & Dworkin – The evolution of TMD diagnosis: past, present, future (2016)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27313164/",
      },
    ],
    related: [
      {
        title: "Migraine",
        href: "/conditions/migraine",
        blurb: "The most common co-traveler; the trigeminal system links them.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb: "The sensitized-system pattern TMD often belongs to.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "The evidence-supported foundation for muscle-predominant TMD.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Nociceptive, neuropathic, nociplastic – the mechanism map behind jaw pain that persists.",
      },
      {
        title: "Mind, brain, and new frontiers",
        href: "/future-of-pain-medicine/mind-and-brain",
        blurb:
          "Treatments that work by retraining how the brain constructs pain.",
      },
      {
        title: "Trigeminal neuralgia",
        href: "/conditions/trigeminal-neuralgia",
        blurb: "Brief, shock-like facial pain set off by touch – a different condition with different treatment.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "chronic-pelvic-pain",
    title: "Chronic pelvic pain",
    seoTitle: "Why Chronic Pelvic Pain Can Be Hard to Diagnose",
    description:
      "Learn how shared nerves and pelvic floor muscles contribute to pelvic pain, what scans can miss and how clinicians assess symptoms.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Chronic pelvic pain is pain below the belly button that lasts six months or more. It can affect anyone, and it often has more than one cause. Tight or tender pelvic floor muscles are often involved, and scans do not show them. Pelvic floor physical therapy helps many people.",
    faqs: [
      {
        question: "What causes chronic pelvic pain?",
        answer:
          "Often more than one thing. Common causes include sore pelvic floor muscles, endometriosis, bladder pain syndrome and irritable bowel syndrome. Nerve injury after surgery or childbirth is another. Men may have chronic prostatitis, also called chronic pelvic pain syndrome. These areas share nerve pathways, so pain in one can affect the others.",
      },
      {
        question: "My tests are all normal. Why do I still have pelvic pain?",
        answer:
          "Scans and scopes do not show muscle pain. A 2021 review found muscle and joint problems in 50% to 90% of women with chronic pelvic pain. A trained clinician can check whether your pelvic floor muscles are tight or sore. Normal tests do not mean that nothing is wrong.",
      },
      {
        question: "Does pelvic floor physical therapy work?",
        answer:
          "It helps many people. A 2025 review of trials in women found that physical therapy using several methods lowered pain. In a trial of women with bladder pain and tender pelvic muscles, 59% felt at least moderately better, compared with 26% who had general massage. If your muscles are already tight, Kegels may not be right for you, so ask the therapist.",
      },
      {
        question: "Do men get chronic pelvic pain?",
        answer:
          "Yes. In men it is often called chronic prostatitis or chronic pelvic pain syndrome. Most men with long-lasting symptoms do not have a bacterial infection. If tests find no infection, ask why you need more antibiotics. A clinician should also check your bladder, pelvic floor muscles and nerves.",
      },
      {
        question: "When should I see a specialist for pelvic pain?",
        answer:
          "Get emergency care for severe or worsening pelvic pain, or pain with fainting or heavy vaginal bleeding. Get urgent care for fever, vomiting, or blood in your urine or stool, or if you could be pregnant. If pain has lasted for months and tests are normal, ask for someone who checks the pelvic floor muscles and works with a pelvic floor physical therapist.",
      },
    ],
    references: [
      papers.crossSensitivity.reference,
      {
        source: "Obstet Gynecol / PubMed",
        title: "ACOG Practice Bulletin No. 218 – Chronic Pelvic Pain (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32080051/",
      },
      {
        source: "JAMA / PubMed",
        title: "Lamvu, Carrillo, Ouyang & Rapkin – Chronic pelvic pain in women: a review (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/34128995/",
      },
      {
        source: "Pain Physician / PubMed",
        title: "Ahangari – Prevalence of chronic pelvic pain among women: an updated review (2014)",
        url: "https://pubmed.ncbi.nlm.nih.gov/24658485/",
      },
      {
        source: "J Urol / PubMed",
        title:
          "FitzGerald et al. – Randomized multicenter clinical trial of myofascial physical therapy in women with interstitial cystitis/painful bladder syndrome (2012)",
        url: "https://pubmed.ncbi.nlm.nih.gov/22503015/",
      },
      {
        source: "JAMA / PubMed",
        title: "Krieger, Nyberg & Nickel – NIH consensus definition and classification of prostatitis (1999)",
        url: "https://pubmed.ncbi.nlm.nih.gov/10422990/",
      },
      {
        source: "Urology / PubMed",
        title:
          "Shoskes et al. – Clinical phenotyping of patients with chronic prostatitis/chronic pelvic pain syndrome (UPOINT) and correlation with symptom severity (2009)",
        url: "https://pubmed.ncbi.nlm.nih.gov/19118880/",
      },
      {
        source: "NIH / NIDDK",
        title: "Prostatitis: inflammation of the prostate – patient information",
        url: "https://www.niddk.nih.gov/health-information/urologic-diseases/prostate-problems/prostatitis-inflammation-prostate",
      },
      {
        source: "ACOG",
        title: "Chronic Pelvic Pain – patient FAQ",
        url: "https://www.acog.org/womens-health/faqs/chronic-pelvic-pain",
      },
      {
        source: "Am J Obstet Gynecol / PubMed",
        title: "Effectiveness of nonpharmacological conservative therapies for chronic pelvic pain in women: a systematic review and meta-analysis (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/39142363/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Gabapentin for chronic pelvic pain in women (GaPP2): a multicentre, randomised, double-blind, placebo-controlled trial (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32979978/",
      },
      {
        source: "J Urol / PubMed",
        title: "Male Chronic Pelvic Pain: AUA Guideline: Part II Treatment of Chronic Prostatitis/Chronic Pelvic Pain Syndrome (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40243102/",
      },
    ],
    related: [
      {
        title: "Endometriosis",
        href: "/conditions/endometriosis",
        blurb: "The best-known gynecologic contributor, and why it rarely travels alone.",
      },
      {
        title: "Persistent postsurgical pain",
        href: "/conditions/persistent-postsurgical-pain",
        blurb: "Nerve injury after pelvic and abdominal surgery.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "Where pelvic floor physical therapy fits in the broader toolkit.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Why pelvic pain is often more than one mechanism at once.",
      },
      {
        title: "Precision pain medicine",
        href: "/future-of-pain-medicine/precision-pain-medicine",
        blurb:
          "Matching treatment to the mechanism of the pain, not the diagnosis alone.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "central-post-stroke-pain",
    title: "Central post-stroke pain",
    seoTitle: "Why Nerve Pain Can Start Months After a Stroke",
    description:
      "Recognize central post-stroke pain, learn how damage to brain pathways changes sensation and explore the evidence for treatment.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Central post-stroke pain is burning, aching, or cold-sensitive pain on the side of the body a stroke affected, caused by damage inside the brain's pain pathway itself, classically the thalamus. It affects roughly 1 in 10 stroke survivors, can begin immediately or months later, and follows the map of sensory change rather than a joint or muscle. It is treated with nerve-pain medications and, when refractory, brain stimulation.",
    faqs: [
      {
        question: "What does central post-stroke pain feel like?",
        answer:
          "A constant burning, aching, or pricking, sometimes with lancing jolts, in the arm, leg, face, or whole side of the body opposite the stroke, in the same territory where sensation changed. Sensitivity to cold is characteristic, and in most people ordinary touch or temperature is painful, a sign called allodynia.",
      },
      {
        question: "How common is pain after a stroke?",
        answer:
          "Pain of some kind after stroke is very common, mostly from stiff shoulders, spasticity, and altered movement. Central post-stroke pain specifically affects about 8% to 11% of survivors in studies, rising above 50% in those whose strokes caused sensory loss or involved the thalamus.",
      },
      {
        question: "Why did my pain start months after the stroke?",
        answer:
          "Central pain can begin at the time of a stroke or appear weeks or months later. A 2020 review also reported cases beginning more than a year later. These estimates describe when pain began among people who developed central pain.",
      },
      {
        question: "What treatments help central post-stroke pain?",
        answer:
          "Nerve-pain medications, described as partially effective: amitriptyline (the first drug shown to help), lamotrigine (44% responders in a 2001 trial), gabapentinoids (pregabalin missed its main endpoint in 2011 but improved sleep and anxiety), and SNRIs by extrapolation from other neuropathic pain. For refractory cases, repetitive transcranial magnetic stimulation and implanted motor cortex stimulation are used in specialist centers. Opioids are not recommended as ongoing treatment.",
      },
      {
        question: "Who should I see for pain after a stroke?",
        answer:
          "First the stroke team, to rule out a new event. Then a neurologist, physiatrist, or pain medicine physician with neuropathic pain experience. Bring three facts: where the pain is, where sensation changed, and when the pain started relative to the stroke. Those make the diagnosis.",
      },
    ],
    references: [
      {
        source: "Lancet Neurol / PubMed",
        title: "Klit, Finnerup & Jensen – Central post-stroke pain: clinical characteristics, pathophysiology, and management (2009)",
        url: "https://pubmed.ncbi.nlm.nih.gov/19679277/",
      },
      {
        source: "Adv Ther / PubMed",
        title:
          "Liampas et al. – Prevalence and management challenges in central post-stroke neuropathic pain: systematic review and meta-analysis (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32451951/",
      },
      {
        source: "Pain / PubMed",
        title: "Andersen et al. – Incidence of central post-stroke pain (1995)",
        url: "https://pubmed.ncbi.nlm.nih.gov/7659428/",
      },
      {
        source: "Brain / PubMed",
        title: "Sprenger et al. – Assessing the risk of central post-stroke pain of thalamic origin by lesion mapping (2012)",
        url: "https://pubmed.ncbi.nlm.nih.gov/22719000/",
      },
      {
        source: "Pain / PubMed",
        title: "Leijon & Boivie – Central post-stroke pain: a controlled trial of amitriptyline and carbamazepine (1989)",
        url: "https://pubmed.ncbi.nlm.nih.gov/2465530/",
      },
      {
        source: "Neurology / PubMed",
        title: "Vestergaard et al. – Lamotrigine for central poststroke pain: a randomized controlled trial (2001)",
        url: "https://pubmed.ncbi.nlm.nih.gov/11160953/",
      },
      {
        source: "Pain / PubMed",
        title: "Kim et al. – Safety and efficacy of pregabalin in patients with central post-stroke pain (2011)",
        url: "https://pubmed.ncbi.nlm.nih.gov/21316855/",
      },
      {
        source: "Lancet Neurol / PubMed",
        title: "Finnerup et al. – Pharmacotherapy for neuropathic pain in adults: systematic review and meta-analysis (NeuPSIG, 2015)",
        url: "https://pubmed.ncbi.nlm.nih.gov/25575710/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Stroke – patient information",
        url: "https://medlineplus.gov/stroke.html",
      },
    ],
    related: [
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The wider nerve-pain family this condition belongs to.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The pathway the stroke damages, and the descending controls it removes.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb: "Motor cortex and magnetic stimulation for refractory central pain.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The drug-class map, including the nerve-pain medicines used here.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "shoulder-pain",
    title: "Shoulder pain",
    seoTitle: "Shoulder Pain Causes and When to Get Help",
    description:
      "Learn about rotator cuff pain, frozen shoulder and urgent warning signs. Compare what trials found for cortisone shots and exercise therapy.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Most shoulder pain comes from the tendons and cushion under the bone at the top of the shoulder. Other causes include frozen shoulder, arthritis and nerves in the neck. It is rarely dangerous. A cortisone shot may help sooner, while exercise may help more later. Call 911 if shoulder pain comes with chest pressure or trouble breathing.",
    faqs: [
      {
        question: "What causes shoulder pain?",
        answer:
          "The most common cause is soreness in the rotator cuff tendons and the cushion next to them, called the bursa. It may be called impingement, bursitis or tendinopathy. Other causes are frozen shoulder, arthritis, a shoulder that slips out of place, and a nerve in the neck. Less often, the pain comes from the heart, a lung or the gallbladder.",
      },
      {
        question: "Is a cortisone shot or physical therapy better for shoulder pain?",
        answer:
          "A shot may help sooner, and exercise may help more later. In a trial of 200 people, the shot group was doing better at six weeks, and the exercise group was doing better from six months to a year. A larger trial found that several exercise sessions worked no better than one session of good advice. The choice may depend on how soon you need relief.",
      },
      {
        question: "How long does a cortisone shot last in the shoulder?",
        answer:
          "The benefit is clearest in the first weeks, then it fades. In one trial, the shot group was ahead at six weeks but behind the exercise group from six months. In another, a shot helped a little at eight weeks but not over a year. Repeated shots have risks, so ask your clinician how many are safe for you.",
      },
      {
        question: "Do I need an MRI for shoulder pain?",
        answer:
          "Usually not at first, unless you had an injury or have a warning sign. Scans often show changes that are not the cause of the pain. In one study, about 1 in 5 people had a full rotator cuff tear, and about two-thirds of those tears caused no symptoms. If you need a test, an X-ray is often the first one.",
      },
      {
        question: "What is a frozen shoulder?",
        answer:
          "The lining of the joint becomes thick and tight. The shoulder hurts, then gets stiff in every direction. It is more common in middle age and in people with diabetes, and it can last for months or years. It does not always go away completely by itself. A steroid shot into the joint can ease pain in the first weeks, and exercise can help with movement.",
      },
      {
        question: "When is shoulder pain serious?",
        answer:
          "Call 911 for shoulder pain with chest pressure, trouble breathing, sweating or nausea. Get emergency care after a fall if you cannot move your arm, your shoulder has changed shape, or your hand is numb, cold or pale. Get prompt care for a hot, swollen shoulder with fever, new severe pain in both shoulders, or night pain with weight loss or a history of cancer.",
      },
    ],
    references: [
      papers.shoulderOverlap.reference,
      {
        source: "Musculoskeletal Science and Practice / PubMed",
        title: "Versloot et al. – Effectiveness of a corticosteroid injection versus exercise therapy for shoulder pain in general practice (SIX-Shoulder Study): a randomized controlled trial (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/41534300/",
      },
      {
        source: "The Lancet / PMC",
        title: "Hopewell et al. – Progressive exercise compared with best practice advice, with or without corticosteroid injection, for rotator cuff disorders (GRASP) (2021)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8343092/",
      },
      {
        source: "JAMA Internal Medicine / PubMed",
        title: "Haas, Ibounig & Buchbinder – Management of Shoulder Pain in Primary Care: A Review (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42606850/",
      },
      {
        source: "Cochrane Database of Systematic Reviews",
        title: "Karjalainen et al. – Subacromial decompression surgery for rotator cuff disease (2019)",
        url: "https://pubmed.ncbi.nlm.nih.gov/30707445/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Beard et al. – Arthroscopic subacromial decompression for subacromial shoulder pain (CSAW): a multicentre, pragmatic, placebo-controlled randomised surgical trial (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29169668/",
      },
      {
        source: "Journal of the American College of Radiology / PubMed",
        title: "ACR Appropriateness Criteria: Shoulder Pain – Atraumatic (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/30392607/",
      },
      {
        source: "Journal of Orthopaedics / PMC",
        title: "Minagawa et al. – Prevalence of symptomatic and asymptomatic rotator cuff tears in the general population: from mass-screening in one village (2013)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3768248/",
      },
      {
        source: "Physiotherapy / PubMed",
        title: "Wong et al. – Natural history of frozen shoulder: fact or fiction? A systematic review (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27641499/",
      },
      {
        source: "NHS",
        title: "Shoulder pain – when to get urgent help",
        url: "https://www.nhs.uk/conditions/shoulder-pain/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Shoulder injuries and disorders – patient information",
        url: "https://medlineplus.gov/shoulderinjuriesanddisorders.html",
      },
      {
        source: "JAMA Network Open / PubMed",
        title: "Comparison of Treatments for Frozen Shoulder: A Systematic Review and Meta-analysis (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33326025/",
      },
    ],
    related: [
      {
        title: "Joint steroid injections",
        href: "/treatments/joint-steroid-injections",
        blurb: "What to ask about cortisone shots and how long relief may last.",
      },
      {
        title: "Neck pain",
        href: "/conditions/neck-pain",
        blurb: "The nerve-root pattern that can send pain into the shoulder and arm.",
      },
      {
        title: "Comparing your options",
        href: "/treatments/comparing-your-options",
        blurb: "Fast-but-short versus slow-but-durable, across the treatment map.",
      },
      {
        title: "Physical and behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "How graded exercise and advice rebuild a shoulder's tolerance for load.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb:
          "Why pain is not a simple readout of what a scan shows.",
      },
      {
        title: "Precision pain medicine",
        href: "/future-of-pain-medicine/precision-pain-medicine",
        blurb:
          "Matching treatment to the person rather than the average, where the field is heading.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "shingles-pain",
    title: "Shingles pain and postherpetic neuralgia",
    seoTitle: "Why Pain Can Last After Shingles",
    description:
      "Learn about early shingles treatment, lingering nerve pain called postherpetic neuralgia and the role of vaccination in prevention.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Shingles is a painful rash caused by the chickenpox virus reactivating in a single nerve, so it appears in one band on one side of the body. For most people the pain fades as the skin heals. When it lasts about three months or more, it is called postherpetic neuralgia – nerve pain that can be treated, and that vaccination largely prevents.",
    faqs: [
      {
        question: "How long does shingles pain last?",
        answer:
          "Most cases of shingles run their course in three to five weeks, and the pain usually fades as the rash heals. In some people it continues. Pain still present about three months after the rash began is called postherpetic neuralgia. For most people it lessens over time, though that can take months, and treatment can make that time more bearable.",
      },
      {
        question: "What is postherpetic neuralgia?",
        answer:
          "It is nerve pain that persists in the area of a shingles rash after the skin has healed. The virus injures the nerve it travels along, and the damaged nerve keeps sending pain signals. People describe burning, stabbing, or electric jolts, and skin so sensitive that clothing hurts. The older a person is when they get shingles, the more likely it is.",
      },
      {
        question: "Why do I need to see a doctor within three days of the rash?",
        answer:
          "Antiviral medicines can help the blisters clear faster and limit severe pain, and the CDC notes they are most effective within 72 hours of the first symptoms. Early treatment matters most for the attack itself; trials have not shown that it reliably prevents postherpetic neuralgia. Blisters on the face or near the eye need same-day care because they can damage vision.",
      },
      {
        question: "What helps postherpetic neuralgia?",
        answer:
          "Treatment uses nerve-pain medicines rather than ordinary painkillers. The 2025 international evidence review gives its strongest recommendation to tricyclic antidepressants, gabapentinoids, and serotonin-norepinephrine reuptake inhibitors, followed by treatments applied to the skin: lidocaine patches and capsaicin. Benefits are real but modest, and finding the right approach often takes adjustment with a clinician. Opioid pain medicines carry only a weak, third-line recommendation; if opioid use is becoming hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
      {
        question: "Does the shingles vaccine prevent postherpetic neuralgia?",
        answer:
          "Largely, yes. In pooled trial data from more than 16,000 adults aged 70 and older, the recombinant shingles vaccine was 91% effective against shingles and 89% effective against postherpetic neuralgia. The CDC recommends two doses, two to six months apart, for adults 50 and older and for adults 19 and older with weakened immune systems.",
      },
      {
        question: "Is shingles contagious?",
        answer:
          "You cannot catch shingles from someone else. But fluid from active shingles blisters can pass the varicella-zoster virus to a person who has never had chickenpox or the chickenpox vaccine, who would then develop chickenpox. The CDC advises covering the rash and avoiding contact with susceptible people until the blisters have dried and scabbed.",
      },
    ],
    references: [
      {
        source: "CDC",
        title: "Clinical Overview of Shingles (Herpes Zoster)",
        url: "https://www.cdc.gov/shingles/hcp/clinical-overview/index.html",
      },
      {
        source: "CDC",
        title: "Clinical Features of Shingles (Herpes Zoster)",
        url: "https://www.cdc.gov/shingles/hcp/clinical-signs/index.html",
      },
      {
        source: "CDC",
        title: "Shingles Vaccine Recommendations and Clinical Considerations",
        url: "https://www.cdc.gov/shingles/hcp/vaccine-considerations/index.html",
      },
      {
        source: "NIH / National Institute on Aging",
        title: "Shingles – symptoms, long-term pain, and treatment",
        url: "https://www.nia.nih.gov/health/shingles/shingles",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Johnson & Rice – Clinical practice: Postherpetic neuralgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/25317872/",
      },
      {
        source: "Pain / PubMed",
        title: "Forbes et al. – A systematic review and meta-analysis of risk factors for postherpetic neuralgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/26218719/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Chen et al. – Antiviral treatment for preventing postherpetic neuralgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/24500927/",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Cunningham et al. – Efficacy of the herpes zoster subunit vaccine in adults 70 years of age or older (ZOE-70)",
        url: "https://pubmed.ncbi.nlm.nih.gov/27626517/",
      },
      {
        source: "The Lancet Neurology / PubMed",
        title: "Soliman et al. – Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis (NeuPSIG, 2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40252663/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Derry et al. – Topical capsaicin (high concentration) for chronic neuropathic pain in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/28085183/",
      },
    ],
    related: [
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The wider family this pain belongs to, and why nerve pain is treated differently.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The drug-class map, including the nerve-pain medicines and topical treatments used here.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Lidocaine patches and capsaicin for a strip of post-shingles skin.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Why pain from an injured nerve behaves differently from pain from injured tissue.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb: "Non-invasive brain stimulation and the device approaches being refined for nerve pain.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "trigeminal-neuralgia",
    title: "Trigeminal neuralgia",
    seoTitle: "Facial Pain and Trigeminal Neuralgia",
    description:
      "Learn why a light touch can trigger electric-shock facial pain, how clinicians treat trigeminal neuralgia and when surgery is considered.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Trigeminal neuralgia causes sudden, shock-like attacks of severe pain on one side of the face, lasting seconds and set off by light touch, eating, or talking. In most cases a blood vessel is pressing on the trigeminal nerve. Ordinary painkillers rarely help, but specific anti-seizure medicines often do, and surgery is a standard option when they fail.",
    faqs: [
      {
        question: "What does trigeminal neuralgia feel like?",
        answer:
          "Most people describe a sudden electric shock or stabbing pain on one side of the face, usually in the cheek, teeth, gums, or jaw. Each attack typically lasts a few seconds, though it can last up to two minutes, and attacks may repeat many times a day. Some people also have a dull ache or burning between attacks.",
      },
      {
        question: "What triggers an attack?",
        answer:
          "Light touch and ordinary movements of the face: washing, shaving, applying makeup, brushing teeth, eating, drinking, talking, blowing the nose, or wind on the cheek. This is the hallmark of the condition – the trigger is something that should not hurt at all. Attacks rarely happen during sleep.",
      },
      {
        question: "What causes trigeminal neuralgia?",
        answer:
          "In the most common form, a blood vessel presses on the trigeminal nerve root near the brainstem, which is thought to wear away the nerve's insulating coat so that it misfires. About 15% of cases are secondary to another condition such as multiple sclerosis or a tumor. When no cause is found after a full workup, it is called idiopathic.",
      },
      {
        question: "Why don't normal painkillers work?",
        answer:
          "Because the pain comes from a misfiring nerve, not from inflamed or injured tissue. NINDS notes that common painkillers such as aspirin and ibuprofen, and opioid medicines, are not usually helpful. The medicines that help are anti-seizure drugs that calm overactive nerve fibers; guidelines name carbamazepine or oxcarbazepine as the first choice.",
      },
      {
        question: "Do I need an MRI?",
        answer:
          "The European Academy of Neurology guideline recommends an MRI for everyone with trigeminal neuralgia, because symptoms alone cannot rule out a secondary cause. A blood vessel touching the nerve on the scan does not by itself confirm the diagnosis; its main use is in deciding whether surgery to move the vessel is worth considering.",
      },
      {
        question: "Is surgery worth considering?",
        answer:
          "Guidelines recommend offering surgery when medicine does not control the pain or is poorly tolerated. Microvascular decompression, which moves the blood vessel off the nerve, has the best long-term record: in a series of 1,185 people, 70% were pain-free without medication ten years later. It is open surgery with uncommon but serious risks. Less invasive procedures exist; they cause some facial numbness and tend to last a few years.",
      },
    ],
    references: [
      {
        source: "NIH / NINDS",
        title: "Trigeminal neuralgia – symptoms, types, diagnosis, and treatment",
        url: "https://www.ninds.nih.gov/health-information/disorders/trigeminal-neuralgia",
      },
      {
        source: "European Journal of Neurology / PubMed",
        title: "Bendtsen et al. – European Academy of Neurology guideline on trigeminal neuralgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/30860637/",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Cruccu, Di Stefano & Truini – Trigeminal neuralgia (review)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32813951/",
      },
      {
        source: "Cephalalgia / PubMed",
        title: "Maarbjerg et al. – Trigeminal neuralgia: diagnosis and treatment",
        url: "https://pubmed.ncbi.nlm.nih.gov/28076964/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Wiffen et al. – Carbamazepine for chronic neuropathic pain and fibromyalgia in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/24719027/",
      },
      {
        source: "Clinical Pharmacology & Therapeutics / PubMed",
        title: "Phillips et al. – CPIC guideline for HLA genotype and use of carbamazepine and oxcarbazepine (2017 update)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29392710/",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Barker et al. – The long-term outcome of microvascular decompression for trigeminal neuralgia",
        url: "https://pubmed.ncbi.nlm.nih.gov/8598865/",
      },
    ],
    related: [
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The wider family of pain that comes from the nervous system itself.",
      },
      {
        title: "TMJ pain and jaw disorders (TMD)",
        href: "/conditions/tmj-disorders",
        blurb: "The far more common cause of jaw and face pain, and how it differs.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The drug-class map, and why nerve pain calls for different medicines.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Why pain from a misfiring nerve behaves differently from pain from injured tissue.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "The new drugs and devices moving through trials, each with its real status.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "tension-and-cluster-headache",
    title: "Tension-type and cluster headache",
    seoTitle: "Tension vs. Cluster Headaches and How to Tell Them Apart",
    description:
      "Compare headache location, timing and symptoms. Learn about treatments, medication overuse and warning signs that need attention.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Tension-type headache is a mild-to-moderate pressure on both sides of the head, the most common headache there is. Cluster headache is rare and excruciating: one-sided pain around the eye, in attacks of 15 minutes to three hours that return daily for weeks. They are treated very differently, so naming the headache correctly is the first step.",
    faqs: [
      {
        question: "What does a tension-type headache feel like?",
        answer:
          "Like constant pressure or a tight band around the head, usually on both sides and mild to moderate in strength. It can last from 30 minutes to seven days. Unlike migraine, it does not bring nausea, vomiting, or an aura, and it does not get worse with ordinary activity such as walking or climbing stairs.",
      },
      {
        question: "How is cluster headache different from migraine?",
        answer:
          "Cluster attacks are shorter, 15 minutes to three hours, strictly one-sided around the eye, and come with a red, watering eye or blocked nose on that side. People feel restless and agitated rather than wanting to lie still. Attacks arrive in runs, often at the same time each day or night, for weeks at a time, followed by months without any.",
      },
      {
        question: "Can taking painkillers too often cause headaches?",
        answer:
          "Yes. Regular or frequent use of pain relievers and migraine medicines can make headaches more frequent and turn occasional headaches into chronic ones. This is called medication-overuse headache and affects 1–2% of people each year. Treatment starts with education and cutting back on acute medicines, guided by a clinician; some people also need preventive treatment.",
      },
      {
        question: "What helps tension-type headache?",
        answer:
          "For occasional attacks, guidelines recommend simple pain relievers and anti-inflammatory medicines. For frequent or chronic headaches, the focus moves to prevention: amitriptyline is the first-choice medicine, and biofeedback, cognitive behavioral therapy, and relaxation training are recommended non-drug options. Guidelines say triptans, muscle relaxants, and opioids should not be used. If opioid use is becoming hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
      {
        question: "Why is oxygen used for cluster headache?",
        answer:
          "Because cluster attacks peak within minutes and tablets act too slowly. High-flow oxygen breathed through a mask at the start of an attack is one of three treatments with the American Headache Society's highest recommendation. In a randomized trial, people were pain-free at 15 minutes in 78% of attacks treated with oxygen, compared with 20% treated with air.",
      },
      {
        question: "When is a headache an emergency?",
        answer:
          "Seek care right away for a sudden, severe headache, especially with a stiff neck; a severe headache with fever; a first or worst headache with confusion, weakness, double vision, or loss of consciousness; a headache with numbness or weakness in the body, which could be a stroke; or a headache after a head injury or with convulsions.",
      },
    ],
    references: [
      {
        source: "NIH / NINDS",
        title: "Headache – types, warning signs, and treatment",
        url: "https://www.ninds.nih.gov/health-information/disorders/headache",
      },
      {
        source: "Nature Reviews Disease Primers / PubMed",
        title: "Ashina et al. – Tension-type headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/33767185/",
      },
      {
        source: "European Journal of Neurology / PubMed",
        title: "Bendtsen et al. – EFNS guideline on the treatment of tension-type headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/20482606/",
      },
      {
        source: "The Journal of Headache and Pain / PubMed",
        title: "Stovner et al. – The global prevalence of headache: an update",
        url: "https://pubmed.ncbi.nlm.nih.gov/35410119/",
      },
      {
        source: "The Lancet Neurology / PubMed",
        title: "Diener et al. – Pathophysiology, prevention, and treatment of medication overuse headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/31174999/",
      },
      {
        source: "Nature Reviews Disease Primers / PubMed",
        title: "May et al. – Cluster headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/29493566/",
      },
      {
        source: "Headache / PubMed",
        title: "Robbins et al. – Treatment of cluster headache: the American Headache Society evidence-based guidelines",
        url: "https://pubmed.ncbi.nlm.nih.gov/27432623/",
      },
      {
        source: "JAMA / PubMed",
        title: "Cohen, Burns & Goadsby – High-flow oxygen for treatment of cluster headache: a randomized trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/19996400/",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Goadsby et al. – Trial of galcanezumab in prevention of episodic cluster headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/31291515/",
      },
    ],
    related: [
      {
        title: "Migraine",
        href: "/conditions/migraine",
        blurb: "The third major primary headache, and the one with the most new treatments.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "What the everyday painkillers ask of the liver, kidneys, heart, and stomach when they are used often.",
      },
      {
        title: "CGRP therapies and headache medications",
        href: "/treatments/cgrp-and-headache-treatments",
        blurb:
          "Galcanezumab for episodic cluster, and the migraine CGRP drugs that do not carry a cluster indication.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "Relaxation, cognitive behavioral approaches, and what each delivers.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "Sensitization: how a pain system can turn its own volume up.",
      },
      {
        title: "Biologics & gene-targeted therapy",
        href: "/future-of-pain-medicine/biologics-and-gene-therapy",
        blurb: "The antibody drugs built for migraine, now being tested in cluster headache.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "knee-and-hip-osteoarthritis",
    title: "Knee and hip osteoarthritis",
    seoTitle: "Knee and Hip Osteoarthritis Treatment and Surgery Options",
    description:
      "Compare exercise, anti-inflammatory medicines and injections for knee and hip arthritis. Choose questions to ask about joint replacement.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Knee and hip osteoarthritis is a disease of the whole joint that causes pain, stiffness, and loss of function. Exercise, weight loss where relevant, and education are the foundation of treatment at every stage. Anti-inflammatory medicines and steroid injections add shorter-term relief, and joint replacement effectively relieves pain when the disease is advanced.",
    faqs: [
      {
        question: "Is exercise safe for an arthritic knee or hip?",
        answer:
          "Yes, and it is the treatment guidelines recommend most strongly. A 2024 Cochrane review of 139 trials found exercise probably improves pain, function, and quality of life in knee osteoarthritis, with no one type of exercise better than another. The average benefit is modest. A physical therapist can tailor a program to your joint.",
      },
      {
        question: "How long does a cortisone injection last for knee arthritis?",
        answer:
          "Weeks rather than months. A Cochrane review of 27 trials found a moderate benefit one to two weeks after a steroid injection, a small benefit at about three months, and no evidence of an effect at six months. Guidelines recommend them for knee and hip osteoarthritis as short-term relief, not as long-term control.",
      },
      {
        question: "Do glucosamine, PRP, or stem cell injections work?",
        answer:
          "The American College of Rheumatology recommends against all three. It strongly recommends against glucosamine because the most reliable trials show no important benefit over placebo, and strongly against platelet-rich plasma and stem cell injections for knee and hip osteoarthritis because the preparations are not standardized. It also recommends against hyaluronic acid injections.",
      },
      {
        question: "Does losing weight help knee osteoarthritis?",
        answer:
          "For people who are overweight, yes – it is strongly recommended. The guideline describes a dose-response: losing 5% or more of body weight can improve symptoms, and benefits continue to increase with larger losses. Weight loss works better when combined with an exercise program.",
      },
      {
        question: "When should I consider a knee or hip replacement?",
        answer:
          "When pain and loss of function remain significant despite a real trial of exercise, weight management, and medicines, and imaging shows advanced joint damage. In a randomized trial, knee replacement improved pain and function about twice as much as non-surgical care alone, with more serious adverse events. About 82% of total knee replacements last 25 years.",
      },
      {
        question: "Are opioids used for osteoarthritis?",
        answer:
          "Rarely. A major review advises avoiding them, and guidelines describe very modest benefit from long-term use against a high risk of harm and dependence. Tramadol carries a conditional recommendation; other opioids are conditionally recommended against and reserved for when alternatives have been exhausted. If opioid use is becoming hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
    ],
    references: [
      {
        source: "Arthritis & Rheumatology / PubMed",
        title: "Kolasinski et al. – 2019 American College of Rheumatology/Arthritis Foundation guideline for the management of osteoarthritis of the hand, hip, and knee",
        url: "https://pubmed.ncbi.nlm.nih.gov/31908163/",
      },
      {
        source: "JAMA / PubMed",
        title: "Katz, Arant & Loeser – Diagnosis and treatment of hip and knee osteoarthritis: a review",
        url: "https://pubmed.ncbi.nlm.nih.gov/33560326/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Lawford et al. – Exercise for osteoarthritis of the knee (2024)",
        url: "https://pubmed.ncbi.nlm.nih.gov/39625083/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Jüni et al. – Intra-articular corticosteroid for knee osteoarthritis",
        url: "https://pubmed.ncbi.nlm.nih.gov/26490760/",
      },
      {
        source: "New England Journal of Medicine / PubMed",
        title: "Skou et al. – A randomized, controlled trial of total knee replacement",
        url: "https://pubmed.ncbi.nlm.nih.gov/26488691/",
      },
      {
        source: "The Lancet / PubMed",
        title: "Evans et al. – How long does a knee replacement last? A systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/30782341/",
      },
    ],
    related: [
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "The wider picture: osteoarthritis and inflammatory arthritis, and how to tell them apart.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "Why movement is treatment for a painful joint, and what a good program looks like.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "What long-term anti-inflammatories ask of the stomach, kidneys, and heart.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Diclofenac gel for the knee; why the same gel is not first-line for the hip.",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        href: "/treatments/nerve-blocks-and-rfa",
        blurb: "Genicular radiofrequency when the target is the small nerves around a painful knee.",
      },
      {
        title: "Joint steroid injections",
        href: "/treatments/joint-steroid-injections",
        blurb: "Cortisone into the knee: weeks of relief, not a cartilage rebuild.",
      },
      {
        title: "Central sensitization",
        href: "/understanding-pain/central-sensitization",
        blurb: "Why the same X-ray can come with very different amounts of pain.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "The knee osteoarthritis treatments now in trials, each with its real status.",
      },
      {
        title: "Knee osteoarthritis research",
        href: "/research-observatory/knee-osteoarthritis",
        blurb: "See how two trials measured knee pain at different times.",
      },
    ],
  },
];
