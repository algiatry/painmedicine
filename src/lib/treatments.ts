import { alleviatePoster, kidneyReferences, kidneyStudies, liverReferences, liverStudies, vxSurgery } from "./medicationEvidence";
import { papers, sedativeWarning } from "./figureSources";
import { migraineStudies, migraineReferences } from "./migraineStudies";
import type { Article } from "./understanding";

/**
 * "Pain Treatments Today" spoke pages under the /treatments hub.
 *
 * Same model as the understanding/future modules: EDUCATIONAL pages built
 * from cited primary sources (NIDA, FDA, DEA, CDC, peer-reviewed
 * literature). They describe what a treatment is and what the evidence
 * says; they make no individualized recommendation, give no dosing, and
 * include no "how to obtain" framing. Ship as `status: "sourced"` with the
 * honest byline. Substances with opioid-receptor activity must keep the
 * SAMHSA helpline inline in their body component (see CONTENT-TEMPLATE.md).
 */

const HUB = "treatments" as const;

export const TREATMENT_ARTICLES: Article[] = [
  {
    hub: HUB,
    slug: "kratom",
    title: "Kratom",
    seoTitle: "Kratom for Pain Relief and Its Risks",
    description:
      "Review the evidence for kratom and pain, how mitragynine affects opioid receptors and what to know about dependence, contamination and 7-OH.",
    status: "sourced",
    lastUpdated: "2026-12-10",
    answer:
      "Kratom is a Southeast Asian tree whose leaves contain mitragynine, a compound that acts on the same opioid receptors as prescription painkillers, though not in the same way. Roughly 1.7 million Americans use it each year, many for pain. It is not FDA-approved, the products are largely unregulated, and the evidence for pain relief, while real, is early and thin.",
    faqs: [
      {
        question: "Is kratom an opioid?",
        answer:
          "Not botanically – the kratom tree is in the coffee family. But its main active compound, mitragynine, is a partial agonist at mu-opioid receptors, the same receptors morphine acts on. Scientists often call it an “atypical opioid”: opioid-receptor activity is central to how it works, which is also why dependence and withdrawal are real risks.",
      },
      {
        question: "Does kratom work for chronic pain?",
        answer:
          "Nobody knows yet with the kind of evidence pain medicine relies on. Millions of users report relief in surveys, and one small placebo-controlled trial found kratom significantly increased pain tolerance. But no large randomized trial has ever tested kratom in people with chronic pain, so its true benefit, and how it compares to proven treatments, remains unmeasured.",
      },
      {
        question: "Is kratom legal in the United States?",
        answer:
          "Leaf kratom is not a federally controlled substance, but it is not FDA-approved for any use, and a handful of states ban it while others regulate it under Kratom Consumer Protection Acts. The concentrated-7-OH corner of the market is now different: on December 9, 2026, the DEA placed 7-hydroxymitragynine and a related compound, mitragynine pseudoindoxyl, into Schedule I whenever either is present above a set threshold, alongside two other synthetic relatives, MGM-15 and MGM-16, which remain in Schedule I from their original August 26, 2026 placement. None of this touches the traditional leaf.",
      },
      {
        question: "Is kratom addictive?",
        answer:
          "It can be. Regular use can produce physical dependence, and stopping can cause an opioid-like withdrawal – irritability, muscle aches, insomnia, runny nose, low mood. Risk appears higher with frequent use and with concentrated extracts. If stopping feels hard, treatment approaches used for opioid dependence can help; the SAMHSA helpline (1-800-662-4357) is a free, confidential place to start.",
      },
      {
        question: "What is 7-OH, and why is it treated differently?",
        answer:
          "7-hydroxymitragynine (7-OH) is a minor alkaloid in kratom leaf – present only in traces, but far more potent at opioid receptors than mitragynine. Manufacturers began selling concentrated or synthetic 7-OH tablets that the FDA says are “not kratom” but effectively novel opioid products, and the DEA moved against them through 2026. On December 9, 2026 it issued a temporary order placing 7-OH and mitragynine pseudoindoxyl into Schedule I whenever either substance, or their combined amount, is present above roughly 1 mg per gram (or per mL for liquids), or when the mitragynine-to-7-OH ratio falls below 100 to 1. A companion order keeps two synthetic relatives, MGM-15 and MGM-16, in Schedule I as well.",
      },
      {
        question: "Can I use kratom alongside my pain medications?",
        answer:
          "Talk with your physician before combining kratom with anything, and tell them if you already use it. Kratom is processed by the same liver enzymes as many common drugs, and nearly all kratom-involved deaths involved other substances, most often opioids or sedatives. It also matters before surgery or anesthesia. This is a conversation worth having openly; a good clinician will not dismiss it.",
      },
    ],
    references: [
      {
        source: "NIH / NIDA",
        title: "Kratom – research topic overview",
        url: "https://nida.nih.gov/research-topics/kratom",
      },
      {
        source: "FDA",
        title: "FDA and Kratom",
        url: "https://www.fda.gov/news-events/public-health-focus/fda-and-kratom",
      },
      {
        source: "FDA",
        title: "Hiding in Plain Sight: 7-OH Products",
        url: "https://www.fda.gov/news-events/public-health-focus/hiding-plain-sight-7-oh-products",
      },
      {
        source: "DEA",
        title:
          "DEA to Temporarily Schedule 7-OH and Related Substances to Protect Public Safety (July 1, 2026)",
        url: "https://www.dea.gov/press-releases/2026/07/01/dea-temporarily-schedule-7-oh-and-related-substances-protect-public",
      },
      {
        source: "Federal Register",
        title:
          "Temporary Placement of 7-Hydroxymitragynine Above a Specified Threshold in Schedule I (notice of intent, July 6, 2026)",
        url: "https://www.federalregister.gov/documents/2026/07/06/2026-13580/schedules-of-controlled-substance-temporary-placement-of-7-hydroxymitragynine-above-a-specified",
      },
      {
        source: "Federal Register",
        title:
          "Temporary Placement of Mitragynine Pseudoindoxyl, MGM-15, and MGM-16 in Schedule I (temporary order, effective August 26, 2026)",
        url: "https://www.federalregister.gov/documents/2026/08/26/2026-17429/schedules-of-controlled-substances-temporary-placement-of-mitragynine-pseudoindoxyl-mgm-15-and",
      },
      {
        source: "Federal Register",
        title:
          "Temporary Placement of 7-Hydroxymitragynine and Mitragynine Pseudoindoxyl Above a Specified Threshold in Schedule I (revised notice of intent, withdrawing the July 2026 7-OH notice; October 14, 2026)",
        url: "https://www.federalregister.gov/documents/2026/10/14/2026-20943/schedules-of-controlled-substances-temporary-placement-of-7--hydroxymitragynine-and-mitragynine",
      },
      {
        source: "Federal Register",
        title:
          "Temporary Placement of 7-Hydroxymitragynine and Mitragynine Pseudoindoxyl Above a Specified Threshold in Schedule I (temporary scheduling order, effective December 9, 2026)",
        url: "https://www.federalregister.gov/documents/2026/12/09/2026-24914/schedules-of-controlled-substances-temporary-placement-of-7-hydroxymitragynine-and-mitragynine",
      },
      {
        source: "Federal Register",
        title:
          "Temporary Placement of MGM-15 and MGM-16 in Schedule I (temporary scheduling order continuing the August 26, 2026 placement; December 9, 2026)",
        url: "https://www.federalregister.gov/documents/2026/12/09/2026-24915/schedules-of-controlled-substances-temporary-placement-of-mgm-15-and-mgm-16-in-schedule-i",
      },
      {
        source: "Yale Journal of Biology and Medicine",
        title:
          "Vicknasingam et al. – Kratom and Pain Tolerance: A Randomized, Placebo-Controlled, Double-Blind Study (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32607084/",
      },
      {
        source: "CDC MMWR",
        title: "Increases in Kratom-Related Reports to Poison Centers",
        url: "https://www.cdc.gov/mmwr/volumes/75/wr/mm7511a1.htm",
      },
      {
        source: "Frontiers in Pharmacology",
        title:
          "Kratom safety and toxicology in the public health context: research needs to better inform regulation (2024)",
        url: "https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2024.1403140/full",
      },
    ],
    related: [
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb:
          "The regulated route to new non-opioid relief – every notable candidate by phase.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb:
          "The receptors and pathways any analgesic, plant or pharmaceutical, has to work through.",
      },
      {
        title: "Cannabis and cannabinoids for pain",
        href: "/treatments/cannabis-and-cannabinoids",
        blurb: "The other widely used plant product: what the trials show, and what they don't.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "pain-management-without-opioids",
    title: "Chronic Pain Management Without Opioids: Options by Condition",
    seoTitle: "Pain Management Without Opioids",
    description: "Compare nonopioid options for knee arthritis, back pain and diabetic nerve pain. Learn what trials found, which risks to check and how to track relief.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer: "Many adults can manage chronic pain with a combination of movement, physical therapy, behavioral skills and nonopioid medicines. The right options depend on the cause and your health history. If you already take an opioid, talk with your prescriber before making changes.",
    faqs: [
      { question: "Can I manage chronic pain without medication?", answer: "Some people can. Exercise tailored to your abilities and cognitive behavioral therapy can help with some types of chronic pain. Ask which options fit your condition and daily goals." },
      { question: "Is there one best alternative to opioids?", answer: "No. A topical anti-inflammatory may help knee osteoarthritis, while painful diabetic neuropathy may respond to a different class of medicine. Benefits and risks vary." },
      { question: "Should I stop my opioid when I start another treatment?", answer: "Do not stop suddenly or adjust the dose yourself. Review benefits, risks and possible interactions with your prescriber. If a reduction is appropriate, plan it together." },
    ],
    references: [
      { source: "CDC", title: "Clinical practice guideline for prescribing opioids for pain, 2022", url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
      { source: "PubMed", title: "Krebs et al. – Effect of opioid vs nonopioid medications on pain-related function (SPACE trial)", url: "https://pubmed.ncbi.nlm.nih.gov/29509867/" },
      { source: "NICE", title: "Osteoarthritis: exercise and topical anti-inflammatory treatment", url: "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations" },
      { source: "NICE", title: "Low back pain and sciatica in over 16s", url: "https://www.nice.org.uk/guidance/ng59/chapter/Recommendations" },
      { source: "NICE", title: "Neuropathic pain in adults: pharmacological management", url: "https://www.nice.org.uk/guidance/cg173/chapter/Recommendations" },
      { source: "FDA", title: "Gabapentin and pregabalin: serious breathing problems", url: "https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication" },
      { source: "USA.gov", title: "Find substance use treatment", url: "https://www.usa.gov/substance-abuse" },
    ],
    related: [
      { title: "Comparing options", href: "/treatments/comparing-your-options", blurb: "Compare benefits, risks and the strength of the evidence." },
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Explore how exercise and other treatments can support movement." },
      { title: "Types of pain medication", href: "/treatments/medications-for-pain", blurb: "Compare medication classes and their risks." },
    ],
  },
  {
    hub: HUB,
    slug: "medications-for-pain",
    title: "Types of pain medication",
    seoTitle: "Pain Relievers Explained | Types, Uses and Side Effects",
    description:
      "Look up a medicine. Compare eight groups of pain relievers, what they treat, common risks and which ingredients to check before combining products.",
    status: "sourced",
    lastUpdated: "2026-12-23",
    answer:
      "Pain relievers, also called analgesics, work in different ways. Ibuprofen can ease pain and reduce inflammation. Gabapentin can help with some kinds of nerve pain. To compare your options, start with the cause of your pain, the active ingredient on the label and the medicines you already take.",
    faqs: [
      {
        question: "What are pain medications?",
        answer:
          "Pain medications, or analgesics, can reduce pain by changing inflammation or the way the nervous system handles pain signals. Examples include over-the-counter products such as acetaminophen and ibuprofen and prescription medicines such as duloxetine. Availability varies by product, strength and country.",
      },
      {
        question: "What are the different types of pain relievers?",
        answer:
          "Examples include acetaminophen, NSAIDs such as ibuprofen and naproxen, certain antidepressants and anticonvulsants, muscle relaxants, opioids and selective sodium channel blockers. Some medicines come in topical forms such as gels or patches. Check the active ingredient even when the packaging looks different.",
      },
      {
        question: "What is a good pain reliever?",
        answer:
          "The choice depends on the cause of pain, other medicines, health conditions and your goals. For example, pain from an inflamed joint and pain from an injured nerve can respond to different medicines. Ask what improvement to expect in a daily activity, which risks matter to you and when to reassess.",
      },
      {
        question: "Which pain reliever is right for you?",
        answer:
          "A clinician or pharmacist can review the type of pain, your other treatments and health risks such as kidney or liver disease, heart problems and previous stomach bleeding. Bring the labels of prescription and over-the-counter products, including cold remedies and sleep aids.",
      },
      {
        question: "What is the strongest painkiller?",
        answer:
          "There is no single painkiller that works best for every cause of pain. A medicine that helps an inflamed joint may do little for pain after shingles. Ask which medicine fits the cause, how it could affect your daily activities and what risks come with it.",
      },
      {
        question: "Why was I prescribed an antidepressant or a seizure medication for pain?",
        answer:
          "Some medicines have more than one use. Duloxetine and amitriptyline can change how the nervous system processes pain. Gabapentin and pregabalin can reduce nerve signaling. A prescription for nerve pain does not mean you have depression or epilepsy.",
      },
    ],
    references: [
      papers.alphaDelta.reference,
      papers.descendingControl.reference,
      papers.paracetamol.reference,
      {
        source: "JAMA / PubMed",
        title:
          "Friedman et al. – Naproxen With Cyclobenzaprine, Oxycodone/Acetaminophen, or Placebo for Treating Acute Low Back Pain: A Randomized Clinical Trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/26501533/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Pain relievers – patient information",
        url: "https://medlineplus.gov/painrelievers.html",
      },
      {
        source: "NIH / MedlinePlus Medical Encyclopedia",
        title: "Over-the-counter pain relievers",
        url: "https://medlineplus.gov/ency/article/002123.htm",
      },
      {
        source: "FDA Consumer Update",
        title: "Don't Double Up on Acetaminophen",
        url: "https://www.fda.gov/consumers/consumer-updates/dont-double-acetaminophen",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title:
          "Qaseem et al. – Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
      },
      {
        source: "NCBI StatPearls",
        title: "Nonsteroidal Anti-Inflammatory Drugs (NSAIDs)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK547742/",
      },
      {
        source: "NCBI StatPearls",
        title: "Acetaminophen",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK482369/",
      },
      {
        source: "Lancet Neurology / PMC",
        title:
          "Finnerup et al. – Pharmacotherapy for neuropathic pain in adults: systematic review, meta-analysis and updated NeuPSIG recommendations",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493167/",
      },
      {
        source: "CDC MMWR",
        title:
          "CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022",
        url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm",
      },
      {
        source: "FDA",
        title:
          "FDA Approves Novel Non-Opioid Treatment for Moderate to Severe Acute Pain (suzetrigine, January 2025)",
        url: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain",
      },
    ],
    related: [
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "The mechanism map this whole page is built on – know your type, know your options.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb:
          "Every notable non-opioid drug and device in development, by phase.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb:
          "Liver, kidneys, heart, and gut – the health-history half of choosing a pain reliever.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb:
          "Where medications sit in the guideline playbook for the world's most common pain.",
      },
      {
        title: "CGRP therapies and headache medications",
        href: "/treatments/cgrp-and-headache-treatments",
        blurb:
          "The migraine-specific corner: antibodies, gepants, triptans, and Botox.",
      },
      {
        title: "Antidepressants and anticonvulsants for pain",
        href: "/treatments/antidepressants-and-anticonvulsants",
        blurb:
          "Gabapentin, pregabalin, duloxetine, and the tricyclics in depth.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Lidocaine, capsaicin, and diclofenac gel when the pain is in one findable place.",
      },
      {
        title: "Muscle relaxants for pain",
        href: "/treatments/muscle-relaxants-for-pain",
        blurb: "Short-term for spasm, mostly sedation, not a maintenance plan.",
      },
      {
        title: "Acetaminophen and NSAIDs",
        href: "/treatments/acetaminophen-and-nsaids",
        blurb: "The everyday two: central versus tissue, and the stacking trap.",
      },
      {
        title: "Ketamine for pain",
        href: "/treatments/ketamine",
        blurb: "Questions about evidence, monitoring and infusion risks.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "interventional-procedures",
    title: "What is interventional pain medicine?",
    seoTitle: "Interventional Pain Medicine and Common Procedures",
    description:
      "What does an interventional pain specialist do? Compare injections, nerve blocks, ablation and stimulators, and prepare questions about risks and recovery.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Interventional pain medicine uses procedures to investigate a possible source of pain or relieve symptoms. Examples include injections, nerve blocks, radiofrequency ablation and implanted stimulators. The expected benefit, risks and recovery depend on the diagnosis and the procedure.",
    faqs: [
      {
        question: "What are interventional pain procedures?",
        answer:
          "A clinician may use an injection, a temporary nerve block, radiofrequency ablation or an implanted device to investigate or treat pain. Many procedures use imaging to guide placement. Ask which structure the clinician plans to target and how the result could change your treatment plan.",
      },
      {
        question: "Do epidural steroid injections work?",
        answer:
          "Some people with pain that travels down the leg from an irritated nerve root, such as sciatica, get modest short-term relief. The benefit often fades over weeks to months. Evidence for back pain alone is limited. Ask how an injection might help you work toward a specific goal, such as walking farther.",
      },
      {
        question: "What is radiofrequency ablation and how long does it last?",
        answer:
          "Radiofrequency ablation uses heat to interrupt signals from selected nerves. For suspected facet joint pain, a clinician may first use temporary numbing blocks to help predict whether ablation could help. Some people experience relief for months, while others get little benefit. Pain can return as nerves recover.",
      },
      {
        question: "What is a spinal cord stimulator and who is it for?",
        answer:
          "An implanted device that delivers electrical pulses to the spinal cord, changing how pain signals are processed. Candidates are people with persistent nerve-related pain – painful diabetic neuropathy, complex regional pain syndrome, and pain persisting after spine surgery are the territories with the strongest trial evidence. Its most patient-friendly feature is unique in medicine: a temporary externally-worn trial lets you test-drive the therapy for about a week before deciding on the implant. Newer variants (high-frequency, closed-loop, and dorsal-root-ganglion stimulation) have strong randomized-trial results.",
      },
      {
        question: "What percentage of people get relief from a spinal cord stimulator, and does it wear off?",
        answer:
          "A temporary trial can show whether stimulation helps you in daily life. Studies often define success as at least 50% pain relief. Results vary by condition and device, and benefits can fade over time. Ask when to reassess the device if relief changes.",
      },
      {
        question: "Are procedures a substitute for physical therapy?",
        answer:
          "Procedures and rehabilitation have different goals. Temporary relief may help someone participate in therapy, but results vary. Ask which activities are safe during recovery and how the care team will check whether function improves.",
      },
    ],
    references: [
      {
        source: "NCBI Bookshelf",
        title: "Lumbar Epidural Steroid Injection",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK470189/",
      },
      {
        source: "PubMed",
        title: "Evidence-based consensus guidelines on patient selection and trial stimulation for spinal cord stimulation therapy for chronic non-cancer pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/37001888/",
      },
      {
        source: "Cleveland Clinic",
        title: "Radiofrequency Ablation (RFA)",
        url: "https://my.clevelandclinic.org/health/treatments/17411-radiofrequency-ablation",
      },
      {
        source: "PubMed",
        title: "ECAP-controlled closed-loop versus open-loop SCS for the treatment of chronic pain: 36-month results of the EVOKE blinded randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/37640452/",
      },
      {
        source: "Ann Intern Med / PubMed",
        title:
          "Chou et al. – Epidural corticosteroid injections for radiculopathy and spinal stenosis: a systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/26302454/",
      },
      {
        source: "NCBI StatPearls",
        title: "Radiofrequency Ablation",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK482387/",
      },
      {
        source: "NCBI StatPearls",
        title: "Spinal Cord Stimulator Implant",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK555994/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Kemler et al. – Spinal cord stimulation in patients with chronic reflex sympathetic dystrophy",
        url: "https://pubmed.ncbi.nlm.nih.gov/10965008/",
      },
      {
        source: "JAMA Neurology / PubMed",
        title:
          "Petersen et al. – Effect of high-frequency (10-kHz) spinal cord stimulation in patients with painful diabetic neuropathy: a randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/33818600/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Deer et al. – Dorsal root ganglion stimulation yielded higher treatment success rate for complex regional pain syndrome and causalgia (ACCURATE trial)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28030470/",
      },
      {
        source: "Neuromodulation / PubMed",
        title:
          "Aldehri et al. – Burst vs Tonic Spinal Cord Stimulation for Chronic Neuropathic Pain: A Systematic Review and Meta-Analysis (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42742508/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Non-drug pain management – patient information",
        url: "https://medlineplus.gov/nondrugpainmanagement.html",
      },
    ],
    related: [
      {
        title: "Spinal cord stimulation",
        href: "/treatments/spinal-cord-stimulation",
        blurb:
          "The implanted stimulator in depth: the test-first trial, success rates, and the newer devices.",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        href: "/treatments/nerve-blocks-and-rfa",
        blurb:
          "The two-step facet pathway, what MINT found, and why NICE still considers denervation after a positive block.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "The most common interventional shot, and why it is not the same as a facet block.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "Closed-loop stimulation and where the device frontier goes next.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb:
          "Where injections and ablation sit in the guideline playbook for the back.",
      },
      {
        title: "Complex regional pain syndrome",
        href: "/conditions/crps",
        blurb:
          "The condition where stimulation earned its randomized-trial reputation.",
      },
      {
        title: "Ketamine for pain",
        href: "/treatments/ketamine",
        blurb: "Questions about evidence, monitoring and infusion risks.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "spinal-cord-stimulation",
    title: "Spinal cord stimulation",
    seoTitle: "Spinal Cord Stimulators for Pain Relief and Their Risks",
    description:
      "Learn who may benefit from spinal cord stimulation, what happens during a trial and how to interpret success rates and device risks.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "A spinal cord stimulator is a small implanted device that delivers mild electrical pulses to the spinal cord, changing how pain signals are processed before they reach the brain. Its most distinctive feature is unusual in medicine: before anything is implanted, you wear a temporary trial for about a week to test whether it helps you.",
    answerFirst: [{
      id: "who-and-evidence",
      question: "Who has been studied in spinal cord stimulation trials?",
      answer: "Researchers have studied spinal cord stimulation in people with painful diabetic neuropathy and complex regional pain syndrome. Results for one condition do not predict how much relief someone with a different diagnosis will get. The type of stimulation and the comparison treatment matter too.",
      requiredQualifiers: ["do not predict", "comparison treatment"],
    }],
    studyTable: {
      kind: "studies",
      id: "stimulation-studies",
      caption: "Two randomized studies of spinal cord stimulation",
      rows: [
        { topic: "Painful diabetic neuropathy", measure: "High-frequency stimulation plus medical management compared with medical management alone.", limit: "This was a study of a specific device approach and diagnosis.", source: "https://pubmed.ncbi.nlm.nih.gov/33818600/" },
        { topic: "Complex regional pain syndrome", measure: "Stimulation plus physical therapy compared with physical therapy alone.", limit: "The comparison treatment differed from the diabetic neuropathy study.", source: "https://pubmed.ncbi.nlm.nih.gov/10965008/" },
      ],
    },
    faqs: [
      {
        question: "What is a spinal cord stimulator and how does it work?",
        answer:
          "It is an implanted device with two parts: thin leads placed in the space just outside the spinal cord, and a small battery-powered pulse generator under the skin. The leads deliver gentle electrical pulses that change how pain signals travel up the cord, so less pain reaches the brain. It does not fix the original problem; it turns down the volume on a pain signal that has not switched off on its own.",
      },
      {
        question: "Who is a spinal cord stimulator for?",
        answer:
          "It is for people with persistent nerve-related pain that medication and other measures have not controlled. The conditions with the strongest trial evidence are painful diabetic neuropathy, complex regional pain syndrome, and pain that continues after spine surgery. It is a later step, not a first one, and a careful evaluation, usually including a psychological assessment, comes before the trial.",
      },
      {
        question: "What is the trial, and why does it come first?",
        answer:
          "A temporary trial lets you assess pain and everyday activities while using the stimulator. A reduction in pain of at least 50% is a common goal. Discuss function, side effects, risks and personal goals before deciding whether to proceed.",
      },
      {
        question: "What is the success rate of a spinal cord stimulator, and does it wear off?",
        answer:
          "Success rates depend on the condition, device, outcome measured and length of follow-up. Some people lose benefit over time. A helpful trial cannot predict exactly how long relief will last.",
      },
      {
        question: "What are the newer types: high-frequency, burst, DRG, and closed-loop?",
        answer:
          "Conventional stimulation replaces pain with a tingling sensation. Newer approaches aim to do better. High-frequency (10 kHz) and burst stimulation relieve pain without the tingling. Dorsal root ganglion stimulation targets a specific nerve cluster and has strong trial results in complex regional pain syndrome. Closed-loop systems read the spinal cord's own response and adjust every pulse in real time; in a blinded randomized trial they beat older open-loop devices, with the advantage holding out to three years.",
      },
      {
        question: "What are the risks?",
        answer:
          "Because it is a surgical implant, the main risks are infection, bleeding, and leads that shift out of position and need revision; these are usually manageable but sometimes mean another procedure. Hardware can fail, and some people simply stop getting enough benefit and choose removal. The device also affects whether and how you can have an MRI later, so the type implanted and its labeling matter. Your team weighs all of this against how much the trial helped.",
      },
    ],
    references: [
      {
        source: "PubMed",
        title: "Evidence-based consensus guidelines on patient selection and trial stimulation for spinal cord stimulation therapy for chronic non-cancer pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/37001888/",
      },
      {
        source: "NCBI StatPearls",
        title: "Spinal Cord Stimulator Implant",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK555994/",
      },
      {
        source: "JAMA Neurology / PubMed",
        title:
          "Petersen et al. – Effect of high-frequency (10-kHz) spinal cord stimulation in patients with painful diabetic neuropathy: a randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/33818600/",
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
          "Deer et al. – Dorsal root ganglion stimulation yielded higher treatment success rate for complex regional pain syndrome and causalgia (ACCURATE trial)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28030470/",
      },
      {
        source: "Lancet Neurology / PubMed",
        title:
          "Mekhail et al. – Long-term safety and efficacy of closed-loop spinal cord stimulation to treat chronic back and leg pain (Evoke): a double-blind, randomised, controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/31870766/",
      },
      {
        source: "Reg Anesth Pain Med / PubMed",
        title:
          "ECAP-controlled closed-loop versus open-loop SCS for the treatment of chronic pain: 36-month results of the EVOKE blinded randomized clinical trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/37640452/",
      },
      {
        source: "Neuromodulation / PubMed",
        title:
          "Aldehri et al. – Burst vs Tonic Spinal Cord Stimulation for Chronic Neuropathic Pain: A Systematic Review and Meta-Analysis (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42742508/",
      },
    ],
    related: [
      {
        title: "Complex regional pain syndrome",
        href: "/conditions/crps",
        blurb:
          "The condition where stimulation earned its randomized-trial reputation.",
      },
      {
        title: "Diabetic neuropathy",
        href: "/conditions/diabetic-neuropathy",
        blurb:
          "Where a high-frequency stimulation trial showed large, lasting relief.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb:
          "The wider family of image-guided procedures this sits at the far end of.",
      },
      {
        title: "Next-generation neuromodulation",
        href: "/future-of-pain-medicine/neuromodulation",
        blurb:
          "Closed-loop and non-invasive stimulation, and where the device frontier goes next.",
      },
      {
        title: "Pain Research Observatory",
        href: "/research-observatory",
        blurb: "Browse dated research updates, trial stages and original sources.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "physical-and-behavioral-therapies",
    title: "Physical & behavioral therapies",
    seoTitle: "Physical Therapy and Behavioral Care for Pain",
    description:
      "See how physical therapy, CBT, mindfulness and activity pacing fit into chronic pain care and what clinical trials have found.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Physical and behavioral therapies are the active half of pain medicine – graded movement that rebuilds the body's capacity, and brain-targeted approaches like CBT and mindfulness that turn down the pain system's amplification. Their effects are modest on average but durable, side-effect-free, and compounding, which is why they hold the strongest recommendations in most chronic pain guidelines.",
    faqs: [
      {
        question: "How can exercise reduce pain when moving is what hurts?",
        answer:
          "Because in most chronic pain, hurt does not equal harm, and movement treats the pain system itself. Exercise triggers the body's own pain-dampening chemistry, gradual loading rebuilds the strength that protects joints and spine, and each safe repetition teaches a sensitized nervous system that movement is not a threat, unwinding the fear-avoidance cycle that keeps pain loud. The craft is in the dose: started below the flare threshold and progressed gradually, movement is treatment; started with an ambush, it is a setback.",
      },
      {
        question: "Why would I see a psychologist for pain? My pain isn't in my head.",
        answer:
          "Correct, and that is not what the referral means. Pain-processing and emotion-processing circuits overlap in the brain, so therapies that work those circuits can genuinely turn pain's volume down. Across dozens of randomized trials, cognitive behavioral therapy produces reliable, usually modest reductions in pain and disability, by changing how the nervous system handles the signal, not by talking you out of a real experience. Seeing a pain psychologist is using every lever on real biology.",
      },
      {
        question: "What is pacing, and why do I crash after every good day?",
        answer:
          "The crash has a name: the boom-bust cycle. On a good day you do everything, the sensitized system flares, and the next days are lost to recovery – teaching the nervous system that activity is dangerous. Pacing replaces it: find the amount you can do even on a bad day, do that amount consistently, and increase by plan rather than by how you feel. Progress by schedule, not by symptoms. It feels slower and compounds much faster than the sawtooth it replaces.",
      },
      {
        question: "Does mindfulness help pain?",
        answer:
          "In good trials, yes – modestly. In a randomized trial for chronic low back pain, mindfulness-based stress reduction improved pain and function more than usual care and performed on par with cognitive behavioral therapy, with gains persisting at one year. Mindfulness does not make pain vanish; it changes the relationship between the signal and the suffering, and it trains the attention and threat systems that set pain's volume. As one tool in an active plan, it earns its place.",
      },
      {
        question: "What should good physical therapy for chronic pain look like?",
        answer:
          "Active, graded, and yours. A good program is built around things you do – progressive exercise, movement retraining, a home plan that advances, with passive treatments like heat or massage in supporting roles at most. It starts where you are, progresses by plan, treats flares as information rather than failure, and has a graduation goal: you, running your own program. Passive-only care that never changes and never ends is the pattern to walk away from.",
      },
    ],
    references: [
      {
        source: "Mersey Care NHS Foundation Trust",
        title: "Pacing",
        url: "https://www.merseycare.nhs.uk/chronic-pain/pacing",
      },
      {
        source: "PubMed",
        title: "Effectiveness of Pacing as a Learned Strategy for People With Chronic Pain: A Systematic Review",
        url: "https://pubmed.ncbi.nlm.nih.gov/31120836/",
      },
      {
        source: "Cochrane / PubMed",
        title:
          "Geneen et al. – Physical activity and exercise for chronic pain in adults: an overview of Cochrane Reviews",
        url: "https://pubmed.ncbi.nlm.nih.gov/28436583/",
      },
      {
        source: "Cochrane / PubMed",
        title:
          "Williams et al. – Psychological therapies for the management of chronic pain (excluding headache) in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/32794606/",
      },
      {
        source: "JAMA / PubMed",
        title:
          "Cherkin et al. – Effect of mindfulness-based stress reduction vs cognitive behavioral therapy or usual care on back pain and functional limitations",
        url: "https://pubmed.ncbi.nlm.nih.gov/27002445/",
      },
      {
        source: "BMJ / PubMed",
        title:
          "Kamper et al. – Multidisciplinary biopsychosocial rehabilitation for chronic low back pain: Cochrane systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/25694111/",
      },
      {
        source: "BMJ / PubMed",
        title:
          "Wang et al. – Effect of tai chi versus aerobic exercise for fibromyalgia: comparative effectiveness randomized controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/29563100/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Non-drug pain management – patient information",
        url: "https://medlineplus.gov/nondrugpainmanagement.html",
      },
    ],
    related: [
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb:
          "The shared circuitry that makes brain-targeted therapy real biology.",
      },
      {
        title: "Pain and sleep",
        href: "/understanding-pain/pain-and-sleep",
        blurb:
          "The third active therapy: CBT-I and why sleep is a treatment target.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb:
          "The condition where gentleness proved itself a mechanism, not a compromise.",
      },
      {
        title: "Movement as medicine",
        href: "/treatments/movement-as-medicine",
        blurb: "Exercise for pain, in depth.",
      },
      {
        title: "Pacing for pain",
        href: "/treatments/pacing-for-pain",
        blurb: "The boom-bust escape.",
      },
      {
        title: "CBT and mindfulness for pain",
        href: "/treatments/cbt-and-mindfulness-for-pain",
        blurb: "The brain-side lever, in depth.",
      },
      {
        title: "Chronic pelvic pain",
        href: "/conditions/chronic-pelvic-pain",
        blurb: "Explore the role of pelvic floor therapy in pelvic pain care.",
      },
      {
        title: "Complementary pain treatments",
        href: "/treatments/complementary-pain-treatments",
        blurb: "Explore the evidence for acupuncture, TENS and spinal manipulation.",
      },
    ],
  },

  {

    hub: HUB,
    slug: "medication-organ-safety",
    title: "Pain medications & your organs: liver, kidneys, heart, and gut",
    seoTitle: "Pain Medicine Safety and How to Check for Duplicates",
    description:
      "Practice reading two Drug Facts labels. Spot duplicate acetaminophen and overlapping NSAIDs and learn about liver, kidney, heart and stomach risks.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    answer:
      "Check the active ingredients on each package. Pain and cold medicines can both contain acetaminophen, which can damage the liver in excess. Ibuprofen and naproxen have different names but belong to the same drug class, NSAIDs. Both can affect the kidneys, heart and stomach.",
    faqs: [
      {
        question: "How much acetaminophen is too much?",
        answer:
          "The FDA adult maximum is 4,000 milligrams in 24 hours from all products combined. Lower limits can apply. For a possible overdose, get medical help immediately, even without symptoms. In the US, call Poison Help at 1-800-222-1222.",
      },
      {
        question: "Can ibuprofen damage my kidneys?",
        answer:
          "Yes. Ibuprofen can reduce blood flow to the kidneys. Dehydration, heart failure and kidney disease can increase the risk. Ask a pharmacist about interactions, especially if you take a diuretic and an ACE inhibitor or ARB.",
      },
      {
        question: "Do NSAIDs raise the risk of heart attack and stroke?",
        answer:
          "Yes. The FDA warns that non-aspirin NSAIDs can increase the risk of heart attack or stroke even in the first weeks of use. Higher doses and longer use can increase that risk.",
      },
      {
        question: "Which is safer for my stomach – acetaminophen or ibuprofen?",
        answer:
          "Ibuprofen carries a risk of ulcers and gastrointestinal bleeding. Acetaminophen generally has a lower risk of stomach bleeding but too much can cause severe liver injury. A clinician can review your health conditions and other medicines.",
      },
      {
        question: "What medication combinations are most dangerous for pain patients?",
        answer:
          "Examples include two products containing acetaminophen, two NSAIDs, an NSAID with certain blood pressure medicines and a diuretic, or an opioid with other sedatives or alcohol. Ask a pharmacist to review the full list. For substance use support in the US, the SAMHSA helpline is free and confidential at 1-800-662-4357.",
      },
    ],
    references: [
      {
        source: "FDA",
        title: "Acetaminophen",
        url: "https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen",
      },
      {
        source: "FDA",
        title: "The Over-the-Counter Drug Facts Label",
        url: "https://www.fda.gov/drugs/nonprescription-over-counter-drugs-consumer-information/over-counter-drug-facts-label",
      },
      {
        source: "FDA",
        title: "Don't Overuse Acetaminophen (consumer update)",
        url: "https://www.fda.gov/consumers/consumer-updates/dont-overuse-acetaminophen",
      },
      {
        source: "NIH / NIDDK – LiverTox",
        title: "Acetaminophen – LiverTox: Clinical and Research Information on Drug-Induced Liver Injury",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK548162/",
      },
      {
        source: "FDA",
        title:
          "Drug Safety Communication: FDA strengthens warning that non-aspirin NSAIDs can cause heart attacks or strokes (2015; FDA-archived page)",
        url: "https://web.archive.org/web/20260305090700/https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-strengthens-warning-non-aspirin-nonsteroidal-anti-inflammatory",
      },
      {
        source: "NCBI StatPearls",
        title: "Nonsteroidal Anti-Inflammatory Drugs (NSAIDs)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK547742/",
      },
      {
        source: "NIH / NIDDK",
        title: "Keeping Kidneys Safe: Smart Choices about Medicines",
        url: "https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe",
      },
      {
        source: "Merck Manual",
        title:
          "Analgesic Nephropathy, including the NSAID + ACE inhibitor/ARB + diuretic combination",
        url: "https://www.merckmanuals.com/professional/genitourinary-disorders/tubulointerstitial-diseases/analgesic-nephropathy",
      },
      papers.organ.reference,
      papers.combinations.reference,
      sedativeWarning,
    ],
    related: [
      {
        title: "Pain medicines and liver disease",
        href: "/treatments/pain-medicines-and-liver-disease",
        blurb: "How to spot duplicate ingredients and prepare questions about cirrhosis.",
      },
      {
        title: "Pain medicines and kidney disease",
        href: "/treatments/pain-medicines-and-kidney-disease",
        blurb: "What eGFR means for a medication review and how to plan for sick days.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The class map this page zooms into – what each family does and which pain type it matches.",
      },
      {
        title: "Opioids, honestly",
        href: "/treatments/opioid-stewardship",
        blurb:
          "The mind-and-brain side of medication safety: dependence, tolerance, overdose prevention, and naloxone.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb:
          "Why the safest drug is the one matched to the mechanism – the foundation of every choice on this page.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb:
          "Where months of daily anti-inflammatories most often begin, and the options beyond them.",
      },
      {
        title: "Ketamine for pain",
        href: "/treatments/ketamine",
        blurb: "Questions about evidence, monitoring and infusion risks.",
      },
      {
        title: "Acetaminophen and NSAIDs",
        href: "/treatments/acetaminophen-and-nsaids",
        blurb: "Compare common over-the-counter pain medicines and safety concerns.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "opioid-stewardship",
    title: "Opioids, honestly: dependence, tolerance, and staying safe",
    seoTitle: "Opioid Safety, Dependence and Tolerance",
    description:
      "Learn how physical dependence differs from addiction, what increases overdose risk and where naloxone and safe storage fit in opioid safety.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Opioids are powerful pain relievers that act on the brain's own opioid system – the same system that governs reward, breathing, and mood, which is why their benefits and their risks travel together. Physical dependence (the body adapts; stopping causes withdrawal) is normal physiology, not addiction; opioid use disorder is a separate, treatable medical condition. Modern guidelines place opioids late in the treatment ladder for chronic non-cancer pain, and the safety essentials are knowable: never combine with sedatives or alcohol, keep naloxone on hand, store securely, and taper rather than stop suddenly.",
    faqs: [
      {
        question: "What's the difference between dependence and addiction?",
        answer:
          "Physical dependence can develop with regular opioid use. Stopping suddenly may then cause withdrawal. Opioid use disorder (addiction) is different: a medical condition marked by loss of control, craving, and continued use despite harm. Most people prescribed opioids for pain do not develop the disorder, and the distinction matters – withdrawal symptoms after a taper do not mean you are addicted, and having a use disorder does not mean you deserve anything less than treatment.",
      },
      {
        question: "What are the most dangerous opioid combinations?",
        answer:
          "Opioids plus another sedative. The FDA requires boxed warnings on combining opioids with benzodiazepines (alprazolam, lorazepam, diazepam) because both slow breathing and the effects add up; alcohol, sleep medications, and gabapentinoids add to the same pile. CDC data show most opioid-involved overdose deaths involve more than one substance. This is also why tolerance loss is dangerous – after a break (detox, incarceration, a taper), the same previous dose can now stop breathing. If someone taking opioids cannot be woken or is breathing slowly, call 911 and give naloxone if you have it.",
      },
      {
        question: "What is naloxone, and should my household have it?",
        answer:
          "Naloxone (Narcan and generics) is an opioid antidote: it knocks opioids off their receptors and can restore breathing within minutes of an overdose. Call 911 first, then give it: naloxone can wear off before the opioid does, so the person still needs medical care. It is available without a prescription in all 50 states, safe for laypeople to use, and harmless if given to someone who turns out not to have opioids in their system. The CDC guideline says clinicians should offer it when prescribing opioids, especially with sedative combinations, higher doses, a history of substance use disorder, or sleep-disordered breathing, and recommends teaching household members how to use it. If anyone in your home takes opioids, keep naloxone within reach and make sure others know where it is.",
      },
      {
        question: "Can long-term opioids make pain worse?",
        answer:
          "Yes – a recognized phenomenon called opioid-induced hyperalgesia, where sustained opioid exposure sensitizes the pain system itself, so pain spreads, thresholds drop, and escalating doses chase diminishing returns. It is one reason the SPACE trial's finding mattered: in a year-long randomized trial for chronic back and arthritis pain, opioids performed no better than non-opioid medications on pain-related function, with more side effects. When pain keeps rising despite rising doses, that pattern itself is information worth bringing to your physician.",
      },
      {
        question: "How should opioid medications be stored and disposed of?",
        answer:
          "Keep them locked, counted, and out of reach. Most diverted prescription opioids come from friends' and relatives' medicine cabinets, not from strangers. Store them in original containers, away from children, teens, and visitors; track how many remain. For disposal, DEA National Take Back Days and year-round pharmacy/police drop boxes are the safest route; the FDA's flush list covers the most dangerous medications (including fentanyl and oxycodone) when no take-back option exists. Never keep leftover opioids “just in case.”",
      },
      {
        question: "If I've been on opioids for years, how do I stop safely?",
        answer:
          "Slowly, and with help – never abruptly. A medically supervised taper reduces the dose gradually so the nervous system readapts without severe withdrawal; guidelines warn that rapid or forced tapers can trigger uncontrolled pain, withdrawal, depression, and overdose if a person returns to a previous dose after losing tolerance. Successful long-term tapering usually pairs the dose reduction with non-opioid pain treatments and behavioral support. If stopping feels unmanageable, that is not failure, and treatment can help. The SAMHSA helpline (1-800-662-4357) is free, confidential, and open 24/7.",
      },
    ],
    references: [
      {
        source: "CDC MMWR",
        title:
          "CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022",
        url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm",
      },
      {
        source: "FDA",
        title:
          "Drug Safety Communication: FDA warns about serious risks and death when combining opioid pain or cough medicines with benzodiazepines (2016; FDA-archived page)",
        url: "https://web.archive.org/web/20251214114458/https://www.fda.gov/drugs/drug-safety-and-availability/fda-drug-safety-communication-fda-warns-about-serious-risks-and-death-when-combining-opioid-pain-or",
      },
      {
        source: "CDC Newsroom",
        title: "CDC Reports Nearly 24% Decline in U.S. Drug Overdose Deaths (provisional data, 2025)",
        url: "https://www.cdc.gov/media/releases/2025/2025-cdc-reports-decline-in-us-drug-overdose-deaths.html",
      },
      {
        source: "CDC National Center for Health Statistics",
        title: "Provisional Drug Overdose Death Counts (Vital Statistics Rapid Release)",
        url: "https://www.cdc.gov/nchs/nvss/vsrr/drug-overdose-data.htm",
      },
      {
        source: "SAMHSA",
        title: "National Helpline – 1-800-662-HELP (4357)",
        url: "https://www.samhsa.gov/find-help/national-helpline",
      },
      {
        source: "JAMA / PubMed",
        title:
          "Krebs et al. – Effect of opioid vs nonopioid medications on pain-related function (SPACE trial)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29509867/",
      },
      {
        source: "FDA",
        title: "Disposal of Unused Medicines: What You Should Know",
        url: "https://www.fda.gov/drugs/safe-disposal-medicines/disposal-unused-medicines-what-you-should-know",
      },
      {
        source: "NIH / NIDA",
        title: "Opioid Overdose Reversal Medications (Naloxone, Nalmefene)",
        url: "https://nida.nih.gov/research-topics/overdose-reversal-medications",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Opioid Overdose: signs and what to do",
        url: "https://medlineplus.gov/opioidoverdose.html",
      },
    ],
    related: [
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb:
          "The body side of medication safety: liver, kidneys, heart, and gut, and the combinations that multiply risk.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "Where opioids sit in the modern class map, and the new non-opioid class that arrived in 2025.",
      },
      {
        title: "Kratom",
        href: "/treatments/kratom",
        blurb:
          "The unregulated opioid-reactor at the edge of the market, and the 2026 federal scheduling action.",
      },
      {
        title: "Cancer pain",
        href: "/conditions/cancer-pain",
        blurb:
          "Where opioids remain essential tools, and why that conversation is different.",
      },
      {
        title: "Tapering opioids safely",
        href: "/treatments/tapering-opioids",
        blurb: "Why slow and agreed is the standard, and what the evidence says about forced tapers.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "comparing-your-options",
    title: "Comparing your options",
    seoTitle: "How to Compare Pain Treatment Options",
    description:
      "Learn how to weigh research on pain relief, understand average benefits, evaluate treatment claims and ask about combining approaches.",
    status: "sourced",
    lastUpdated: "2026-08-28",
    answer:
      "Compare treatments by asking who took part in the studies, what the researchers measured and how long benefits lasted. Choose a goal with your clinician and review progress alongside side effects. Combining approaches may help, but a combination can also increase risks.",
    faqs: [
      {
        question: "What is the most effective treatment for chronic pain?",
        answer:
          "The answer depends on your condition, your goals and the risks of each option. Ask your clinician about evidence for people with similar symptoms and how to tell whether a treatment is helping.",
      },
      {
        question: "Why do all these treatments only work “modestly”?",
        answer:
          "Because trial averages flatten very different individual stories. A “modest average benefit” typically means some people improved substantially, many a little, and some not at all – blended into one number. That has two practical consequences: a modest average is not a prediction of your result, and finding your responders' treatments requires fair, sequential trials. When combining treatments, check for overlapping benefits and added side effects.",
      },
      {
        question: "How can I tell whether a pain treatment claim is trustworthy?",
        answer:
          "Ask four questions of any claim: Compared with what – placebo, usual care, or nothing? In whom – people like you, or a different condition entirely? For how long – a two-week study says little about a ten-year problem? And who benefits from your yes? The red flags are consistent: one treatment claimed to work for every kind of pain, testimonials presented as data, secret mechanisms, and certainty language. Real evidence names its limits; marketing never does.",
      },
      {
        question: "Are acupuncture and supplements worth trying?",
        answer:
          "They sit in different bins. Acupuncture has been tested in an unusually rigorous individual-patient-data meta-analysis: real benefits beyond sham for several chronic pain conditions – small on average, persistent, and low-risk, which makes it a reasonable adjunct for people drawn to it. Supplements are a certainty problem: mostly unregulated products with mostly weak evidence and real interaction potential. If you use any, herbal products included, tell your clinician and pharmacist; interactions are the risk people most underestimate.",
      },
      {
        question: "How do I know if a treatment is working for me?",
        answer:
          "Run a fair trial on yourself: change one thing at a time; pick a functional target before you start – the walk, the workday, the sleep, rather than only a pain score; set a realistic time window with your clinician; keep a simple diary; and decide in advance what result will mean stop versus continue. This is how good pain physicians work through options, and it protects you from both quitting winners too early and riding losers too long.",
      },
    ],
    references: [
      papers.combinedRehab.reference,
      { source: "CDC MMWR", title: "CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022", url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
      {
        source: "Cochrane / PubMed",
        title:
          "Geneen et al. – Physical activity and exercise for chronic pain in adults: an overview of Cochrane Reviews",
        url: "https://pubmed.ncbi.nlm.nih.gov/28436583/",
      },
      {
        source: "Cochrane / PubMed",
        title:
          "Williams et al. – Psychological therapies for the management of chronic pain (excluding headache) in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/32794606/",
      },
      {
        source: "JAMA / PubMed",
        title:
          "Krebs et al. – Effect of opioid vs nonopioid medications on pain-related function in patients with chronic back pain or hip or knee osteoarthritis pain (SPACE trial)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29509867/",
      },
      {
        source: "J Pain / PubMed",
        title:
          "Vickers et al. – Acupuncture for chronic pain: update of an individual patient data meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/29198932/",
      },
      {
        source: "Ann Intern Med / PubMed",
        title:
          "Chou et al. – Epidural corticosteroid injections for radiculopathy and spinal stenosis: a systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/26302454/",
      },
      {
        source: "NIH / NCCIH",
        title: "Pain: considering complementary approaches – patient information",
        url: "https://www.nccih.nih.gov/health/pain",
      },
    ],
    related: [
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The mechanism-match idea this whole map is built on.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "The high-certainty, low-risk corner of the map, in full.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The selection-dependent corner, and the window rule.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb:
          "The world's most common pain condition, and the one where this evidence map gets used most.",
      },
      {
        title: "Ketamine for pain",
        href: "/treatments/ketamine",
        blurb: "Questions about evidence, monitoring and infusion risks.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "piriformis-syndrome",
    title: "Piriformis syndrome and the deep hip",
    seoTitle: "Deep Hip Pain and Piriformis Syndrome",
    description:
      "Learn why piriformis syndrome can feel like sciatica, which signs clinicians look for and how targeted physical therapy fits into care.",
    status: "sourced",
    lastUpdated: "2026-09-10",
    answer:
      "Piriformis syndrome is buttock and leg pain caused when the piriformis (a small, deep hip muscle) presses on or irritates the sciatic nerve that passes beneath it. It is an uncommon but real cause of sciatica, recognized by a pattern of four features rather than any single test. First-line care is physical therapy aimed at the muscle, the hips around it, and the nerve; injections and, rarely, surgery are reserved for cases that do not settle.",
    faqs: [
      {
        question: "How is piriformis syndrome different from ordinary sciatica?",
        answer:
          "Ordinary sciatica starts at the spine, where a disc or narrowing presses on a nerve root. Piriformis syndrome starts lower and further out, in the buttock, where the piriformis muscle irritates the sciatic nerve as it leaves the pelvis. The felt pain overlaps, buttock and back of the thigh, but the pattern differs: piriformis pain is centered in the buttock rather than the back, is worse with sitting, and is reproduced by pressing over the greater sciatic notch or by positions that tension the muscle. Clinicians must rule out the spine, hip joint, and sacroiliac joint before settling on it.",
      },
      {
        question: "Is there a test that proves I have it?",
        answer:
          "No. There is no blood test or imaging finding that confirms piriformis syndrome, and the accuracy of the physical tests has not been established in properly designed studies. Clinicians diagnose it by the quartet of features found in two systematic reviews – buttock pain, worse with sitting, tenderness at the greater sciatic notch, and pain on maneuvers that tension the muscle, and by excluding other causes. A positive straight-leg raise does not rule it out.",
      },
      {
        question: "What does physical therapy for piriformis syndrome involve?",
        answer:
          "A program typically works on three fronts: easing and lengthening the piriformis and neighboring hip rotators, strengthening the hip muscles whose weakness let it overwork, especially the gluteal abductors and rotators, and gently mobilizing the sciatic nerve, alongside changes to the sitting habits that provoke it. Reviews recommend physical therapy as first-line care; the specific exercises are chosen by the therapist for the person in front of them and progressed by plan rather than by pain.",
      },
      {
        question: "Do I have the anatomical variant where the nerve goes through the muscle?",
        answer:
          "About one person in six does – a pooled analysis of more than six thousand cadavers found the variant in about 17%. But the same review found it no more common in people operated on for piriformis syndrome than in everyone else, so the variant is mostly not the cause. What the muscle is doing (spasm, thickening, shortening, irritation) matters more than the nerve's exact route.",
      },
      {
        question: "Will I need an injection or surgery?",
        answer:
          "Most people do not. In the largest published series, 79% of patients treated with an injection plus physical therapy improved by half or more, and only about one in fifteen went on to surgery. Injections into the muscle (anesthetic with steroid, or botulinum toxin) are used when a well-run program stalls, and the treatment trials suggest their benefit is modest. Surgical release is reserved for chronic cases that have exhausted everything else.",
      },
    ],
    references: [
      {
        source: "Eur Spine J / PubMed",
        title:
          "Hopayian et al. – The clinical features of the piriformis syndrome: a systematic review",
        url: "https://pubmed.ncbi.nlm.nih.gov/20596735/",
      },
      {
        source: "Eur J Orthop Surg Traumatol / PubMed",
        title:
          "Hopayian & Danielyan – Four symptoms define the piriformis syndrome: an updated systematic review of its clinical features",
        url: "https://pubmed.ncbi.nlm.nih.gov/28836092/",
      },
      {
        source: "J Bodyw Mov Ther / PubMed",
        title:
          "Hopayian et al. – A systematic review of conservative and surgical treatments for deep gluteal syndrome",
        url: "https://pubmed.ncbi.nlm.nih.gov/37949567/",
      },
      {
        source: "Arch Phys Med Rehabil / PubMed",
        title:
          "Fishman et al. – Piriformis syndrome: diagnosis, treatment, and outcome – a 10-year study",
        url: "https://pubmed.ncbi.nlm.nih.gov/11887107/",
      },
      {
        source: "Clin Anat / PubMed",
        title:
          "Smoll – Variations of the piriformis and sciatic nerve with clinical consequence: a review",
        url: "https://pubmed.ncbi.nlm.nih.gov/19998490/",
      },
      {
        source: "PM&R / PubMed",
        title:
          "Probst, Stout & Hunt – Piriformis syndrome: a narrative review of the anatomy, diagnosis, and treatment",
        url: "https://pubmed.ncbi.nlm.nih.gov/31102324/",
      },
      {
        source: "J Hip Preserv Surg / PubMed",
        title: "Martin, Reddy & Gómez-Hoyos – Deep gluteal syndrome",
        url: "https://pubmed.ncbi.nlm.nih.gov/27011826/",
      },
      {
        source: "DBCLS",
        title:
          "BodyParts3D 4.0 – anatomy geometry used for the deep-hip figure (CC BY 4.0)",
        url: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html",
      },
    ],
    related: [
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb:
          "The nine-in-ten story, where sciatica usually starts, and why the spine is checked first.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb:
          "The active-care principles every deep-hip program is built on: graded, paced, yours.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb:
          "The guided-injection layer, for when a well-run program stalls.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "opioids-for-acute-pain",
    title: "Opioids for acute pain",
    seoTitle: "Do Opioids Help With Acute Pain?",
    description:
      "Compare evidence for short-term pain relief after procedures, sprains and strains, and episodes of back or neck pain.",
    status: "sourced",
    lastUpdated: "2026-10-04",
    answer:
      "Sometimes, and less than most people expect. The largest overview of the evidence found opioids clearly reduce pain after painful procedures and in acute abdominal pain, but give only very small relief for sprains and strains, with about one extra person in ten getting side effects. For acute back and neck pain, a short course did no better than placebo. After surgery or major injury they remain essential.",
    faqs: [
      {
        question: "Do opioids work for acute pain?",
        answer:
          "For some kinds, yes. A 2026 overview of 59 systematic reviews found opioids lowered pain by roughly 15–20 points on a 100-point scale in the first hours after dental surgery, ear-tube surgery, and in acute abdominal pain. For acute musculoskeletal pain (sprains, strains, back and neck injuries) oral opioids gave only about 9 points of relief between six and 48 hours, which the authors called very small, and raised the risk of side effects. The summary is the authors' own: opioids are effective in some acute conditions, not all.",
      },
      {
        question: "Are opioids stronger than ibuprofen?",
        answer:
          "Not for most injury pain, when ibuprofen is paired with acetaminophen. In a 2017 randomized emergency-department trial of more than 400 adults with fractures, sprains, and other arm or leg injuries, a single dose of ibuprofen plus acetaminophen relieved pain as much at two hours as oxycodone, hydrocodone, or codeine combined with acetaminophen. Injury pain is largely inflammatory, and NSAIDs act on that inflammation at its source; opioids do not. Strength on paper and relief in practice are different things.",
      },
      {
        question: "Why did my doctor only give me ibuprofen after my injury?",
        answer:
          "Most likely because the evidence says it works as well for your kind of pain with fewer side effects. For sprains, strains, and non-specific back or neck pain, trials show an NSAID with acetaminophen matches opioid combinations, while opioids add nausea, drowsiness, constipation, and a small but real risk of longer-term use. If an NSAID is not safe for you, because of your stomach, kidneys, heart, or other medications – your clinician or pharmacist can explain the alternatives. If your pain is not controlled, say so; that is information they need.",
      },
      {
        question: "When are opioids appropriate for short-term pain?",
        answer:
          "When pain is severe and non-opioid options are not enough or not possible: after major surgery, serious trauma or burns, in acute abdominal emergencies, sickle-cell crises, and cancer pain. The CDC's 2022 guideline supports opioids in those settings and states its recommendations should never be used to deny needed relief. It asks prescribers to use non-opioid treatments first where they work at least as well, to prescribe the lowest effective dose for no longer than severe pain is expected to last, and to reassess rather than renew automatically.",
      },
      {
        question: "What are the risks of a short opioid prescription?",
        answer:
          "Common and usually mild: constipation, nausea, drowsiness, dizziness, itching, and impaired driving. Rare and serious: slowed breathing, especially combined with alcohol, benzodiazepines, sleep medications, or gabapentinoids, and a higher risk in older adults and people with sleep apnea or lung disease. A few days of use can also be where long-term use begins, and leftover tablets are the main source of misused prescription opioids. If opioid use has become a problem for you or someone close to you, the SAMHSA helpline (1-800-662-4357) is free and confidential, any hour.",
      },
    ],
    references: [
      {
        source: "Drugs (Mathieson, Zadro, et al., 2026)",
        title:
          "Efficacy and Harms of Opioid Analgesics for Acute Pain: Overview of Systematic Reviews and Meta-analyses",
        url: "https://pubmed.ncbi.nlm.nih.gov/41739420/",
      },
      {
        source: "The Lancet (Jones et al., 2023)",
        title:
          "Opioid analgesia for acute low back pain and neck pain (the OPAL trial): a randomised placebo-controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/37392748/",
      },
      {
        source: "JAMA (Chang et al., 2017)",
        title:
          "Effect of a Single Dose of Oral Opioid and Nonopioid Analgesics on Acute Extremity Pain in the Emergency Department: A Randomized Clinical Trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/29114833/",
      },
      {
        source: "CDC MMWR",
        title:
          "CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022",
        url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm",
      },
      {
        source: "FDA",
        title: "Opioid Medications – information by drug class",
        url: "https://www.fda.gov/drugs/information-drug-class/opioid-medications",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Pain Relievers",
        url: "https://medlineplus.gov/painrelievers.html",
      },
      {
        source: "SAMHSA",
        title: "National Helpline – 1-800-662-HELP (4357)",
        url: "https://www.samhsa.gov/find-help/helplines/national-helpline",
      },
    ],
    related: [
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The class map behind this page – why NSAIDs act on injury pain at its source and what each family is matched to.",
      },
      {
        title: "Opioids, honestly",
        href: "/treatments/opioid-stewardship",
        blurb:
          "Dependence versus addiction, the combinations that kill, naloxone, safe storage, and disposal – the safety side of any opioid prescription.",
      },
      {
        title: "Persistent postsurgical pain",
        href: "/conditions/persistent-postsurgical-pain",
        blurb:
          "Why pain can outlast an operation, and how a planned multimodal approach prevents a short prescription from becoming a long one.",
      },
      {
        title: "Suzetrigine (Journavx)",
        href: "/treatments/suzetrigine",
        blurb: "What the approval covers and where evidence is limited.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "ketamine",
    title: "Ketamine",
    seoTitle: "Ketamine for Chronic Pain and the Risks of Home Use",
    description:
      "See what trials show about ketamine for pain, how monitored infusions differ from at-home use and why safety precautions matter.",
    status: "sourced",
    lastUpdated: "2026-10-04",
    answer:
      "Ketamine is a surgical anesthetic, approved since 1970, that blocks NMDA receptors – the docking sites that help pain signals grow louder in the spinal cord. Monitored IV infusions can bring short-term relief in some neuropathic and CRPS pain, but long-term evidence is weak and it is not FDA-approved for pain. At-home lozenges carry the same effects without anyone watching.",
    faqs: [
      {
        question: "Is ketamine used for chronic pain?",
        answer:
          "Yes, off-label. Pain specialists sometimes give ketamine as a monitored IV infusion for pain that has not responded to other treatments, most often complex regional pain syndrome (CRPS) and some nerve pain. The FDA has approved ketamine only as an anesthetic, so every use for chronic pain is outside its label, and professional guidelines describe it as a specialist option rather than a routine one.",
      },
      {
        question: "Does ketamine infusion work for pain?",
        answer:
          "Sometimes, for a while. A 2019 meta-analysis of seven small trials found a modest drop in pain – about 1.8 points on a 10-point scale – lasting up to two weeks after infusion. The 2025 Cochrane review was more cautious, finding no clear evidence of benefit and rating the studies low to very low certainty. Durable relief has not been shown, and responses vary a great deal between people.",
      },
      {
        question: "Is ketamine addictive?",
        answer:
          "It can be. Ketamine is a Schedule III controlled substance with recognized misuse potential; tolerance builds with repeated use, and some people come to seek its dissociative effects. Frequent use is also linked to bladder injury. A short, supervised course for pain is very different from daily use at home. If use has become hard to control, the SAMHSA helpline (1-800-662-4357) is free and confidential.",
      },
      {
        question: "Is at-home ketamine safe?",
        answer:
          "Regulators and anesthesiologists say the setting is the problem. Ketamine causes sedation, dissociation, and blood-pressure rises whether it arrives by IV or by mail; at home there is no monitor, no trained clinician, and no rescue equipment. The FDA warned in 2023 that compounded at-home ketamine carries added risk for exactly that reason, and in 2026 the ASA asked states to require in-person physician supervision.",
      },
      {
        question: "What conditions is ketamine infusion used for?",
        answer:
          "The 2018 consensus guidelines found the clearest support for complex regional pain syndrome (CRPS) and some neuropathic pain, with weaker evidence for fibromyalgia, headache, and spinal pain. Separately, a ketamine-derived nasal spray (esketamine) is FDA-approved for treatment-resistant depression under supervision in certified clinics – a different indication with its own rules.",
      },
    ],
    references: [
      {
        source: "American Society of Anesthesiologists",
        title:
          "Boom in Ketamine Clinics and At-Home Delivery Sparks Safety Concerns (news release, June 22, 2026)",
        url: "https://www.asahq.org/about-asa/newsroom/news-releases/2026/06/boom-in-ketamine-clinics-and-at-home-delivery-sparks-safety-concerns",
      },
      {
        source: "American Society of Anesthesiologists",
        title:
          "Guidance on the Safe Use of Ketamine Outside of Acute Pain Management and Procedural Sedation (updated June 2026)",
        url: "https://www.asahq.org/advocating-for-you/guidance/ketamine-safe-use",
      },
      {
        source: "Regional Anesthesia & Pain Medicine",
        title:
          "Cohen et al. – Consensus Guidelines on the Use of Intravenous Ketamine Infusions for Chronic Pain from ASRA, AAPM, and ASA (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29870458/",
      },
      {
        source: "Anesthesia & Analgesia",
        title:
          "Orhurhu et al. – Ketamine Infusions for Chronic Pain: A Systematic Review and Meta-analysis of Randomized Controlled Trials (2019)",
        url: "https://pubmed.ncbi.nlm.nih.gov/31082965/",
      },
      {
        source: "Cochrane Database of Systematic Reviews",
        title:
          "Ferraro et al. – Ketamine and other NMDA receptor antagonists for chronic pain (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40819842/",
      },
      {
        source: "FDA",
        title:
          "Compounding Risk Alerts, including the October 10, 2023 warning on compounded ketamine products for psychiatric disorders",
        url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-risk-alerts",
      },
      {
        source: "DEA Diversion Control Division",
        title: "Controlled Substances – Alphabetical Order (ketamine, Schedule III)",
        url: "https://www.deadiversion.usdoj.gov/schedules/orangebook/c_cs_alpha.pdf",
      },
      {
        source: "NIH / NIDA",
        title: "Ketamine – research topic overview",
        url: "https://nida.nih.gov/research-topics/ketamine",
      },
    ],
    related: [
      {
        title: "Complex regional pain syndrome",
        href: "/conditions/crps",
        blurb:
          "The condition with the clearest, still limited, evidence for ketamine infusion, and why catching it early matters more.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb:
          "Nerve-damage pain and the amplified signaling that NMDA blockers aim at.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The first-line and nerve-pain medications ketamine is usually tried after.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "buprenorphine-for-pain",
    title: "Buprenorphine for chronic pain",
    seoTitle: "Buprenorphine for Chronic Pain Explained",
    description:
      "Learn how buprenorphine patches and films work and what a clinical trial found about switching from other opioids for chronic pain.",
    status: "sourced",
    lastUpdated: "2026-10-04",
    answer:
      "Buprenorphine is an opioid that only partly switches on the mu-opioid receptor, so its effect on breathing reaches a ceiling that morphine and oxycodone lack. It is FDA-approved for pain in its own patch and buccal-film products, separate from the addiction formulations. In a 2025 randomized trial, people on high-dose opioids offered a switch cut their dose about 40 percent with slightly less pain, but so did those not offered it.",
    faqs: [
      {
        question: "Is buprenorphine only for addiction?",
        answer:
          "No. Buprenorphine is one of the three FDA-approved medications for opioid use disorder, and that is the role most people know. But the same molecule has been an approved pain medication in the United States for decades, in its own products: the Butrans seven-day skin patch and the Belbuca buccal film are both labeled for severe, persistent pain that needs an opioid and cannot be managed with other options. The 2022 CDC guideline also describes transitioning patients from high-dose full-agonist opioids to buprenorphine for pain. A physician who suggests it is thinking about your safety profile, not accusing you of anything.",
      },
      {
        question: "How is buprenorphine different from other opioids?",
        answer:
          "Morphine, oxycodone, and fentanyl are full agonists: they switch the opioid receptor fully on, and more drug means more effect without a natural limit. Buprenorphine is a partial agonist: it binds the receptor very tightly but activates it only part way. In controlled volunteer studies, its suppression of breathing leveled off past a certain amount, a ceiling, while fentanyl's kept rising. Its pain relief did not show the same plateau. That ceiling is the single biggest difference, though it can be overwhelmed by alcohol or sedatives, and buprenorphine still carries the full opioid class warnings.",
      },
      {
        question: "Does buprenorphine work for chronic pain?",
        answer:
          "It relieves pain (that is why it carries an FDA pain indication) but the evidence does not show it relieves chronic pain better than the opioids people are already taking. In the 2025 JAMA Internal Medicine trial, veterans on high-dose opioids who were offered a switch saw their Brief Pain Inventory score fall from 6.8 to 6.1 over a year while their opioid dose fell from about 157 to 94 morphine milligram equivalents. The group not offered buprenorphine improved almost identically. The encouraging part is that pain did not get worse as the full-agonist dose dropped substantially.",
      },
      {
        question: "What happens when you switch from oxycodone or morphine to buprenorphine?",
        answer:
          "Because buprenorphine grips the receptor so tightly, it can push a full agonist off and trigger sudden, unpleasant precipitated withdrawal if the previous opioid is still present in quantity. Clinicians avoid this in one of two general ways: a planned gap in which the old opioid wears off and mild withdrawal begins before buprenorphine starts, or a slow overlap in which very small amounts of buprenorphine are introduced while the old opioid is reduced. The right approach, timing, and amounts depend on which opioid you take and your health, so they belong with your prescriber. Expect close follow-up either way.",
      },
      {
        question: "Is buprenorphine safer than other opioids?",
        answer:
          "In one specific and important way, yes: its ceiling on breathing suppression lowers the risk that defines opioid overdose, and the CDC guideline notes it causes less respiratory depression than full agonists. But safer is not safe. Buprenorphine carries the same boxed warnings as other opioids, the ceiling does not protect against combinations with alcohol, benzodiazepines, or sleep medicines, it can affect heart rhythm, and naloxone may take more effort to reverse it. If anyone taking an opioid cannot be woken or is breathing slowly, call 911 and give naloxone. For worries about opioid use, the SAMHSA helpline, 1-800-662-4357, is free and answers around the clock.",
      },
    ],
    references: [
      {
        source: "JAMA Internal Medicine / PubMed",
        title:
          "Becker et al. – Buprenorphine, Pain, and Opioid Use in Patients Taking High-Dose Long-Term Opioids: A Randomized Clinical Trial (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/39960730/",
      },
      {
        source: "CDC MMWR",
        title:
          "CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022 (transition to buprenorphine)",
        url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm",
      },
      {
        source: "FDA label via DailyMed",
        title: "Butrans (buprenorphine) transdermal system – prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=794aa355-66de-41b8-aedf-f2c40f6bc664",
      },
      {
        source: "FDA label via DailyMed",
        title: "Belbuca (buprenorphine) buccal film – prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bc2b7a3d-72cf-497c-95b0-ba2b71f63c64",
      },
      {
        source: "SAMHSA",
        title: "Buprenorphine – medications for opioid use disorder",
        url: "https://www.samhsa.gov/medications-substance-use-disorders/medications-counseling-related-conditions/buprenorphine",
      },
      {
        source: "British Journal of Anaesthesia / PubMed",
        title:
          "Dahan et al. – Buprenorphine induces ceiling in respiratory depression but not in analgesia (2006)",
        url: "https://pubmed.ncbi.nlm.nih.gov/16547090/",
      },
      {
        source: "British Journal of Anaesthesia / PubMed",
        title:
          "Dahan et al. – Comparison of the respiratory effects of intravenous buprenorphine and fentanyl in humans and rats (2005)",
        url: "https://pubmed.ncbi.nlm.nih.gov/15833777/",
      },
      {
        source: "Clinical Pharmacokinetics / PubMed",
        title:
          "Yassen et al. – Reversal of buprenorphine-induced respiratory depression by naloxone: a study in healthy volunteers (2007)",
        url: "https://pubmed.ncbi.nlm.nih.gov/17922561/",
      },
      {
        source: "DEA",
        title:
          "Dear Registrant letter – elimination of the DATA-Waiver (X-Waiver) program, January 12, 2023",
        url: "https://www.deadiversion.usdoj.gov/pubs/docs/A-23-0020-Dear-Registrant-Letter-Signed.pdf",
      },
      {
        source: "SAMHSA",
        title: "Waiver Elimination (MAT Act)",
        url: "https://www.samhsa.gov/substance-use/treatment/resources/mat-act",
      },
      {
        source: "SAMHSA",
        title: "National Helpline – 1-800-662-HELP (4357)",
        url: "https://www.samhsa.gov/find-help/national-helpline",
      },
    ],
    related: [
      {
        title: "Opioids, honestly",
        href: "/treatments/opioid-stewardship",
        blurb:
          "Dependence vs. addiction, tolerance and hyperalgesia, the combinations that kill, naloxone, and how tapers succeed – the context this page assumes.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb:
          "The full class map, where every long-term opioid, buprenorphine included, sits relative to the non-opioid classes that come first.",
      },
      {
        title: "Kratom",
        href: "/treatments/kratom",
        blurb:
          "Another partial agonist at the same receptor, but unregulated, untested in chronic pain, and the subject of a 2026 federal scheduling action.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "cannabis-and-cannabinoids",
    title: "Cannabis and cannabinoids for pain",
    seoTitle: "CBD, THC and Cannabis for Chronic Pain | Benefits and Risks",
    description: "Compare THC and CBD for nerve pain, arthritis and fibromyalgia. See how often pain, sleep and function improve, plus side effects and medication risks.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Some THC-containing medicines offer small average improvements in chronic pain over one to six months. CBD alone did not outperform placebo in trials of knee arthritis or fibromyalgia. Better sleep is possible, but dizziness and drowsiness can make daily activities harder. Long-term benefits remain uncertain.",
    faqs: [
      { question: "Does cannabis help chronic pain?", answer: "A review estimated that about 10 extra people per 100 had noticeable pain relief with non-inhaled cannabinoids compared with placebo. That estimate combines different products and conditions. It cannot predict the effect of a particular CBD oil or gummy." },
      { question: "Is CBD by itself effective for pain?", answer: "Oral CBD showed no clear benefit over placebo in knee or hand arthritis trials. In a fibromyalgia trial, the placebo group improved more. A clinician or pharmacist can check how CBD could interact with your medicines." },
      { question: "What are the side effects of cannabis-based medicines?", answer: "Dizziness, drowsiness, nausea and difficulty concentrating can occur. CBD can also affect the liver and interact with prescription medicines." },
      { question: "Is medical cannabis FDA-approved for pain?", answer: "No. FDA approvals for specific cannabinoid medicines cover other uses. Permission to buy medical cannabis under state law does not mean the product has FDA approval for pain." },
      { question: "Can you become dependent on cannabis?", answer: "Yes. Cravings, withdrawal and difficulty cutting down can be signs of cannabis use disorder. Talk with a healthcare professional if use is interfering with your life." },
    ],
    references: [
      { source: "PubMed", title: "Cannabis-Based Products for Chronic Pain : An Updated Systematic Review", url: "https://pubmed.ncbi.nlm.nih.gov/41429020/" },
      { source: "PubMed", title: "Cannabis-based medicines for chronic neuropathic pain in adults", url: "https://pubmed.ncbi.nlm.nih.gov/41548880/" },
      { source: "PubMed", title: "Cannabidiol versus placebo in patients with fibromyalgia: a randomised, double-blind, placebo-controlled, parallel-group, single-centre trial", url: "https://pubmed.ncbi.nlm.nih.gov/40846590/" },
      { source: "PubMed", title: "Oral cannabidiol (CBD) as add-on to paracetamol for painful chronic osteoarthritis of the knee: a randomized, double-blind, placebo-controlled clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/38033459/" },
      { source: "PubMed", title: "Cannabidiol treatment in hand osteoarthritis and psoriatic arthritis: a randomized, double-blind, placebo-controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/34510141/" },
      { source: "PubMed", title: "Medical cannabis or cannabinoids for chronic non-cancer and cancer related pain: a systematic review and meta-analysis of randomised clinical trials", url: "https://pubmed.ncbi.nlm.nih.gov/34497047/" },
      { source: "PubMed", title: "Cannabis or Cannabinoids for the Management of Chronic Noncancer Pain: Best Practice Advice From the American College of Physicians", url: "https://pubmed.ncbi.nlm.nih.gov/40183677/" },
      { source: "PubMed", title: "Medical cannabis or cannabinoids for chronic pain: a clinical practice guideline", url: "https://pubmed.ncbi.nlm.nih.gov/34497062/" },
      { source: "PubMed", title: "Use of Cannabidiol and Cannabigerol in the Treatment of Trigeminal Neuralgia and Postherpetic Pain", url: "https://pubmed.ncbi.nlm.nih.gov/41281696/" },
      { source: "PubMed", title: "Effect of cannabidiol, cannabinol and tetrahydrocannabivarin in managing inflammatory pain", url: "https://pubmed.ncbi.nlm.nih.gov/42151379/" },
      { source: "NIH / NCCIH", title: "Cannabis and cannabinoids", url: "https://www.nccih.nih.gov/health/cannabis-marijuana-and-cannabinoids-what-you-need-to-know" },
      { source: "CDC", title: "Cannabis use disorder", url: "https://www.cdc.gov/cannabis/health-effects/cannabis-use-disorder.html" },
      { source: "FDA", title: "Regulation of cannabis and cannabis-derived products, including CBD", url: "https://www.fda.gov/news-events/public-health-focus/fda-regulation-cannabis-and-cannabis-derived-products-including-cannabidiol-cbd" },
      { source: "Health Canada", title: "Cannabis for medical purposes under the Cannabis Act", url: "https://www.canada.ca/en/health-canada/services/drugs-medication/cannabis/medical-use-cannabis.html" },
      { source: "NICE", title: "Cannabis-based medicinal products, section 1.2 on chronic pain", url: "https://www.nice.org.uk/guidance/ng144/chapter/Recommendations#chronic-pain" },
    ],
    related: [
      {
        title: "Kratom",
        href: "/treatments/kratom",
        blurb: "Another plant product widely used for pain, with thinner evidence and its own risks.",
      },
      {
        title: "Comparing your options",
        href: "/treatments/comparing-your-options",
        blurb: "Why almost every pain treatment helps modestly on average, and how to read a claim.",
      },
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The condition most cannabis trials studied, and its established treatments.",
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
    slug: "tapering-opioids",
    title: "Tapering opioids safely",
    seoTitle: "How Opioid Tapering Works and What to Expect",
    description:
      "Learn what CDC guidance says about planning a taper with your clinician, withdrawal symptoms and the risks of sudden dose changes.",
    status: "sourced",
    lastUpdated: "2027-01-01",
    answer:
      "Long-term opioids should never be stopped suddenly. The CDC's 2022 guideline says they should not be discontinued abruptly or reduced rapidly, and that a taper should be a shared plan – gradual, individualized, often lasting months to years, with room to pause. Rapid or forced tapers have been linked to withdrawal, overdose, and mental health crises.",
    faqs: [
      {
        question: "Is it dangerous to stop opioids suddenly?",
        answer:
          "Yes, after long-term use. Sudden discontinuation can cause severe withdrawal, and the CDC says opioids should not be stopped abruptly or reduced rapidly unless there is a life-threatening issue such as signs of impending overdose. Large studies have linked tapering and stopping, especially when fast, with higher rates of overdose, mental health crisis, and suicide. Any change should be planned with the prescriber.",
      },
      {
        question: "How long does an opioid taper take?",
        answer:
          "It varies widely. The CDC says tapers can take several months to years depending on the dose, and should be individualized. For people who have taken opioids for a year or more, it describes reductions of about 10% a month or slower as likely to be better tolerated. That is a benchmark for clinicians, not a schedule to follow alone; your own pace is set with your prescriber.",
      },
      {
        question: "Does withdrawal during a taper mean I am addicted?",
        answer:
          "No. Withdrawal reflects physical dependence, the body's expected adaptation to long-term opioid use. Addiction, or opioid use disorder, is a different condition defined by loss of control and continued use despite harm. The CDC's first response to withdrawal during a taper is to slow down or pause, so report symptoms early.",
      },
      {
        question: "Will my pain get worse if I taper?",
        answer:
          "Pain can flare temporarily during a taper. Over the longer term, a review of 67 studies found that pain, function, and quality of life improved in the better-quality studies of supported dose reduction, though the evidence was rated very low quality, because most of the studies had no comparison group.",
      },
      {
        question: "Can my doctor force me to taper?",
        answer:
          "The CDC says clinicians should not insist on tapering when the benefits of opioids outweigh the risks, that its recommendations are voluntary rather than rigid standards, and that patients should not be abandoned. It says insurers and health systems should not use the guideline to force rapid tapers. You can ask for the reasons, a slower pace, a pause, or a second opinion.",
      },
      {
        question: "Why is overdose a risk after tapering?",
        answer:
          "Because tolerance falls along with the dose. An amount the body once handled can become dangerous after a taper. The CDC advises clinicians to warn patients about returning abruptly to a previous higher dose, to provide overdose education, and to offer naloxone. If someone cannot be woken or is breathing slowly, call 911 and give naloxone if you have it. If opioid use is becoming hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
    ],
    references: [
      {
        source: "CDC / PMC",
        title: "Dowell et al. – CDC Clinical Practice Guideline for Prescribing Opioids for Pain – United States, 2022",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/",
      },
      {
        source: "JAMA / PubMed",
        title: "Agnoli et al. – Association of dose tapering with overdose or mental health crisis among patients prescribed long-term opioids",
        url: "https://pubmed.ncbi.nlm.nih.gov/34342618/",
      },
      {
        source: "The BMJ / PubMed",
        title: "Oliva et al. – Associations between stopping prescriptions for opioids, length of opioid treatment, and overdose or suicide deaths in US veterans",
        url: "https://pubmed.ncbi.nlm.nih.gov/32131996/",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title: "Frank et al. – Patient outcomes in dose reduction or discontinuation of long-term opioid therapy: a systematic review",
        url: "https://pubmed.ncbi.nlm.nih.gov/28715848/",
      },
      {
        source: "The Journal of Pain / PubMed",
        title: "Sullivan et al. – Prescription opioid taper support for outpatients with chronic pain: a randomized controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/27908840/",
      },
    ],
    related: [
      {
        title: "Opioids, honestly",
        href: "/treatments/opioid-stewardship",
        blurb: "Dependence, tolerance, overdose risk, and naloxone – the background to any taper.",
      },
      {
        title: "Buprenorphine for pain",
        href: "/treatments/buprenorphine-for-pain",
        blurb: "The option the CDC points to when a taper stalls.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "The pain care that is meant to grow as the dose shrinks.",
      },
      {
        title: "Cancer pain",
        href: "/conditions/cancer-pain",
        blurb: "Where the CDC guideline does not apply, and opioids are a different conversation.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "cgrp-and-headache-treatments",
    title: "CGRP therapies and headache medications",
    seoTitle: "Migraine Medicines for Attacks and Prevention Compared",
    description:
      "Compare CGRP antibodies, gepants and triptans. See how rimegepant trials measured attack relief and prevention, and what to ask about risks.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    answer:
      "Migraine medicines have two main goals. Acute treatments relieve symptoms during an attack. Preventive treatments aim to reduce the number of migraine days over time. Some medicines, including rimegepant, have evidence for both uses in adults.",
    answerFirst: [{
      id: "rimegepant",
      question: "How does rimegepant (Nurtec ODT) fit both goals?",
      answer: "In the US, rimegepant is approved for adults to treat migraine attacks with or without aura and to prevent episodic migraine. The evidence for each use comes from a different study. Relief at two hours does not establish how well a medicine prevents attacks.",
      requiredQualifiers: ["adults", "episodic", "does not establish"],
    }],
    studyTable: migraineStudies,
    faqs: [
      {
        question: "What is CGRP, and why do migraine drugs target it?",
        answer:
          "CGRP is a peptide the trigeminal nerve releases onto the brain's pain-sensitive coverings during an attack. Infusing it can provoke migraine; blocking it can prevent attacks. That causal chain is why the antibodies (Aimovig, Ajovy, Emgality, Vyepti) and the gepant tablets were designed around this one molecule, rather than borrowed from blood-pressure or seizure care.",
      },
      {
        question: "What is the difference between CGRP antibodies and gepants?",
        answer:
          "Antibodies are large biologics given monthly or quarterly to prevent attacks; they do not stop an attack already underway. Gepants are small receptor-blocking tablets (or a nasal spray). Some treat an attack, some prevent the next ones, and rimegepant is labeled for both. Same pathway, different size and job.",
      },
      {
        question: "Do CGRP drugs replace triptans?",
        answer:
          "No. Triptans still treat an attack that has started, and they remain the usual first acute option for many people. CGRP antibodies are prevention. Some gepants can treat an attack, prevent, or both. Many people use an acute drug and a preventive together. The two jobs are different.",
      },
      {
        question: "Are gepants safer than triptans if I have heart disease?",
        answer:
          "Triptans narrow blood vessels, so they are avoided in coronary disease, prior stroke, or uncontrolled high blood pressure. Gepants and the CGRP antibodies do not constrict vessels, which is why they exist as options for people who cannot take a triptan. That is not the same as proven safety in high-risk hearts; that conversation still belongs with your clinician.",
      },
      {
        question: "Is Botox a real treatment for migraine?",
        answer:
          "For chronic migraine, yes. Two large randomized trials (PREEMPT) found that onabotulinumtoxinA injections every twelve weeks reduced headache days compared with placebo. It is not a treatment for ordinary episodic migraine, and it is not being used here as a cosmetic. Whether it fits you is a specialist decision.",
      },
      {
        question: "Can these drugs cause medication-overuse headache?",
        answer:
          "Everyday painkillers and triptans can, if used on too many days a month for months. CGRP antibodies are preventives given monthly or quarterly, so they are not in that trap. Whether frequent gepant use can do the same is still being watched. Counting days of acute treatment still matters, and a preventive is how most people get those days back down.",
      },
    ],
    references: [
      papers.acuteMigraine.reference,
      papers.cgrpSignal.reference,
      ...migraineReferences,
      {
        source: "Pfizer",
        title: "Nurtec ODT US prescribing information, sections 1, 5, 7 and 14",
        url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=19036",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Goadsby et al. – A Controlled Trial of Erenumab for Episodic Migraine (STRIVE)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29171821/",
      },
      {
        source: "Headache / PubMed",
        title:
          "Charles et al. – CGRP-targeting therapies are a first-line option for the prevention of migraine: an American Headache Society position statement update (2024)",
        url: "https://pubmed.ncbi.nlm.nih.gov/38466028/",
      },
      {
        source: "Neurology / AAN",
        title:
          "Pharmacologic Treatment for Migraine Prevention in Adults: AAN/AHS practice guideline (2026)",
        url: "https://www.neurology.org/doi/10.1212/WNL.0000000000218112",
      },
      {
        source: "Headache / PubMed",
        title:
          "Dodick et al. – OnabotulinumtoxinA for treatment of chronic migraine: pooled results from the PREEMPT clinical program",
        url: "https://pubmed.ncbi.nlm.nih.gov/20487038/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Goadsby et al. – Trial of galcanezumab in prevention of episodic cluster headache",
        url: "https://pubmed.ncbi.nlm.nih.gov/31291515/",
      },
      {
        source: "DailyMed / FDA",
        title: "NURTEC ODT (rimegepant) prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86ef19d2-d6dc-4ac1-a793-dc549cc6bb9b",
      },
      {
        source: "NCBI / PMC",
        title:
          "King et al. – Discovery of the migraine prevention therapeutic Aimovig (erenumab), the first FDA-approved antibody against a G-protein-coupled receptor",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7088995/",
      },
    ],
    related: [
      {
        title: "Migraine",
        href: "/conditions/migraine",
        blurb:
          "The disease these drugs were designed for: four-phase attack, CGRP engine, medication-overuse trap.",
      },
      {
        title: "Tension-type and cluster headache",
        href: "/conditions/tension-and-cluster-headache",
        blurb:
          "Where galcanezumab has a cluster indication, and why the other antibodies do not.",
      },
      {
        title: "Biologics & gene-targeted therapy",
        href: "/future-of-pain-medicine/biologics-and-gene-therapy",
        blurb:
          "CGRP as proof that blocking one pain molecule can work, and what comes after it.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The wider drug-class map these migraine-specific tools sit inside.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "antidepressants-and-anticonvulsants",
    title: "Medicines for nerve pain",
    seoTitle: "Gabapentin vs. Pregabalin vs. Duloxetine",
    description:
      "Compare nerve pain medicines, side effects and study results for duloxetine and pregabalin when gabapentin gives too little relief for diabetic nerve pain.",
    status: "sourced",
    lastUpdated: "2026-12-26",
    answer:
      "For many types of nerve pain in adults, a clinician may consider gabapentin, pregabalin, duloxetine or amitriptyline. The choice depends on the cause, your other medicines and which side effects could interfere with daily life. Sciatica and trigeminal neuralgia need separate consideration.",
    faqs: [
      {
        question: "Why was I prescribed an antidepressant or a seizure medication for pain?",
        answer:
          "These medicines can also change how the nervous system sends or processes pain signals. A clinician may prescribe them for nerve pain even if you have never had depression or seizures.",
      },
      {
        question: "Do gabapentin and Lyrica work for every kind of pain?",
        answer:
          "No. The evidence is strongest for neuropathic pain such as diabetic nerve pain and post-shingles pain. A large randomized trial found pregabalin no better than placebo for sciatica, with more dizziness. NICE tells clinicians not to start gabapentinoids for chronic primary pain. They are not a general-purpose painkiller.",
      },
      {
        question: "What is the difference between gabapentinoids and duloxetine?",
        answer:
          "Gabapentin and pregabalin reduce the release of chemical signals from nerve cells. Duloxetine affects serotonin and norepinephrine, which help the brain and spinal cord control pain. Their side effects also differ. Ask how each option fits your medical history.",
      },
      {
        question: "If the first nerve-pain drug does not help, what next?",
        answer:
          "Tell your prescriber what changed in your pain, sleep and activities and which side effects you noticed. For example, in a study of diabetic nerve pain after too little relief with gabapentin, people improved on average after switching to either duloxetine or pregabalin. Ask your prescriber how to make any change safely. Stopping suddenly can cause withdrawal symptoms.",
      },
      {
        question: "Are gabapentinoids a safe swap for opioids?",
        answer:
          "They are not inert. In 2019 the FDA warned that gabapentin and pregabalin can cause serious breathing problems, especially with opioid pain medicines or other sedating drugs, in lung disease, and in older adults. Pregabalin is a U.S. Schedule V controlled substance; gabapentin is scheduled in many states. If opioid or other substance use has become hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
      {
        question: "Does duloxetine work only if I am depressed?",
        answer:
          "No. The pain effect is a separate pharmacology: it strengthens descending inhibitory pathways whether or not someone has depression. A 2023 Cochrane review found duloxetine the antidepressant with the most reliable chronic-pain evidence. Fibromyalgia and diabetic nerve pain are labeled uses in the United States. Mood may still improve as a side benefit; that is not why it is offered for burning feet.",
      },
    ],
    references: [
      papers.gabapentinReview.reference,
      papers.duloxetineReview.reference,
      papers.alphaDelta.reference,
      papers.descendingControl.reference,
      {
        source: "NHS Specialist Pharmacy Service",
        title: "Switching between gabapentin and pregabalin for neuropathic pain",
        url: "https://www.sps.nhs.uk/articles/switching-between-gabapentin-and-pregabalin-for-neuropathic-pain/",
      },
      {
        source: "Mayo Clinic Proceedings (2011)",
        title: "Tanenberg et al. Duloxetine, pregabalin and duloxetine plus gabapentin after inadequate relief with gabapentin in diabetic neuropathy",
        url: "https://pubmed.ncbi.nlm.nih.gov/21719618/",
      },
      {
        source: "The Lancet (2022)",
        title: "Tesfaye et al. Comparison of three treatment pathways for diabetic peripheral neuropathic pain (OPTION-DM)",
        url: "https://pubmed.ncbi.nlm.nih.gov/36007534/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Gabapentin – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a694007.html",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Pregabalin – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a605045.html",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Duloxetine – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a604030.html",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Amitriptyline – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a682388.html",
      },
      {
        source: "Lancet Neurology / PubMed",
        title: "Soliman et al. – Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis (NeuPSIG, 2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40252663/",
      },
      {
        source: "NICE",
        title:
          "Neuropathic pain in adults: pharmacological management in non-specialist settings (CG173)",
        url: "https://www.nice.org.uk/guidance/cg173/chapter/Recommendations",
      },
      {
        source: "NICE",
        title:
          "Chronic pain (primary and secondary) in over 16s: assessment and management (NG193)",
        url: "https://www.nice.org.uk/guidance/ng193",
      },
      {
        source: "Lancet Neurology / PMC",
        title:
          "Finnerup et al. – Pharmacotherapy for neuropathic pain in adults: systematic review, meta-analysis and updated NeuPSIG recommendations",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493167/",
      },
      {
        source: "NEJM / PubMed",
        title: "Mathieson et al. – Trial of Pregabalin for Acute and Chronic Sciatica (PRECISE)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28328324/",
      },
      {
        source: "Cochrane / PubMed",
        title:
          "Birkinshaw et al. – Antidepressants for pain management in adults with chronic pain: a network meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/37160297/",
      },
      {
        source: "FDA",
        title:
          "Neurontin, Gralise, Horizant (gabapentin) and Lyrica, Lyrica CR (pregabalin): Drug Safety Communication – serious breathing difficulties with respiratory risk factors (2019)",
        url: "https://www.fda.gov/safety/medical-product-safety-information/neurontin-gralise-horizant-gabapentin-and-lyrica-lyrica-cr-pregabalin-drug-safety-communication",
      },
      {
        source: "FDA label via DailyMed",
        title: "Neurontin (gabapentin) prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=97935fd9-1d4a-43b6-a5d9-de994591187b",
      },
      {
        source: "FDA label via DailyMed",
        title: "Lyrica (pregabalin) prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d4734e7d-5079-455e-8ff5-8f4539c998a9",
      },
      {
        source: "FDA label via DailyMed",
        title: "Duloxetine delayed-release capsules prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=829a4f51-c882-4b64-81f3-abfb03a52ebe",
      },
      {
        source: "FDA label via DailyMed",
        title: "Amitriptyline hydrochloride tablets prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8085a37f-3c76-4f74-aab3-9a929a7eb1c2",
      },
    ],
    answerFirst: [
      {
        id: "gabapentin-vs-pregabalin",
        question: "How do gabapentin and pregabalin differ for nerve pain?",
        answer:
          "Both can help with pain that lingers after shingles. In the U.S., pregabalin is also approved for painful diabetic neuropathy. Clinicians sometimes prescribe gabapentin for that condition off-label. Both can cause sleepiness and dizziness, and both can slow breathing, particularly with opioids or other sedating medicines. Never swap them milligram for milligram.",
        requiredQualifiers: ["off-label", "slow breathing", "milligram for milligram"],
      },
    ],
    evidenceTable: {
      id: "evidence",
      caption: "Four medicines for nerve pain: effects, cautions and US status",
      rows: [
        {
          option: "Gabapentin (Neurontin)",
          mechanism: "A seizure medicine that reduces the release of chemical messengers carrying pain signals.",
          onset: "In the label's trials for pain after shingles, average pain scores were lower by the first week.",
          tradeoffs: "Can cause dizziness and sleepiness.",
          organ: "Kidney function helps the prescriber decide how much is safe.",
          interactions: "Can slow breathing, particularly with opioids or other sedating medicines.",
          status: {
            label: "Prescribed off-label for painful diabetic neuropathy.",
            source: { label: "MedlinePlus: gabapentin", url: "https://medlineplus.gov/druginfo/meds/a694007.html" },
          },
        },
        {
          option: "Pregabalin (Lyrica)",
          mechanism: "A seizure medicine that acts on the same target as gabapentin.",
          onset: "In the label's nerve pain trials, some people had less pain as early as the first week.",
          tradeoffs: "Can cause dizziness and swelling in the feet or ankles.",
          organ: "Kidney function helps the prescriber decide how much is safe.",
          interactions: "Can slow breathing, particularly with opioids or other sedating medicines.",
          status: {
            label: "FDA-approved for painful diabetic neuropathy.",
            source: { label: "MedlinePlus: pregabalin", url: "https://medlineplus.gov/druginfo/meds/a605045.html" },
          },
        },
        {
          option: "Duloxetine (Cymbalta)",
          mechanism: "An antidepressant called an SNRI. It helps the brain and spinal cord turn down pain signals using serotonin and norepinephrine.",
          onset: "In the label's diabetic nerve pain trials, some people had less pain as early as the first week.",
          tradeoffs: "Can cause nausea and changes in blood pressure.",
          organ: "The label says to avoid it with chronic liver disease, cirrhosis, heavy alcohol use or severe kidney disease.",
          interactions: "Can interact with other medicines.",
          status: {
            label: "Fibromyalgia and diabetic nerve pain are labeled uses in the United States.",
            source: { label: "MedlinePlus: duloxetine", url: "https://medlineplus.gov/druginfo/meds/a604030.html" },
          },
        },
        {
          option: "Amitriptyline",
          mechanism: "A tricyclic antidepressant that helps the brain and spinal cord turn down pain signals using serotonin and norepinephrine.",
          onset: "The label gives no timing for pain. For depression, the full effect can take up to 30 days.",
          tradeoffs: "Can cause dry mouth, constipation and drowsiness.",
          organ: "The label urges caution with liver problems and close monitoring with heart disease. It is not recommended right after a heart attack.",
          interactions: "Can interact with other medicines.",
          status: {
            label: "Labeled for depression. Use for nerve pain is off-label.",
            source: { label: "FDA label via DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8085a37f-3c76-4f74-aab3-9a929a7eb1c2" },
          },
        },
      ],
    },
    related: [
      {
        title: "Neuropathic pain",
        href: "/conditions/neuropathic-pain",
        blurb: "The pain type these drugs were ranked first-line for, and why ordinary painkillers miss it.",
      },
      {
        title: "Diabetic neuropathy",
        href: "/conditions/diabetic-neuropathy",
        blurb: "The condition most gabapentinoid and duloxetine pain trials were built on.",
      },
      {
        title: "Fibromyalgia",
        href: "/conditions/fibromyalgia",
        blurb: "Where duloxetine has a U.S. label, and where NICE says not to start gabapentinoids.",
      },
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb: "The PRECISE trial: pregabalin no better than placebo for leg pain, with more dizziness.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The wider class map these nerve-pain drugs sit inside.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Lidocaine and capsaicin when the nerve pain is in one findable place.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "topicals-for-pain",
    title: "Topical treatments for pain",
    seoTitle: "Pain Relief With Patches, Creams and Gels",
    description:
      "Compare lidocaine patches, capsaicin and diclofenac gel. Learn how the location of pain affects what a topical treatment can reach.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Topical pain treatments act on a joint or a strip of skin you can reach. Diclofenac gel is an anti-inflammatory for osteoarthritis in listed joints and is sold over the counter. Lidocaine quiets nerve endings, mainly for post-shingles pain. Capsaicin can reduce sensitivity in local nerve endings. They are not a quieter pill for every pain, and gel is not first-line for a deep hip.",
    faqs: [
      {
        question: "Does Voltaren gel work as well as an anti-inflammatory pill?",
        answer:
          "For knee osteoarthritis, the few head-to-head trials found similar relief, with more local skin reactions and less of the stomach tax. A 2016 Cochrane review put the number needed to treat for a substantial reduction in pain at about ten versus the gel without the drug. Roughly half of people improved on carrier alone. The gel is labeled for listed joints, not for the hip, the back, or whatever hurts.",
      },
      {
        question: "Why isn't gel first-line for hip arthritis?",
        answer:
          "The hip sits too deep. The American College of Rheumatology strongly recommends topical NSAIDs for knee osteoarthritis and does not give the hip the same first-line status. A joint you cannot put a finger on is a poor target for a drug that has to travel through skin.",
      },
      {
        question: "Do lidocaine patches work for nerve pain?",
        answer:
          "Prescription patches are labeled for post-shingles nerve pain. A Cochrane review of topical lidocaine for neuropathic pain found some signal of benefit and graded the evidence very low. Drugstore lidocaine products are a milder, different set. Tablets remain first-line when nerve pain is widespread; a patch is for a strip of skin you can cover.",
      },
      {
        question: "Is capsaicin cream the same as the clinic patch?",
        answer:
          "No. High-concentration capsaicin is applied in clinic, usually for post-shingles pain or painful diabetic neuropathy, because the first hours burn. Cochrane evidence supports that high-strength patch for a minority of people. Over-the-counter cream is much weaker and often abandoned when it stings.",
      },
      {
        question: "If gel doesn't enter the bloodstream, is it risk-free?",
        answer:
          "It does enter, just less than a swallowed NSAID. That is the safety argument, not a free pass. The product still carries NSAID class warnings. People with serious stomach, kidney, or heart disease, or who already take oral NSAIDs, should not treat gel as invisible. The label also says it may take up to seven days and is not for immediate relief.",
      },
      {
        question: "Are Icy Hot and Salonpas the same as these drugs?",
        answer:
          "No. Menthol and methyl-salicylate rubs are counterirritants. They can feel like they are doing something. They are not diclofenac gel, lidocaine, or capsaicin, and they do not inherit those trials.",
      },
    ],
    references: [
      {
        source: "PubMed",
        title: "Topical capsaicin for pain management: therapeutic potential and mechanisms of action of the new high-concentration capsaicin 8% patch",
        url: "https://pubmed.ncbi.nlm.nih.gov/21852280/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Derry et al. – Topical NSAIDs for chronic musculoskeletal pain in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/27103611/",
      },
      {
        source: "Arthritis & Rheumatology / PubMed",
        title:
          "Kolasinski et al. – 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee",
        url: "https://pubmed.ncbi.nlm.nih.gov/31908149/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Derry et al. – Topical lidocaine for neuropathic pain in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/25058164/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Derry et al. – Topical capsaicin (high concentration) for chronic neuropathic pain in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/28085183/",
      },
    ],
    related: [
      {
        title: "Knee and hip osteoarthritis",
        href: "/conditions/knee-and-hip-osteoarthritis",
        blurb: "Why gel is first-line for a knee and not for a hip.",
      },
      {
        title: "Shingles pain and postherpetic neuralgia",
        href: "/conditions/shingles-pain",
        blurb: "The labeled home for lidocaine patches and high-strength capsaicin.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "Where topical anti-inflammatories sit among osteoarthritis options.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The wider class map these local tools sit inside.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "Why gel is not a free pass if you already take an oral NSAID.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "nerve-blocks-and-rfa",
    title: "Nerve blocks and radiofrequency ablation",
    seoTitle: "How Long Do Nerve Blocks and RFA Relieve Facet Pain?",
    description:
      "Learn why clinicians test a medial branch nerve before radiofrequency ablation and what trials found about relief from facet joint pain.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "A diagnostic nerve block asks whether a specific structure is generating pain. Radiofrequency ablation uses heat to quiet the same small nerves, most often the medial branches to the facet joints, typically for many months to a year. The nerves regrow. The large MINT trials found no clinically important add-on versus exercise. NICE still considers denervation after a positive block.",
    faqs: [
      {
        question: "What is the difference between a nerve block and radiofrequency ablation?",
        answer:
          "A diagnostic block numbs a specific nerve or joint for a short time to see whether the pain changes. Ablation uses a needle and controlled heat to quiet those same nerves for longer, typically many months to a year. The block is the question. Ablation is the next step only if the answer was yes. Skipping the question is how the procedure inherits the wrong diagnosis.",
      },
      {
        question: "How long does radiofrequency ablation last?",
        answer:
          "When it helps, relief typically lasts many months to about a year. The nerves can regenerate, which is why the pain can return and why a repeat is sometimes offered. NICE says only perform denervation after a positive diagnostic medial branch block, and only after conservative care has failed.",
      },
      {
        question: "Did a big trial show that RFA does not work?",
        answer:
          "The 2017 MINT trials added radiofrequency to a structured exercise program for chronic low back pain. In the facet-joint trial the difference at three months was 0.18 points on a 0-10 scale, against a pre-set bar of 2 points for a meaningful change. Interventional societies argue the technique and selection did not match how the procedure is taught. MINT is still the largest test of adding ablation to exercise.",
      },
      {
        question: "Do steroid injections in the back work the same way?",
        answer:
          "No. Epidural steroid injections bathe an irritated nerve root, most often for sciatica, and the systematic-review evidence is modest and mostly short-term. NICE says do not offer spinal injections for managing isolated low back pain. A diagnostic medial branch block is a different procedure with a different job.",
      },
      {
        question: "Can this be used for a painful knee?",
        answer:
          "Genicular radiofrequency targets the small nerves around the knee in some people with osteoarthritis when surgery is not the next step. It is the same heat-the-nerve idea at a different address. It does not repair cartilage. It buys a window.",
      },
      {
        question: "What should I ask before agreeing to ablation?",
        answer:
          "Which structure is being tested, what would count as a positive block, how long the expected quiet lasts, and what the plan is if the pain returns when the nerve grows back. A procedure that buys a window no one uses tends to wear off into disappointment.",
      },
    ],
    references: [
      {
        source: "JAMA / PubMed",
        title:
          "Juch et al. – Effect of Radiofrequency Denervation on Pain Intensity Among Patients With Chronic Low Back Pain: The Mint Randomized Clinical Trials",
        url: "https://pubmed.ncbi.nlm.nih.gov/28672319/",
      },
      {
        source: "NICE",
        title:
          "Low back pain and sciatica in over 16s: assessment and management (NG59)",
        url: "https://www.nice.org.uk/guidance/ng59",
      },
      {
        source: "NCBI StatPearls",
        title: "Radiofrequency Ablation",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK482387/",
      },
      {
        source: "PAIN / PubMed",
        title:
          "Choi et al. – Radiofrequency treatment relieves chronic knee osteoarthritis pain: a double-blind randomized controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/21055873/",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "Where facet joints sit among the causes of a hurting back, and the guideline playbook.",
      },
      {
        title: "Neck pain",
        href: "/conditions/neck-pain",
        blurb: "Cervical facet pain uses the same test-then-treat sequence.",
      },
      {
        title: "Knee and hip osteoarthritis",
        href: "/conditions/knee-and-hip-osteoarthritis",
        blurb: "Genicular radiofrequency when the target is the small nerves around the knee.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The parent map: epidurals, stimulators, pumps, and the window rule.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "The other common needle: a steroid bath for a nerve root, not heat for a facet nerve.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "What is supposed to fill the months the procedure buys.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "epidural-steroid-injections",
    title: "Epidural steroid injections",
    seoTitle: "When Do Epidural Steroid Injections Help?",
    description:
      "Learn how results differ for radiating nerve pain, back pain and spinal stenosis, how long relief may last and what risks to discuss.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "An epidural steroid injection puts anti-inflammatory medicine next to an irritated spinal nerve root. Reviews find a small, short-term benefit for radiating sciatica-type pain and little for ordinary back pain. NICE says do not offer spinal injections for isolated low back pain. The FDA has not approved corticosteroids for this use and warns of rare but serious neurologic events.",
    faqs: [
      {
        question: "Do epidural steroid injections work?",
        answer:
          "For radiating nerve-root pain like sciatica, systematic reviews find a real but small, short-term drop in pain that fades over weeks to months. For ordinary back pain they find little. That can still be a useful bridge while a disc resorbs and rehab starts. It is not a repair.",
      },
      {
        question: "How long does an epidural last?",
        answer:
          "When it helps, the useful window is usually weeks, not a year. Most sciatica also improves on its own over weeks to a few months as herniated disc material resorbs. A standing series with no plan attached tends to disappoint on schedule.",
      },
      {
        question: "Are they for spinal stenosis?",
        answer:
          "The LESS randomized trial in lumbar stenosis compared epidural glucocorticoid plus lidocaine with lidocaine alone. At six weeks, disability scores did not differ in a way that mattered. Steroid was not the active ingredient people hoped it was for that anatomy.",
      },
      {
        question: "Is this the same as a nerve block or RFA?",
        answer:
          "No. An epidural bathes an irritated nerve root. A diagnostic medial branch block asks whether a facet joint is the source. Radiofrequency ablation heats those tiny nerves for months. Mixing the names is how people get the wrong procedure.",
      },
      {
        question: "How dangerous is an epidural steroid injection?",
        answer:
          "Soreness, a flushed face, and a few days of higher blood sugar in people with diabetes are the usual after-effects. Infection, bleeding, and a spinal headache are uncommon. In 2014 the FDA required a class warning: rare but serious neurologic events, including vision loss, stroke, paralysis, and death, have been reported. Corticosteroids are not approved for epidural use.",
      },
      {
        question: "Why would a guideline say not to offer spinal injections?",
        answer:
          "NICE says do not offer spinal injections for managing isolated low back pain, because that is not the pattern the evidence supports. Diagnostic medial branch blocks, which answer a different question, are a separate procedure on the path to radiofrequency ablation.",
      },
    ],
    references: [
      {
        source: "NCBI Bookshelf",
        title: "Lumbar Epidural Steroid Injection",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK470189/",
      },
      {
        source: "Ann Intern Med / PubMed",
        title:
          "Chou et al. – Epidural corticosteroid injections for radiculopathy and spinal stenosis: a systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/26302454/",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Friedly et al. – A Randomized Trial of Epidural Glucocorticoid Injections for Spinal Stenosis (LESS)",
        url: "https://pubmed.ncbi.nlm.nih.gov/24988555/",
      },
      {
        source: "NICE",
        title:
          "Low back pain and sciatica in over 16s: assessment and management (NG59)",
        url: "https://www.nice.org.uk/guidance/ng59",
      },
      {
        source: "NEJM / PubMed",
        title:
          "Racoosin et al. – Serious Neurologic Events after Epidural Glucocorticoid Injection",
        url: "https://pubmed.ncbi.nlm.nih.gov/26444582/",
      },
    ],
    related: [
      {
        title: "Sciatica",
        href: "/conditions/sciatica",
        blurb: "The radiating pattern these injections are aimed at.",
      },
      {
        title: "Spinal stenosis",
        href: "/conditions/spinal-stenosis",
        blurb: "Where the LESS trial found steroid no better than lidocaine alone.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "Why isolated back pain is the wrong address for this shot.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The parent map: blocks, ablation, stimulators, and the window rule.",
      },
      {
        title: "Nerve blocks and radiofrequency ablation",
        href: "/treatments/nerve-blocks-and-rfa",
        blurb: "The other needle: a diagnostic question, then heat, not a steroid bath.",
      },
      {
        title: "Vertebroplasty and kyphoplasty",
        href: "/treatments/vertebroplasty-and-kyphoplasty",
        blurb: "A separate guide to procedures for spinal compression fractures.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "muscle-relaxants-for-pain",
    title: "Muscle relaxants for pain",
    seoTitle: "Do Muscle Relaxants Help Back Pain?",
    description:
      "Review the evidence on cyclobenzaprine and other muscle relaxants for acute back pain, including sedation and limits on longer use.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Most pills called muscle relaxants act on the brain and spinal cord, not on the muscle fiber. They are a short course for acute back or neck spasm, with drowsiness as the usual tax. ACP lists them as an option for acute low back pain if a drug is wanted. A 2021 review found the average pain drop may not be clinically important, and adding cyclobenzaprine to naproxen did not improve function at one week.",
    faqs: [
      {
        question: "Do muscle relaxants relax muscles?",
        answer:
          "Muscle relaxants work in different ways. Some act on the central nervous system and may cause drowsiness. Ask which symptom the medicine is intended to treat and how to judge whether it helps.",
      },
      {
        question: "Do they work for back pain?",
        answer:
          "ACP 2017 lists skeletal muscle relaxants as an option for acute or subacute low back pain if a medicine is wanted, with moderate-quality evidence. Cashin's 2021 systematic review found they might reduce pain in the first two weeks, but the average drop may not be clinically important, and drowsiness is common.",
      },
      {
        question: "Should I add one if I already take naproxen?",
        answer:
          "Not automatically. Friedman's 2015 emergency-department trial found that adding cyclobenzaprine to naproxen did not improve function or pain at one week compared with adding placebo. Extra sedation is the more reliable extra.",
      },
      {
        question: "How long should I take a muscle relaxant?",
        answer:
          "These are written as a short course, days rather than months. There is little evidence for staying on them. If a course has gone on for weeks, that is a reason to ask the prescriber what the plan is, not to refill on autopilot.",
      },
      {
        question: "Is Soma (carisoprodol) different?",
        answer:
          "Yes. It is a U.S. Schedule IV controlled substance because it is metabolized to meprobamate and has a misuse history. It is a poor default for ordinary spasm. Cyclobenzaprine is the name most people meet first.",
      },
      {
        question: "Are they the same as nerve-pain medications?",
        answer:
          "No. Gabapentin, pregabalin, duloxetine, and the tricyclics are a different family, used for neuropathic pain. Muscle relaxants are for acute spasm. Mixing those jobs is how a seized-up weekend becomes a long prescription.",
      },
    ],
    references: [
      {
        source: "The BMJ / PubMed",
        title:
          "Cashin et al. – Efficacy, acceptability, and safety of muscle relaxants for adults with non-specific low back pain: systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/34233900/",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title:
          "Qaseem et al. – Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
      },
      {
        source: "JAMA / PubMed",
        title:
          "Friedman et al. – Naproxen With Cyclobenzaprine, Oxycodone/Acetaminophen, or Placebo for Treating Acute Low Back Pain: A Randomized Clinical Trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/26501533/",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "The condition these pills are most often written for, and the guideline playbook.",
      },
      {
        title: "Neck pain",
        href: "/conditions/neck-pain",
        blurb: "The other common seized-up territory.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The wider class map these short-course sedatives sit inside.",
      },
      {
        title: "Physical & behavioral therapies",
        href: "/treatments/physical-and-behavioral-therapies",
        blurb: "What the short course is supposed to make room for.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "joint-steroid-injections",
    title: "Joint steroid injections",
    seoTitle: "How Long Does a Cortisone Shot in a Joint Last?",
    description:
      "Learn what to expect from steroid injections in the knee, shoulder or hip and what research shows about short-term osteoarthritis relief.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "A joint steroid injection puts corticosteroid into the synovial space of a knee, shoulder, hip, or smaller joint. Relief, when it comes, lasts weeks. Cochrane evidence for knee osteoarthritis is short-term. It does not rebuild cartilage, and it is a different procedure from an epidural steroid injection aimed at a nerve root.",
    faqs: [
      {
        question: "How long does a cortisone shot in the knee last?",
        answer:
          "Weeks, not a year. Jüni's Cochrane review found pain relief that is real and most visible in the first weeks, then uncertain. That is a bridge, not a rebuild.",
      },
      {
        question: "Is this the same as an epidural?",
        answer:
          "No. An epidural bathes a spinal nerve root. A joint shot goes into the synovial capsule. Same drug family, different address, different evidence.",
      },
      {
        question: "Can I get them whenever it flares?",
        answer:
          "Repeating a shot as the only plan is a stall. Frequent, closely spaced injections raise questions about cartilage and about masking a joint that needs movement or a different procedure.",
      },
      {
        question: "Does a hip shot work like a knee shot?",
        answer:
          "The hip is deep. Imaging guidance matters. ACR treats topical anti-inflammatories as first-line for a reachable knee; a hip is a poorer target for gel and a more technical target for a needle.",
      },
      {
        question: "What are the risks?",
        answer:
          "Soreness, a few days of higher blood sugar in people with diabetes, skin changes at the site. Joint infection is uncommon and the reason the skin is prepped carefully.",
      },
    ],
    references: [
      {
        source: "NCBI Bookshelf",
        title: "Lumbar Epidural Steroid Injection",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK470189/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Jüni et al. – Intra-articular corticosteroid for knee osteoarthritis",
        url: "https://pubmed.ncbi.nlm.nih.gov/26490760/",
      },
      {
        source: "Arthritis & Rheumatology / PubMed",
        title:
          "Kolasinski et al. – 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee",
        url: "https://pubmed.ncbi.nlm.nih.gov/31908149/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Derry et al. – Topical NSAIDs for chronic musculoskeletal pain in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/27103611/",
      },
    ],
    related: [
      {
        title: "Knee and hip osteoarthritis",
        href: "/conditions/knee-and-hip-osteoarthritis",
        blurb: "Where a shot sits on the knee ladder, and why a hip is different.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "The wider joint-pain map.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "The other steroid needle: a nerve root, not a joint.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Gel for a reachable knee, before a needle.",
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
    slug: "suzetrigine",
    title: "Suzetrigine (Journavx)",
    seoTitle: "How Journavx (Suzetrigine) Works for Acute Pain",
    description:
      "Find out how suzetrigine blocks NaV1.8, what its approval covers and which questions about chronic pain are still under study.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Suzetrigine (Journavx) blocks the NaV1.8 sodium channel on peripheral pain nerves. The FDA approved it in January 2025 for moderate-to-severe acute pain. It is not approved for chronic pain. Phase 2 and 3 surgical-pain trials beat placebo. Itching, muscle spasms and rash were more common than with placebo. Diabetic nerve pain uses are still in studies.",
    faqs: [
      {
        question: "What is Journavx?",
        answer:
          "The brand name for suzetrigine, a selective NaV1.8 blocker. It is a tablet for moderate-to-severe acute pain, approved in January 2025. It acts on peripheral pain-sensing nerves, not on the brain's reward system.",
      },
      {
        question: "Is it approved for chronic pain or neuropathy?",
        answer:
          "No. The label is acute pain. Vertex has described Phase 3 diabetic-neuropathy studies as ongoing. Until the label changes, those uses are research, not the approved job.",
      },
      {
        question: "Does it work better than ibuprofen after surgery?",
        answer:
          "The registration trials compared it with placebo, not with every everyday painkiller. Jones reported Phase 2 data in NEJM under the code VX-548. Whether it is on a given hospital's list is a separate, practical question.",
      },
      {
        question: "What are the side effects?",
        answer:
          "In the label's surgery trials, itching, muscle spasms, rash and a raised muscle enzyme on blood tests were more common than with placebo. Nausea or vomiting was less common than with placebo. It is still a new class. Unusual symptoms should go back to the prescriber.",
      },
      {
        question: "Is this the same as the pipeline page?",
        answer:
          "The pipeline tracks candidates still in trials, including what Vertex is doing next with this class. This page is the approved acute-pain use.",
      },
    ],
    references: [
      {
        source: "Adneuris Therapeutics",
        title: "Company announcement of the cebranopadol application (November 9, 2026)",
        url: "https://www.biospace.com/press-releases/adneuris-therapeutics-reaches-key-regulatory-milestone-with-fda-submission-of-new-drug-application-for-cebranopadol-in-moderate-to-severe-acute-pain",
      },
      {
        source: "NEJM / PubMed",
        title: "Jones et al. – Selective Inhibition of NaV1.8 with VX-548 for Acute Pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/37530822/",
      },
      {
        source: "FDA",
        title: "FDA Approves Novel Non-Opioid Treatment for Moderate to Severe Acute Pain (suzetrigine, January 2025)",
        url: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain",
      },
      {
        source: "Vertex",
        title: "Third-quarter 2026 results – JOURNAVX and VX-993 (2 Nov 2026)",
        url: "https://news.vrtx.com/news-releases/news-release-details/vertex-reports-third-quarter-2026-financial-results",
      },
      {
        source: "FDA label via DailyMed",
        title: "Journavx (suzetrigine) prescribing information",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0976da4-1d20-4517-945c-b60ed2f41c12",
      },
      vxSurgery,
      alleviatePoster,
    ],
    answerFirst: [
      {
        id: "not-chronic",
        question: "Is suzetrigine approved for chronic pain?",
        answer:
          "No. The FDA approved suzetrigine in January 2025 for moderate-to-severe acute pain. It is not approved for chronic pain. Vertex has described Phase 3 diabetic-neuropathy studies as ongoing. Until the label changes, those uses are research, not the approved job.",
        requiredQualifiers: ["acute pain", "not approved for chronic pain", "Phase 3"],
      },
    ],
    evidenceTable: {
      id: "evidence",
      caption: "Suzetrigine and two pain medicines still under study",
      rows: [
        {
          option: "Suzetrigine (Journavx)",
          mechanism: "Blocks the NaV1.8 sodium channel on peripheral pain nerves.",
          onset: "Half of patients noticed some relief within 34 minutes in one surgery trial and 60 minutes in another. Meaningful relief typically took about 2 hours and 4 hours.",
          tradeoffs: "Itching, muscle spasms, rash and a raised muscle enzyme on blood tests were more common than with placebo.",
          organ: "The label says to avoid it with severe liver disease or very low kidney function (eGFR below 15). Moderate liver disease can raise the risk of side effects.",
          interactions: "Must not be taken with strong CYP3A inhibitors, which raise its levels. Avoid grapefruit. Some hormonal birth control may not work as well.",
          status: {
            label: "FDA-approved for moderate-to-severe acute pain in adults (January 2025).",
            source: { label: "FDA announcement", url: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain" },
            trials: ["NCT05558410", "NCT05553366"],
          },
        },
        {
          option: "VX-993",
          mechanism: "Aims to block the same NaV1.8 channel.",
          onset: null,
          tradeoffs: "After bunion surgery, Vertex reported nausea and headache in the VX-993 groups. The trial missed its main pain relief goal. It did not test diabetic nerve pain.",
          tradeoffsSource: { label: "Vertex surgery results", url: vxSurgery.url },
          organ: null,
          interactions: null,
          status: {
            label: "Not FDA-approved. In Phase 2 for diabetic nerve pain. Development as a stand-alone acute pain treatment stopped.",
            source: { label: "Vertex update, November 2, 2026", url: "https://news.vrtx.com/news-releases/news-release-details/vertex-reports-third-quarter-2026-financial-results" },
            trials: ["NCT06619860"],
          },
        },
        {
          option: "Cebranopadol",
          mechanism: "Activates the nociceptin (NOP) and mu-opioid receptors.",
          onset: null,
          tradeoffs: "Investigators reported nausea, vomiting and dizziness in the surgical trials. These short studies cannot establish long-term safety.",
          tradeoffsSource: { label: "Sponsor-funded ALLEVIATE poster (PDF)", url: alleviatePoster.url },
          organ: null,
          interactions: null,
          status: {
            label: "Not FDA-approved. Two Phase 3 surgical pain trials are complete. The company announced a US application on November 9, 2026.",
            source: { label: "Company announcement", url: "https://www.biospace.com/press-releases/adneuris-therapeutics-reaches-key-regulatory-milestone-with-fda-submission-of-new-drug-application-for-cebranopadol-in-moderate-to-severe-acute-pain" },
            trials: ["NCT06545097", "NCT06423703"],
          },
        },
      ],
    },
    related: [
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "Where this new class sits on the wider map.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "What Vertex is studying next, including neuropathy trials.",
      },
      {
        title: "Diabetic neuropathy",
        href: "/conditions/diabetic-neuropathy",
        blurb: "A use that is still in trials, not on the current label.",
      },
      {
        title: "Comparing your options",
        href: "/treatments/comparing-your-options",
        blurb: "How to read a modest trial win, which is what most pain drugs deliver.",
      },
      {
        title: "Pain Research Observatory",
        href: "/research-observatory",
        blurb: "Browse dated research updates, trial stages and original sources.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "vertebroplasty-and-kyphoplasty",
    title: "Vertebroplasty and kyphoplasty",
    seoTitle: "Spinal Fractures and Vertebroplasty vs. Kyphoplasty",
    description:
      "Compare two procedures for painful spinal compression fractures and see what trials comparing vertebroplasty with a simulated procedure found.",
    status: "sourced",
    lastUpdated: "2026-11-27",
    answer:
      "Vertebroplasty injects cement into a collapsed osteoporotic vertebra. Kyphoplasty inflates a balloon first. Kallmes and Buchbinder, both in NEJM in 2009, found vertebroplasty similar to a sham procedure. Pain from these fractures often improves with time anyway. Cement leak and adjacent fracture are the main extra risks.",
    faqs: [
      {
        question: "Does vertebroplasty work?",
        answer:
          "Two sham-controlled trials in 2009 found it no better than a simulated procedure at the primary time points. Both groups improved. That is why a sham arm matters, and why the result is still argued.",
      },
      {
        question: "Is kyphoplasty different?",
        answer:
          "It uses a balloon before the cement. That is a different procedure with its own studies, not a free pass from the vertebroplasty sham trials.",
      },
      {
        question: "Who is this for?",
        answer:
          "People with a painful osteoporotic compression fracture, not ordinary back pain without a fracture. Imaging has to show the collapse.",
      },
      {
        question: "What can go wrong?",
        answer:
          "Cement can leak. A nearby vertebra can fracture later. Infection and the usual needle harms are uncommon. A good operator names those before the consent form.",
      },
      {
        question: "If the trials were negative, why is it still offered?",
        answer:
          "Because later registries and arguments about who was enrolled keep the door open, and because some people are in severe pain. A clinician should be able to say which evidence they are hanging the offer on.",
      },
    ],
    references: [
      {
        source: "NEJM / PubMed",
        title: "Kallmes et al. – A Randomized Trial of Vertebroplasty for Osteoporotic Spinal Fractures",
        url: "https://pubmed.ncbi.nlm.nih.gov/19657122/",
      },
      {
        source: "NEJM / PubMed",
        title: "Buchbinder et al. – A Randomized Trial of Vertebroplasty for Painful Osteoporotic Vertebral Fractures",
        url: "https://pubmed.ncbi.nlm.nih.gov/19657121/",
      },
      {
        source: "NICE",
        title: "Low back pain and sciatica in over 16s: assessment and management (NG59)",
        url: "https://www.nice.org.uk/guidance/ng59",
      },
    ],
    related: [
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "Ordinary back pain without a fracture is the wrong address.",
      },
      {
        title: "Spinal stenosis",
        href: "/conditions/spinal-stenosis",
        blurb: "Another age-related spine problem, with a different treatment map.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The parent map, and the window rule.",
      },
      {
        title: "Epidural steroid injections",
        href: "/treatments/epidural-steroid-injections",
        blurb: "A needle with clearer short-term evidence for nerve-root pain.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "intrathecal-pumps",
    title: "Intrathecal pumps",
    seoTitle: "How an Intrathecal Pain Pump Works",
    description:
      "Learn how a pump delivers medicine into spinal fluid, when it is considered for cancer pain and what to ask about refills and device risks.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "An intrathecal pump delivers medicine through a catheter into the spinal fluid so a small dose can act at the cord. The best evidence is in cancer pain that outruns pills. Morphine-class drugs and ziconotide are the labeled options. Infection, catheter failure, and granuloma are the hardware risks. If use of these medicines has become hard to control, the SAMHSA helpline is 1-800-662-4357.",
    faqs: [
      {
        question: "Who gets an intrathecal pump?",
        answer:
          "Mostly people with cancer pain that is not controlled by systemic medicine, or who cannot tolerate the side effects. Smith’s randomized trial found more people reaching a pain-and-toxicity goal with a pump added to comprehensive medical management.",
      },
      {
        question: "What drugs go in it?",
        answer:
          "Morphine-class analgesics and ziconotide are labeled for intrathecal use. Combinations are specialist craft, not a menu to self-serve.",
      },
      {
        question: "What can go wrong?",
        answer:
          "Infection of the pocket, a kinked or migrated catheter, pump failure, overdose or withdrawal after a programming or refill error, and granuloma at the catheter tip. This is why pumps live in programs.",
      },
      {
        question: "Is it for chronic back pain?",
        answer:
          "That is not the population the core trial was built on. A pump for non-cancer pain is a much more contested, specialist decision.",
      },
      {
        question: "What about addiction?",
        answer:
          "Physical dependence is expected biology with morphine-class infusions. Addiction is a different problem. If use has become hard to control, the SAMHSA National Helpline is 1-800-662-HELP (4357).",
      },
    ],
    references: [
      {
        source: "Johns Hopkins Medicine",
        title: "Intrathecal Pain Pump",
        url: "https://www.hopkinsmedicine.org/health/expert-qa/intrathecal-pain-pump",
      },
      {
        source: "J Clin Oncol / PubMed",
        title:
          "Smith et al. – Randomized Clinical Trial of an Implantable Drug Delivery System Compared With Comprehensive Medical Management for Refractory Cancer Pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/12351602/",
      },
      {
        source: "JAMA / PubMed",
        title: "Staats et al. – Intrathecal ziconotide in the treatment of refractory pain in patients with cancer or AIDS",
        url: "https://pubmed.ncbi.nlm.nih.gov/14709577/",
      },
      {
        source: "Neuromodulation / PubMed",
        title: "Deer et al. – The Polyanalgesic Consensus Conference (PACC): recommendations on intrathecal drug infusion systems",
        url: "https://pubmed.ncbi.nlm.nih.gov/28042904/",
      },
    ],
    related: [
      {
        title: "Cancer pain",
        href: "/conditions/cancer-pain",
        blurb: "The setting where a pump has its strongest evidence.",
      },
      {
        title: "Interventional procedures",
        href: "/treatments/interventional-procedures",
        blurb: "The parent ladder, and the window rule.",
      },
      {
        title: "Spinal cord stimulation",
        href: "/treatments/spinal-cord-stimulation",
        blurb: "The other implant, built for nerve-type pain rather than a drug reservoir.",
      },
      {
        title: "Opioids, honestly",
        href: "/treatments/opioid-stewardship",
        blurb: "Dependence versus addiction when morphine-class drugs are in the mix.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "acetaminophen-and-nsaids",
    title: "Acetaminophen and NSAIDs",
    seoTitle: "Ibuprofen vs. Naproxen vs. Acetaminophen",
    description:
      "Compare Advil, Aleve and Tylenol for pain relief. Learn which lasts longer, what to avoid combining and when to check with a pharmacist.",
    status: "sourced",
    lastUpdated: "2026-12-22",
    answer:
      "Ibuprofen and naproxen reduce pain and inflammation. Naproxen lasts longer. Both are NSAIDs, so taking them together raises the risk of side effects. Acetaminophen eases pain and fever but does little for swelling. Your health history and what you have already taken can guide your choice.",
    faqs: [
      {
        question: "Is Tylenol or ibuprofen better for pain?",
        answer:
          "For a recent sprain or strain, studies found similar short-term pain relief. Ibuprofen can reduce inflammation but carries stomach, kidney and heart risks. Too much Tylenol can damage the liver.",
      },
      {
        question: "Why do pharmacists ask what else I took?",
        answer:
          "Different cold, flu and pain products may contain the same ingredient. Bring the packages or photos of the labels and say how much you took and when.",
      },
      {
        question: "Are NSAIDs hard on the heart?",
        answer:
          "Ibuprofen and naproxen can increase the risk of a heart attack or stroke, even early in treatment. Ask a clinician before using either if you have heart disease.",
      },
      {
        question: "Can I take acetaminophen with ibuprofen or naproxen?",
        answer:
          "A clinician may recommend acetaminophen with one NSAID for short-term pain. Ask a pharmacist or clinician to check your medicines and explain the schedule first. Do not combine ibuprofen and naproxen.",
      },
      {
        question: "Where do gel and aspirin fit?",
        answer:
          "Diclofenac gel and aspirin are both NSAIDs. Check with a pharmacist before adding ibuprofen or naproxen. Keep taking prescribed aspirin as directed unless your clinician tells you to change it.",
      },
    ],
    references: [
      papers.paracetamol.reference,
      {
        source: "Cochrane / PubMed",
        title: "Jones et al. Oral non-steroidal anti-inflammatory drugs versus other oral analgesic agents for acute soft tissue injury (2020)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32797734/",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Ibuprofen – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a682159.html",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Naproxen – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a681029.html",
      },
      {
        source: "NIH / MedlinePlus",
        title: "Acetaminophen – drug information and precautions",
        url: "https://medlineplus.gov/druginfo/meds/a681004.html",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title:
          "Qaseem et al. – Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
      },
      {
        source: "FDA Consumer Update",
        title: "Don't Double Up on Acetaminophen",
        url: "https://www.fda.gov/consumers/consumer-updates/dont-double-acetaminophen",
      },
      {
        source: "NCBI StatPearls",
        title: "Acetaminophen",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK482369/",
      },
      {
        source: "NCBI StatPearls",
        title: "Nonsteroidal Anti-Inflammatory Drugs (NSAIDs)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK547742/",
      },
    ],
    related: [
      {
        title: "Pain medicines and liver disease",
        href: "/treatments/pain-medicines-and-liver-disease",
        blurb: "How to spot duplicate ingredients and prepare questions about cirrhosis.",
      },
      {
        title: "Pain medicines and kidney disease",
        href: "/treatments/pain-medicines-and-kidney-disease",
        blurb: "What eGFR means for a medication review and how to plan for sick days.",
      },
      {
        title: "Medications for pain",
        href: "/treatments/medications-for-pain",
        blurb: "The wider class map these two everyday tools sit inside.",
      },
      {
        title: "Pain medications & your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "Liver, kidneys, heart, and gut in more depth.",
      },
      {
        title: "Low back pain",
        href: "/conditions/low-back-pain",
        blurb: "Where ACP lists NSAIDs among first medication options.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "Where anti-inflammatories earn their keep, and where they do not.",
      },
      {
        title: "Topical treatments for pain",
        href: "/treatments/topicals-for-pain",
        blurb: "Diclofenac gel: the same class through the skin.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "movement-as-medicine",
    title: "Movement as medicine",
    seoTitle: "How Exercise Can Help Chronic Pain",
    description:
      "Explore how movement affects the nervous system, what trials show for chronic low back pain and why sticking with activity matters.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Exercise treats pain by turning on the body's own dampening chemistry, rebuilding muscle that cushions joints, and teaching a sensitized nervous system that movement is not a threat. Hayden's 2021 Cochrane review found moderate-certainty evidence that exercise reduces pain in chronic low back pain versus no treatment or usual care. Guidelines put it first. The form you will repeat is the one that works.",
    faqs: [
      {
        question: "Does exercise really help pain, or just fitness?",
        answer:
          "Both, and the pain effect is not a side benefit. Hayden found exercise probably reduces pain versus no treatment or usual care in chronic low back pain. ACP and NICE put exercise first for that reason.",
      },
      {
        question: "Which kind of exercise should I pick?",
        answer:
          "The one you will keep doing. Therapist-led loading, walking, tai chi, yoga, and water work all appear in the evidence. Tai chi matched or beat aerobic exercise for fibromyalgia in a randomized trial.",
      },
      {
        question: "Why does it hurt at first?",
        answer:
          "Soreness is common and usually settles. A flare that lasts days is a sign the step was too big, which is a pacing problem, not a reason to quit forever.",
      },
      {
        question: "Can heat or massage replace it?",
        answer:
          "They are supporting roles: short-term relievers that work best when they open the door to loading, not when they become the whole visit.",
      },
    ],
    references: [
      {
        source: "Mersey Care NHS Foundation Trust",
        title: "Pacing",
        url: "https://www.merseycare.nhs.uk/chronic-pain/pacing",
      },
      {
        source: "Cochrane / PubMed",
        title: "Hayden et al. – Exercise therapy for chronic low back pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/34580864/",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title:
          "Qaseem et al. – Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
      },
      {
        source: "BMJ / PubMed",
        title:
          "Wang et al. – Effect of tai chi versus aerobic exercise for fibromyalgia: comparative effectiveness randomized controlled trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/29563100/",
      },
    ],
    related: [
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "Where guidelines put exercise first." },
      { title: "Pacing for pain", href: "/treatments/pacing-for-pain", blurb: "How a program survives a good day." },
      { title: "Physical & behavioral therapies", href: "/treatments/physical-and-behavioral-therapies", blurb: "The parent map of two levers." },
      { title: "CBT and mindfulness for pain", href: "/treatments/cbt-and-mindfulness-for-pain", blurb: "The other lever." },
    ],
  },

  {
    hub: HUB,
    slug: "pacing-for-pain",
    title: "Pacing for pain",
    seoTitle: "Pacing With Chronic Pain to Avoid a Crash",
    description:
      "Learn how the boom-bust cycle develops and how activity pacing uses a steady baseline and planned increases to manage daily tasks.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Pacing is staying active without the boom-bust cycle: find a baseline you can repeat on a bad day, keep it with dull consistency, then increase on a schedule. NICE's low-back guideline is built around staying active. Pacing is how staying active survives real life. It is not the same as doing less forever.",
    faqs: [
      {
        question: "What is pacing?",
        answer:
          "A planned amount of activity you can keep even on a bad day, increased by schedule rather than by how you feel. It stops good days from becoming overdrafts and bad days from stopping the program.",
      },
      {
        question: "Is pacing just doing less?",
        answer:
          "No. The point is a staircase that still goes up. Doing less forever is avoidance. Heroics then a crash is boom-bust. Pacing sits between them.",
      },
      {
        question: "How do I find a baseline?",
        answer:
          "The amount of walking, sitting, or chores you could repeat tomorrow if today is already a bad day. That number is usually smaller than a good-day personal best, which is the point.",
      },
      {
        question: "Is there a trial of pacing itself?",
        answer:
          "Pacing is a skill inside exercise and CBT programs more than a standalone drug-style trial. NICE still tells people with low back pain to stay active. This page is how that instruction survives a flare.",
      },
    ],
    references: [
      {
        source: "Mersey Care NHS Foundation Trust",
        title: "Pacing",
        url: "https://www.merseycare.nhs.uk/chronic-pain/pacing",
      },
      {
        source: "PubMed",
        title: "Effectiveness of Pacing as a Learned Strategy for People With Chronic Pain: A Systematic Review",
        url: "https://pubmed.ncbi.nlm.nih.gov/31120836/",
      },
      {
        source: "NICE",
        title: "Low back pain and sciatica in over 16s: assessment and management (NG59)",
        url: "https://www.nice.org.uk/guidance/ng59",
      },
      {
        source: "Cochrane / PubMed",
        title: "Hayden et al. – Exercise therapy for chronic low back pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/34580864/",
      },
      {
        source: "Annals of Internal Medicine / PubMed",
        title:
          "Qaseem et al. – Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
      },
    ],
    related: [
      { title: "Movement as medicine", href: "/treatments/movement-as-medicine", blurb: "What pacing is protecting." },
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "Stay-active advice only works if it survives a flare." },
      { title: "Physical & behavioral therapies", href: "/treatments/physical-and-behavioral-therapies", blurb: "The parent map." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Where boom-bust is a classic trap." },
    ],
  },

  {
    hub: HUB,
    slug: "cbt-and-mindfulness-for-pain",
    title: "CBT and mindfulness for pain",
    seoTitle: "CBT vs. Mindfulness for Chronic Pain",
    description:
      "Compare cognitive behavioral therapy and mindfulness training. See what a trial found when it tested both approaches for chronic low back pain.",
    status: "sourced",
    lastUpdated: "2026-11-27",
    answer:
      "Cognitive behavioral therapy (CBT) can help people practice new responses to pain. Mindfulness-based stress reduction (MBSR) trains attention. In a chronic low back pain trial, more people reported improved function with either program than with usual care at 26 weeks.",
    faqs: [
      {
        question: "Does CBT mean the pain is in my head?",
        answer:
          "No. It means pain runs on circuitry that learning can change. The trials measure pain and function, not a verdict on character.",
      },
      {
        question: "Is mindfulness as good as CBT?",
        answer:
          "At 26 weeks, the chronic low back pain trial found no statistically significant difference between CBT and mindfulness-based stress reduction. That leaves room for individual preferences and differences in response.",
      },
      {
        question: "What about ACT or sleep therapy?",
        answer:
          "Acceptance and commitment therapy aims at a life pain has shrunk, without waiting for pain to leave. CBT for insomnia treats the sleep half of the cycle. Cousins, not replacements.",
      },
      {
        question: "Do I still need exercise?",
        answer:
          "Yes. The plans that change lives pull both levers. This page is the brain-side one.",
      },
    ],
    references: [
      {
        source: "Cochrane / PubMed",
        title:
          "Williams et al. – Psychological therapies for the management of chronic pain (excluding headache) in adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/32794606/",
      },
      {
        source: "JAMA / PubMed",
        title:
          "Cherkin et al. – Effect of mindfulness-based stress reduction vs cognitive behavioral therapy or usual care on back pain and functional limitations",
        url: "https://pubmed.ncbi.nlm.nih.gov/27002445/",
      },
      {
        source: "BMJ / PubMed",
        title:
          "Kamper et al. – Multidisciplinary biopsychosocial rehabilitation for chronic low back pain: Cochrane systematic review and meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/25694111/",
      },
    ],
    related: [
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "The Cherkin trial population." },
      { title: "Pain and emotion", href: "/understanding-pain/pain-and-emotion", blurb: "Shared circuitry." },
      { title: "Physical & behavioral therapies", href: "/treatments/physical-and-behavioral-therapies", blurb: "The parent map." },
      { title: "Mind, brain, and new frontiers", href: "/future-of-pain-medicine/mind-and-brain", blurb: "Specialized imagery and newer retraining." },
      {
        title: "Attention and distraction",
        href: "/understanding-pain/attention-and-distraction",
        blurb: "Explore the role of attention in the experience of pain.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "complementary-pain-treatments",
    title: "Complementary treatments for pain",
    seoTitle: "Do Acupuncture, TENS and Chiropractic Care Ease Pain?",
    description:
      "Compare research on acupuncture, electrical nerve stimulation and spinal manipulation, including the size and limits of reported benefits.",
    status: "sourced",
    lastUpdated: "2026-11-27",
    answer:
      "Acupuncture, TENS, and spinal manipulation are widely used adjuncts with small average effects. Vickers' individual-patient meta-analysis found acupuncture beat sham and beat no acupuncture for several chronic pains; the extra versus sham was modest. TENS borrows gate control; chronic-pain reviews are mixed. Rubinstein found spinal manipulation for chronic low back pain has a small effect that may not be clinically important versus other care.",
    faqs: [
      {
        question: "Does acupuncture work, or is it placebo?",
        answer:
          "Vickers pooled about 18,000 people. True acupuncture beat sham and beat no acupuncture. The gap versus sham was small, so needling is more than placebo and also not most of the effect.",
      },
      {
        question: "Is TENS worth buying?",
        answer:
          "It is a low-risk home trial if it does not become the whole program. Cochrane overviews of TENS for chronic pain have not produced a strong, consistent claim.",
      },
      {
        question: "Does chiropractic fix the spine?",
        answer:
          "Rubinstein's Cochrane review found a small short-term effect versus other interventions for chronic low back pain that did not look clinically important. Hands-on care can still be a door into movement.",
      },
      {
        question: "What about supplements?",
        answer:
          "Mostly thin trials and real interaction potential. Name them to a clinician and pharmacist rather than filing under harmless.",
      },
      {
        question: "Should I skip physical therapy for these?",
        answer:
          "No. Small adjunct effects are not a reason to skip the active plan.",
      },
    ],
    references: [
      {
        source: "Arch Intern Med / PubMed",
        title: "Vickers et al. – Acupuncture for chronic pain: individual patient data meta-analysis",
        url: "https://pubmed.ncbi.nlm.nih.gov/22965186/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Gibson et al. – Transcutaneous electrical nerve stimulation (TENS) for chronic pain - an overview of Cochrane Reviews",
        url: "https://pubmed.ncbi.nlm.nih.gov/30941745/",
      },
      {
        source: "Cochrane / PubMed",
        title: "Rubinstein et al. – Spinal manipulative therapy for chronic low-back pain",
        url: "https://pubmed.ncbi.nlm.nih.gov/21328304/",
      },
    ],
    related: [
      { title: "Comparing your options", href: "/treatments/comparing-your-options", blurb: "How to size a modest claim." },
      { title: "Movement as medicine", href: "/treatments/movement-as-medicine", blurb: "The active plan these adjuncts should not replace." },
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "Where most of this evidence was gathered." },
      { title: "Physical & behavioral therapies", href: "/treatments/physical-and-behavioral-therapies", blurb: "The two-lever parent map." },
      {
        title: "Cannabis and cannabinoids",
        href: "/treatments/cannabis-and-cannabinoids",
        blurb: "Review the evidence and uncertainties around cannabis for pain.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "pain-medicines-and-kidney-disease",
    title: "Pain medicines and kidney disease",
    seoTitle: "Pain Medicines With Kidney Disease and What to Ask",
    description: "Learn why kidney function matters for pain medicines, how to spot NSAIDs in cold remedies and what to ask your pharmacist about sick days.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "With chronic kidney disease, some pain medicines can build up in the body. Others can affect blood flow to the kidneys. Your pharmacist and prescriber can review your latest kidney test, your full medicine list and what to do if you become dehydrated during an illness.",
    faqs: [
      {
        question: "What does eGFR mean on my lab report?",
        answer: "It stands for estimated glomerular filtration rate. It helps your care team estimate how well your kidneys filter blood and review medicines that leave the body through the kidneys.",
      },
      {
        question: "Why does my kidney team ask about cold medicine?",
        answer: "Some cold medicines contain an NSAID such as ibuprofen. Your pharmacist can check for ingredients that may affect kidney blood flow or overlap with a pain reliever.",
      },
      {
        question: "Does a change in eGFR mean I should stop my pain medicine?",
        answer: "A test result needs context. Ask the prescriber to review the result alongside your current medicines before making a change.",
      },
    ],
    references: [
      {
        source: "National Kidney Foundation",
        title: "Pain Medicines and Kidney Disease",
        url: "https://www.kidney.org/kidney-topics/pain-medicines-and-kidney-disease",
      },
      {
        source: "NIDDK",
        title: "Keeping Kidneys Safe: Smart Choices about Medicines",
        url: "https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe",
      },
      {
        source: "National Kidney Foundation",
        title: "Estimated Glomerular Filtration Rate (eGFR)",
        url: "https://www.kidney.org/kidney-topics/estimated-glomerular-filtration-rate-egfr",
      },
      ...kidneyReferences,
    ],
    answerFirst: [{
      id: "kidney-test",
      question: "What does my kidney test tell the pharmacist?",
      answer: "Your estimated glomerular filtration rate (eGFR) helps a pharmacist check how well your kidneys filter blood. Some medicines, including gabapentin, can stay in your body longer when kidney function declines. A single test cannot tell you how to change a prescription. Ask your prescriber to review it with you.",
      requiredQualifiers: ["A single test cannot", "Ask your prescriber"],
    }],
    studyTable: kidneyStudies,
    related: [
      {
        title: "Pain medicines and your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "Compare risks involving the kidneys, liver, heart and stomach.",
      },
      {
        title: "Acetaminophen and NSAIDs",
        href: "/treatments/acetaminophen-and-nsaids",
        blurb: "Learn how common pain relievers differ.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "Explore questions about joint pain and daily activities.",
      },
    ],
  },
  {
    hub: HUB,
    slug: "pain-medicines-and-liver-disease",
    title: "Pain medicines and liver disease",
    seoTitle: "Pain Medicines With Liver Disease and Cirrhosis",
    description: "Learn how to spot acetaminophen in combination products, what APAP means and what to ask your liver specialist about pain relief with cirrhosis.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "With liver disease, a medication review starts with the active ingredients in every product you use. Acetaminophen can appear in both pain relievers and cold remedies. A pharmacist can spot overlap, and your liver specialist can explain how your diagnosis affects your options. A possible overdose needs immediate medical help.",
    faqs: [
      {
        question: "Does APAP mean acetaminophen?",
        answer: "Yes. APAP is one abbreviation used on prescription labels. A pharmacist can help you check whether another product has the same ingredient.",
      },
      {
        question: "Can the package directions answer what is safe with cirrhosis?",
        answer: "Package directions cannot account for the severity of your liver disease or other medicines. Ask your liver specialist to review the specific product with you.",
      },
      {
        question: "What if I feel fine after a possible acetaminophen overdose?",
        answer: "Get medical help immediately. In the US, call Poison Help at 1-800-222-1222. Symptoms can be delayed or absent.",
      },
    ],
    references: [
      {
        source: "FDA",
        title: "Don’t Overuse Acetaminophen",
        url: "https://www.fda.gov/consumers/consumer-updates/dont-overuse-acetaminophen",
      },
      {
        source: "American College of Gastroenterology",
        title: "Medications & Liver",
        url: "https://gi.org/topics/medications-and-the-liver/",
      },
      {
        source: "FDA",
        title: "Acetaminophen",
        url: "https://www.fda.gov/drugs/information-drug-class/acetaminophen",
      },
      ...liverReferences,
    ],
    answerFirst: [{
      id: "two-labels",
      question: "Why compare a cold remedy with a pain reliever?",
      answer: "A cold remedy and a pain reliever can both contain acetaminophen. Check the active ingredients on each label, even when the brand names differ. Ask a pharmacist about ingredients you do not recognize. If you suspect an overdose, get medical help immediately, even if you feel well.",
      requiredQualifiers: ["suspect an overdose", "get medical help immediately", "even if you feel well"],
    }],
    studyTable: liverStudies,
    related: [
      {
        title: "Pain medicines and your organs",
        href: "/treatments/medication-organ-safety",
        blurb: "Compare risks involving the kidneys, liver, heart and stomach.",
      },
      {
        title: "Acetaminophen and NSAIDs",
        href: "/treatments/acetaminophen-and-nsaids",
        blurb: "Learn how common pain relievers differ.",
      },
      {
        title: "Arthritis pain",
        href: "/conditions/arthritis-pain",
        blurb: "Explore questions about joint pain and daily activities.",
      },
    ],
  },
];
