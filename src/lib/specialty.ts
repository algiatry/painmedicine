import { papers } from "./figureSources";
import type { Article } from "./understanding";

/**
 * "What Is Pain Medicine?" specialty explainers – spoke pages under the
 * /what-is-pain-medicine hub.
 *
 * These are NAVIGATIONAL/FACTUAL pages about the specialty itself – how
 * physicians train, how team-based care is organized, what a first visit
 * looks like, and how to recognize a credentialed practice. Like /find-help,
 * they contain no clinical guidance (no treatment recommendations, no
 * dosing), so per the review model they ship as `status: "sourced"` with the
 * honest byline rather than being held for clinical review.
 *
 * The prose + figures live in matching components under
 * src/components/specialty/.
 */

const HUB = "what-is-pain-medicine" as const;
const LAST_UPDATED = "2026-08-27";

export const SPECIALTY_ARTICLES: Article[] = [
  {
    hub: HUB,
    slug: "when-to-see-a-pain-specialist",
    title: "When Should You See a Pain Management Specialist? Signs It’s Time to Ask for a Referral",
    seoTitle: "When Should You See a Pain Specialist?",
    description: "Pain disrupting sleep or work? Learn when to ask for a pain specialist referral, when to seek urgent care and what to ask if advised to wait.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "Ask about a pain specialist if pain is severe, keeps interrupting daily life or remains hard to manage despite treatment. You can raise the question before three months. New or worsening symptoms may need assessment sooner than a routine referral.",
    faqs: [
      { question: "Can I ask for a referral at my first appointment?", answer: "Yes. Describe the severity and impact of your pain. Your clinician can discuss which service might help and whether an assessment or treatment is needed first." },
      { question: "Do I have to try every treatment first?", answer: "You can discuss a referral while treatment is underway. Ask the clinic and your health plan what documentation they require and whether you need a referral before booking." },
      { question: "What if my pain changes while I wait?", answer: "Contact your current care team for reassessment. Seek urgent or emergency care for warning signs instead of waiting for the specialist visit." },
    ],
    references: [
      { source: "NICE", title: "Neuropathic pain in adults: specialist referral and clinical reviews", url: "https://www.nice.org.uk/guidance/cg173/chapter/Recommendations" },
      { source: "NICE", title: "Chronic pain in over 16s: assessment, care planning and flare-ups", url: "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations" },
      { source: "NICE", title: "Rheumatoid arthritis in adults: referral and diagnosis", url: "https://www.nice.org.uk/guidance/ng100/chapter/Recommendations" },
      { source: "NHS", title: "How to get NHS help for your pain", url: "https://www.nhs.uk/live-well/pain/how-to-get-nhs-help-for-your-pain/" },
      { source: "HealthCare.gov", title: "Referral", url: "https://www.healthcare.gov/glossary/referral/" },
      { source: "NHS", title: "Heart attack", url: "https://www.nhs.uk/conditions/heart-attack/" },
      { source: "NHS", title: "Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
      { source: "NHS", title: "Back pain", url: "https://www.nhs.uk/conditions/back-pain/" },
      { source: "NHS", title: "Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
      { source: "PubMed", title: "Waiting for multidisciplinary chronic pain services: A prospective study over 2.5 years", url: "https://pubmed.ncbi.nlm.nih.gov/29322830/" },
    ],
    answerFirst: [{
      id: "timing",
      question: "Do I have to wait three months?",
      answer: "You can ask about a referral before three months, especially if pain disrupts sleep, work or basic activities. The three-month mark helps describe chronic pain. Clinic and insurance requirements vary. Ask who will reassess you while you wait and which changes need urgent attention.",
      requiredQualifiers: ["before three months", "requirements vary"],
    }],
    studyTable: {
      kind: "studies",
      id: "timing-study",
      caption: "Waiting for pain care",
      rows: [{
        topic: "Australian waiting list study",
        measure: "Researchers followed 339 people waiting for one Australian pain service. Over longer waits, pain interfered more with daily life even though pain intensity did not increase.",
        limit: "This observational study cannot set a safe waiting period for an individual.",
        source: "https://pubmed.ncbi.nlm.nih.gov/29322830/",
      }],
    },
    related: [
      { title: "Choosing a specialist", href: "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain", blurb: "Compare specialties and check referral requirements." },
      { title: "What a pain doctor does", href: "/what-is-pain-medicine/what-does-a-pain-management-doctor-do", blurb: "See how a specialist can help review a treatment plan." },
      { title: "Your first visit", href: "/what-is-pain-medicine/your-first-visit", blurb: "Prepare records and questions for your appointment." },
    ],
  },
  {
    hub: HUB,
    slug: "what-kind-of-doctor-should-i-see-for-pain",
    title: "What Kind of Doctor Should I See for Pain? A Guide to Specialists and Referrals",
    seoTitle: "What Kind of Doctor Should I See for Pain?",
    description: "Compare pain specialists, neurologists, rheumatologists, physiatrists and orthopedists. Learn where to start and how to ask for a referral.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "For nonurgent pain with no clear cause, primary care is a good place to start. The right specialist depends on what you need help with, such as identifying a nerve problem, restoring movement or managing persistent pain.",
    faqs: [
      { question: "Can I see a pain specialist without a referral?", answer: "It depends on the clinic and your health plan. Ask the office what records it requires and check with your insurer before scheduling." },
      { question: "Should I see a neurologist or a pain doctor?", answer: "A neurologist can investigate suspected nerve problems. A pain physician can help evaluate and manage ongoing pain. Some neurologists also specialize in pain medicine." },
      { question: "Is a physiatrist a physical therapist?", answer: "A physiatrist is a physician trained in physical medicine and rehabilitation. They often work with physical therapists and other professionals on a shared plan to improve function." },
    ],
    references: [
      { source: "MedlinePlus", title: "Choosing a primary care provider", url: "https://medlineplus.gov/ency/article/001939.htm" },
      { source: "ABMS", title: "American Board of Internal Medicine: rheumatology", url: "https://abms.org/member-board/american-board-of-internal-medicine/" },
      { source: "NHS", title: "Peripheral neuropathy", url: "https://www.nhs.uk/conditions/peripheral-neuropathy/" },
      { source: "AAPM&R", title: "What is physiatry?", url: "https://www.aapmr.org/about-physiatry/about-physical-medicine-rehabilitation/what-is-physiatry" },
      { source: "ABMS", title: "American Board of Orthopaedic Surgery", url: "https://abms.org/member-board/american-board-of-orthopaedic-surgery/" },
      { source: "ABMS", title: "American Board of Anesthesiology: pain medicine", url: "https://abms.org/member-board/american-board-of-anesthesiology/" },
      { source: "HealthCare.gov", title: "Referral", url: "https://www.healthcare.gov/glossary/referral/" },
      { source: "HealthCare.gov", title: "Prior authorization", url: "https://www.healthcare.gov/glossary/prior-authorization/" },
      { source: "PubMed", title: "Comparison of stratified primary care management for low back pain with current best practice (STarT Back): a randomised controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/21963002/" },
    ],
    answerFirst: [{
      id: "referral",
      question: "Do I need a referral?",
      answer: "Check with both the clinic and your health plan before booking. Ask whether the specific clinician and location are in network, whether you need a referral and what records to send. Prior authorization is a separate step. Approval does not guarantee payment for a visit or procedure.",
      requiredQualifiers: ["both the clinic and your health plan", "does not guarantee payment"],
    }],
    studyTable: {
      kind: "studies",
      id: "referral-study",
      caption: "Matching care to back pain needs",
      rows: [{
        topic: "STarT Back trial",
        measure: "An English trial assigned 851 people with back pain to care matched to their risk of ongoing disability or to usual care. Researchers compared disability scores over time.",
        limit: "The study tested a care pathway for back pain. It cannot identify the right specialist for every type of pain.",
        source: "https://pubmed.ncbi.nlm.nih.gov/21963002/",
      }],
    },
    related: [
      { title: "The pain team", href: "/what-is-pain-medicine/the-pain-team", blurb: "Explore how different professionals work together." },
      { title: "Choosing a pain clinic", href: "/what-is-pain-medicine/pain-clinics-vs-pain-medicine", blurb: "Compare services and questions to ask." },
      { title: "Your first visit", href: "/what-is-pain-medicine/your-first-visit", blurb: "Prepare for an appointment." },
    ],
  },
  {
    hub: HUB,
    slug: "what-does-a-pain-management-doctor-do",
    title: "What Does a Pain Management Doctor Actually Do? Treatments, Tests and What to Expect",
    seoTitle: "What Does a Pain Management Doctor Do?",
    description: "Learn how a pain doctor evaluates symptoms, decides whether tests could help, discusses treatments and tracks progress with you at follow-up.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer: "A pain management doctor evaluates what may be causing pain and helps you choose a plan for relief and daily activities. They may review medicines, coordinate rehabilitation, recommend a test or discuss a procedure. Ask who will follow up and how you will judge progress.",
    faqs: [
      { question: "Does seeing a pain doctor mean I need injections?", answer: "No. Your options depend on your symptoms, goals and the services the clinic offers. Ask about the purpose of any proposed injection, possible benefits and harms, and alternatives." },
      { question: "Will the pain doctor take over my prescriptions?", answer: "That depends on the clinic and your care plan. Confirm who will handle prescriptions and refills before your current supply runs low." },
      { question: "Can a pain doctor help if my MRI was normal?", answer: "Yes. A doctor can review how the scan fits your symptoms and exam, explore other explanations and work with you on relief and function." },
    ],
    references: [
      { source: "ABMS", title: "American Board of Anesthesiology: pain medicine", url: "https://abms.org/member-board/american-board-of-anesthesiology/" },
      { source: "NICE", title: "Chronic pain in over 16s: assessment and care planning", url: "https://www.nice.org.uk/guidance/ng193/chapter/Recommendations" },
      { source: "NICE", title: "Low back pain and sciatica: imaging and management", url: "https://www.nice.org.uk/guidance/ng59/chapter/Recommendations" },
      { source: "NHS", title: "How to get NHS help for your pain", url: "https://www.nhs.uk/live-well/pain/how-to-get-nhs-help-for-your-pain/" },
      { source: "RadiologyInfo.org", title: "Nerve block", url: "https://www.radiologyinfo.org/en/info/nerveblock" },
      { source: "CDC", title: "Clinical practice guideline for prescribing opioids for pain, 2022", url: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
      { source: "PubMed", title: "Development and initial validation of the PEG, a three-item scale assessing pain intensity and interference", url: "https://pubmed.ncbi.nlm.nih.gov/19418100/" },
    ],
    answerFirst: [{
      id: "assessment",
      question: "How does the doctor assess my pain?",
      answer: "A pain doctor may ask how your symptoms began, examine movement and sensation, and review previous treatments. Bring a medication list and one activity you want to regain. A pain score alone cannot show how your day has changed. Ask how you will measure progress together.",
      requiredQualifiers: ["may ask", "score alone cannot"],
    }],
    studyTable: {
      kind: "studies",
      id: "assessment-study",
      caption: "Tracking daily function",
      rows: [{
        topic: "PEG questionnaire",
        measure: "Researchers tested three questions about pain intensity, enjoyment of life and general activity in two groups of patients.",
        limit: "The PEG can help track changes. It cannot diagnose the cause of pain or choose a treatment.",
        source: "https://pubmed.ncbi.nlm.nih.gov/19418100/",
      }],
    },
    related: [
      { title: "Choosing a specialist", href: "/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain", blurb: "Compare specialties and plan a referral." },
      { title: "Your first visit", href: "/what-is-pain-medicine/your-first-visit", blurb: "Prepare records and questions for your appointment." },
      { title: "The pain team", href: "/what-is-pain-medicine/the-pain-team", blurb: "Meet the professionals who can help carry out your plan." },
    ],
  },
  {
    hub: HUB,
    slug: "how-pain-physicians-train",
    title: "How pain physicians train",
    seoTitle: "How to Check a Pain Doctor’s Training",
    description:
      "Follow the path from residency to pain medicine fellowship and board exams. Learn how to verify a specialist’s credentials.",
    status: "sourced",
    lastUpdated: LAST_UPDATED,
    answer:
      "A pain physician trains for about nine years after college: four years of medical school, a four-year residency, most often anesthesiology, physical medicine & rehabilitation, neurology, or psychiatry, then a 12-month ACGME-accredited pain medicine fellowship. Board certification runs through a single shared exam administered by the American Board of Anesthesiology since 1993, with six ABMS boards certifying to the same standard.",
    faqs: [
      {
        question: "How many years does a pain specialist train?",
        answer:
          "About nine years after college: four years of medical school, a four-year residency (anesthesiology, physical medicine & rehabilitation, neurology, and psychiatry all run four years), and then a 12-month fellowship accredited by the ACGME devoted entirely to pain medicine.",
      },
      {
        question: "How do I check whether a doctor is board-certified in pain medicine?",
        answer:
          "Use the ABMS's free “Is My Doctor Certified?” lookup, reached from abms.org/verify-certification, to confirm the pain medicine subspecialty certificate, and your state medical board's site to confirm the license and check disciplinary history. Both take minutes and are exactly what the credential system is built for.",
      },
      {
        question: "Is “board-certified in pain medicine” a single credential?",
        answer:
          "The ABMS-recognized version is one standard: a shared exam developed and administered by the American Board of Anesthesiology, with six ABMS member boards (anesthesiology, PM&R, psychiatry & neurology, emergency medicine, family medicine, and radiology) certifying their own physicians to the same passing bar. Other pain “boards” exist outside the ABMS system; some institutions recognize them, some do not.",
      },
    ],
    references: [
      {
        source: "ACGME",
        title: "Program Requirements for Graduate Medical Education in Pain Medicine",
        url: "https://www.acgme.org/globalassets/pfassets/programrequirements/2025-reformatted-requirements/530_painmedicine_2025_reformatted.pdf",
      },
      {
        source: "ABMS",
        title:
          "ABMS Member Board Requirements for Initial Certification in a Subspecialty (2025; archived copy)",
        url: "https://web.archive.org/web/20260821214518/https://www.abms.org/wp-content/uploads/2025/06/Requirements-for-Initial-Certification-Subspecialty_V2_20250613.pdf",
      },
      {
        source: "American Board of Anesthesiology",
        title: "Pain Medicine Exam – certification since 1993",
        url: "https://www.theaba.org/subspecialty-exam-type/pain-medicine-exam/",
      },
      {
        source: "ABPMR",
        title: "Pain Medicine subspecialty certification",
        url: "https://www.abpmr.org/Subspecialties/Pain",
      },
      {
        source: "J Anesth Hist / PubMed",
        title:
          "Owens & Abram – The Genesis of Pain Medicine as a Subspecialty in Anesthesiology",
        url: "https://pubmed.ncbi.nlm.nih.gov/32473761/",
      },
      {
        source: "ACGME",
        title: "Data Resource Book, Academic Year 2023–2024 – program and fellow counts",
        url: "https://www.acgme.org/globalassets/pfassets/publicationsbooks/dataresourcebook2023-2024.pdf",
      },
      {
        source: "ABMS",
        title: "Verify Certification – Is My Doctor Certified?",
        url: "https://www.abms.org/verify-certification/",
      },
      {
        source: "NIH / NLM",
        title:
          "How to find out if a physician is licensed and board certified",
        url: "https://support.nlm.nih.gov/knowledgebase/article/KA-04429/en-us",
      },
    ],
    related: [
      {
        title: "The pain team",
        href: "/what-is-pain-medicine/the-pain-team",
        blurb: "What all that training leads: a multidisciplinary care model.",
      },
      {
        title: "Pain clinics vs. pain medicine",
        href: "/what-is-pain-medicine/pain-clinics-vs-pain-medicine",
        blurb: "Why the credential matters when anyone can hang a “pain clinic” sign.",
      },
      {
        title: "Find help",
        href: "/find-help",
        blurb: "Step-by-step credential verification, with the lookup links.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "the-pain-team",
    title: "The pain team",
    seoTitle: "Who Is on Your Pain Care Team?",
    description:
      "Meet the professionals involved in pain care and learn how multidisciplinary and interdisciplinary teams coordinate treatment.",
    status: "sourced",
    lastUpdated: LAST_UPDATED,
    answer:
      "Modern pain care is built around a team – physician, nurse, physical therapist, pain psychologist, and often a pharmacist and social worker, because chronic pain involves biology, psychology, and life circumstances together. Randomized-trial evidence shows this coordinated, biopsychosocial approach improves pain and function more than usual care for chronic low back pain.",
    faqs: [
      {
        question: "Why does my pain clinic want me to see a psychologist?",
        answer:
          "Because pain is defined as a sensory and emotional experience, and pain-processing and emotion-processing brain circuits overlap. A pain psychologist works on that circuitry – sleep, stress, fear of movement, pacing, with evidence-based tools. It is a standard part of good pain care, not a suggestion that your pain is imaginary.",
      },
      {
        question: "Does team-based pain care work better?",
        answer:
          "For chronic low back pain, a large systematic review found moderate-quality evidence that multidisciplinary biopsychosocial rehabilitation improves pain and day-to-day function more than usual care, and roughly doubles the odds of being at work compared with physical treatment alone. The effects are meaningful but modest – a team is an advantage, not a magic wand.",
      },
      {
        question: "What is the difference between “multidisciplinary” and “interdisciplinary” care?",
        answer:
          "Same professions, different wiring. Multidisciplinary means several disciplines treat you, possibly separately. Interdisciplinary, the aspirational standard, means they meet regularly, share one biopsychosocial assessment and one set of goals, and include you in the decisions. When you're evaluating a program, it is fair to ask which one it really is.",
      },
    ],
    references: [
      {
        source: "Science / PubMed",
        title: "Engel – The need for a new medical model: a challenge for biomedicine (1977)",
        url: "https://pubmed.ncbi.nlm.nih.gov/847460/",
      },
      {
        source: "Psychol Bull / PubMed",
        title:
          "Gatchel et al. – The biopsychosocial approach to chronic pain: scientific advances and future directions",
        url: "https://pubmed.ncbi.nlm.nih.gov/17592957/",
      },
      {
        source: "BMJ / PMC",
        title:
          "Kamper et al. – Multidisciplinary biopsychosocial rehabilitation for chronic low back pain: Cochrane systematic review and meta-analysis",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4353283/",
      },
      {
        source: "CDC / PMC",
        title:
          "Dowell et al. – CDC Clinical Practice Guideline for Prescribing Opioids for Pain, 2022",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/",
      },
      {
        source: "IASP",
        title: "IASP Terminology – multidisciplinary and interdisciplinary treatment",
        url: "https://www.iasp-pain.org/resources/terminology/",
      },
      {
        source: "IASP",
        title: "Pain Treatment Services – IASP guidelines",
        url: "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/",
      },
      {
        source: "Cleveland Clinic",
        title: "Pain Management – who is on a pain management team",
        url: "https://my.clevelandclinic.org/health/treatments/21514-pain-management",
      },
    ],
    related: [
      {
        title: "Your first visit",
        href: "/what-is-pain-medicine/your-first-visit",
        blurb: "What meeting this team for the first time looks like.",
      },
      {
        title: "Pain and emotion",
        href: "/understanding-pain/pain-and-emotion",
        blurb: "The shared circuitry that makes the psychologist part of pain care.",
      },
      {
        title: "Find help",
        href: "/find-help",
        blurb: "How to find and verify a credentialed pain specialist.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "your-first-visit",
    title: "Your first visit",
    seoTitle: "Your First Pain Clinic Visit and How to Prepare",
    description:
      "Find out what to bring, how long the appointment may take and what to expect from the questionnaires, medical history and physical exam.",
    status: "sourced",
    lastUpdated: LAST_UPDATED,
    answer:
      "A first pain-medicine evaluation is longer and more thorough than a routine appointment, often one to three hours. Expect a detailed history, a physical and neurological exam, review of your records and imaging, and questions about sleep, mood, and daily function. It ends with a treatment plan built with you and shared with your primary care clinician.",
    faqs: [
      {
        question: "How long will my first pain appointment take?",
        answer:
          "Plan for substantially longer than a routine visit, often one to three hours. Major centers tell patients to expect two to three, especially if testing is involved. The length is the point: a thorough first evaluation is how a pain specialist works out which mechanisms are driving your pain.",
      },
      {
        question: "What should I bring to a pain clinic appointment?",
        answer:
          "A complete medication list with doses (including what you've already tried), records and imaging from other clinicians or contact details so they can be sent, your referring doctor's information, your insurance card, and any pain diary or notes on how pain affects your days. Many clinics also ask you to complete a detailed questionnaire before or at the visit.",
      },
      {
        question: "Why did they check a prescription database and ask about a urine test?",
        answer:
          "Those are safety practices recommended by the CDC's 2022 prescribing guideline – reviewing state prescription-monitoring data, discussing risks, offering naloxone, and sometimes toxicology testing. They are signs of a careful, guideline-following clinic and are applied as routine safety habits, not as accusations.",
      },
    ],
    references: [
      {
        source: "Cleveland Clinic",
        title: "Pain Management – what to expect at your appointment",
        url: "https://my.clevelandclinic.org/departments/anesthesiology/depts/pain-management/patient-education/what-to-expect",
      },
      {
        source: "Cleveland Clinic",
        title: "Pain Management – how pain is evaluated",
        url: "https://my.clevelandclinic.org/health/treatments/21514-pain-management",
      },
      {
        source: "Stanford Medicine",
        title: "Pain Management Center – planning your visit",
        url: "https://med.stanford.edu/pain/patients/planning-your-visit.html",
      },
      {
        source: "NCBI StatPearls",
        title: "Pain Assessment",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK556098/",
      },
      {
        source: "MD Anderson",
        title: "The Brief Pain Inventory – symptom assessment tool",
        url: "https://www.mdanderson.org/research/departments-labs-institutes/departments-divisions/symptom-research/symptom-assessment-tools/brief-pain-inventory.html",
      },
      {
        source: "CDC / PMC",
        title:
          "Dowell et al. – CDC Clinical Practice Guideline for Prescribing Opioids for Pain, 2022",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/",
      },
      papers.assessment.reference,
    ],
    related: [
      {
        title: "The pain team",
        href: "/what-is-pain-medicine/the-pain-team",
        blurb: "The people you'll meet, and why each one is there.",
      },
      {
        title: "Measuring pain",
        href: "/understanding-pain/measuring-pain",
        blurb: "How to describe your pain so the evaluation really captures it.",
      },
      {
        title: "Find help",
        href: "/find-help",
        blurb: "Questions worth asking, and how to verify credentials first.",
      },
      {
        title: "Choosing a pain clinic",
        href: "/what-is-pain-medicine/pain-clinics-vs-pain-medicine",
        blurb: "What to look for when comparing clinics before a visit.",
      },
    ],
  },

  {
    hub: HUB,
    slug: "pain-clinics-vs-pain-medicine",
    title: "Pain clinics vs. pain medicine",
    seoTitle: "How to Evaluate a Pain Clinic",
    description:
      "Learn the difference between a clinic name and board certification in pain medicine. See what to ask about training, safety and follow-up care.",
    status: "sourced",
    lastUpdated: "2026-12-29",
    answer:
      "Ask who will evaluate you, how to verify their training and who will follow up. Check the physician’s license and board certification separately. Before booking, ask what the visit costs, which records the clinic needs and how it will share the plan with your usual clinician.",
    faqs: [
      { question: "Is every pain clinic run by a pain specialist?", answer: "A clinic name cannot tell you who will evaluate you. Ask for the clinician’s name, professional role and training before booking." },
      { question: "What credentials should I look for?", answer: "For a US physician, check the state medical board for license status and any public disciplinary actions. If the physician lists board certification in pain medicine, confirm that specific credential with the issuing board." },
      { question: "What should I ask about prescribing?", answer: "Ask what benefit to expect, how the team checks for side effects and interactions, and who handles refills. Confirm when you will review the plan together." },
    ],
    references: [
      {
        source: "ABMS",
        title: "What is ABMS Board Certification?",
        url: "https://abms.org/board-certification/",
      },
      {
        source: "ABMS",
        title: "The 24 Member Boards of the American Board of Medical Specialties",
        url: "https://www.abms.org/member-boards/",
      },
      {
        source: "CDC / PMC",
        title:
          "Dowell et al. – CDC Clinical Practice Guideline for Prescribing Opioids for Pain, 2022",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/",
      },
      {
        source: "IASP",
        title: "Pain Treatment Services – IASP guidelines",
        url: "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/",
      },
      {
        source: "NIH / NLM",
        title: "How to find out if a physician is licensed and board certified",
        url: "https://support.nlm.nih.gov/knowledgebase/article/KA-04429/en-us",
      },
      { source: "FSMB", title: "Contact a State Medical Board", url: "https://www.fsmb.org/contact-a-state-medical-board" },
      { source: "ABMS", title: "Certification Matters", url: "https://www.certificationmatters.org/" },
      { source: "PubMed", title: "Collaborative care for chronic pain in primary care: a cluster randomized trial", url: "https://pubmed.ncbi.nlm.nih.gov/19318652/" },
    ],
    answerFirst: [{
      id: "training",
      question: "How can I check a pain physician’s credentials?",
      answer: "Ask for the physician’s full name, practice location and certifying board. In the US, check the state medical board for license status and public disciplinary information. Check board certification separately and look for Pain Medicine by name. A clinic name alone cannot confirm either credential.",
      requiredQualifiers: ["separately", "cannot confirm either credential"],
    }],
    studyTable: {
      kind: "studies",
      id: "training-study",
      caption: "Coordinated care",
      rows: [{
        topic: "Collaborative care trial",
        measure: "Researchers compared collaborative care with usual care for 401 patients at five US Veterans Affairs primary care clinics. The team tracked symptoms and shared recommendations with clinicians.",
        limit: "This trial studied a care model. It cannot verify a physician’s credentials or rate a particular clinic.",
        source: "https://pubmed.ncbi.nlm.nih.gov/19318652/",
      }],
    },
    related: [
      {
        title: "Find help",
        href: "/find-help",
        blurb: "The full verification walkthrough, and the red flags in detail.",
      },
      {
        title: "How pain physicians train",
        href: "/what-is-pain-medicine/how-pain-physicians-train",
        blurb: "What the credential you're verifying represents.",
      },
      {
        title: "Your first visit",
        href: "/what-is-pain-medicine/your-first-visit",
        blurb: "What a thorough evaluation looks like from the inside.",
      },
    ],
  },
];
