import { papers } from "./figureSources";
import { drugProfiles } from "./drugProfiles";
import type { Article } from "./understanding";


/**
 * "Future of Pain Medicine" spoke pages. Same Article shape as the
 * Understanding Pain explainers (see understanding.ts): status "sourced",
 * honest byline, cited references. These are forward-looking FACTUAL REPORTING
 * on the research pipeline – not clinical advice and not endorsement of any
 * investigational therapy.
 */
export const FUTURE_ARTICLES: Article[] = [
  {
    hub: "future-of-pain-medicine",
    slug: "pipeline",
    title: "The pain treatment pipeline",
    seoTitle: "New Pain Medicines and Devices in Clinical Trials",
    description:
      "Compare pain treatments by trial stage and FDA status. See what researchers are testing with VX-993 and which use of suzetrigine the FDA approved.",
    status: "sourced",
    lastUpdated: "2026-12-23",
    answer:
      "A trial tests whether a treatment helps a particular group of people. An FDA approval specifies who can use it and for what purpose. For example, suzetrigine (Journavx) is approved for moderate to severe acute pain in adults. VX-993 is a different drug still under study.",
    faqs: [
      {
        question: "Is cebranopadol FDA approved?",
        answer:
          "No. On 9 November 2026 Adneuris Therapeutics, a Tris Pharma company, submitted a New Drug Application for moderate-to-severe acute pain in adults. The FDA has about 60 days to decide whether to accept that file. A submitted application is not an approval, and the drug is not a prescription treatment. It still acts on the µ-opioid receptor, so it is opioid-adjacent, not opioid-free.",
      },
      {
        question: "What is VX-993?",
        answer:
          "VX-993 is Vertex's next selective NaV1.8 blocker, in the same class as suzetrigine. It is not approved. Vertex stopped developing it as an acute-pain monotherapy after a Phase 2 study missed its primary endpoint in August 2025. A Phase 2 study in diabetic peripheral neuropathy is on track to finish enrollment by the end of 2026, with results expected in mid-2027, according to Vertex's 2 November 2026 update.",
      },
      {
        question:
          "Which companies are researching new approaches to non-opioid pain treatment?",
        answer:
          "On this page: Vertex (suzetrigine and VX-993), Grünenthal (resiniferatoxin), Lexicon (pilavapadin), Levicept (LEVI-04), Dogwood Therapeutics (Halneuron, a purified tetrodotoxin for chemotherapy-induced nerve pain), Sangamo (ST-503; the Phase 1/2 study is listed as suspended while Sangamo seeks a new sponsor), and Saluda Medical (the Evoke stimulator). Adneuris Therapeutics, a Tris Pharma company, is developing cebranopadol, which is opioid-adjacent rather than opioid-free, and is not approved. Pfizer and Lilly's tanezumab was discontinued in 2021. The tracker also includes Pfizer’s rimegepant for migraine. Rimegepant, suzetrigine and Evoke have FDA approval for their specific labeled uses. This is not every company in the field.",
      },
      {
        question: "Does a drug being “in the pipeline” mean I can get it?",
        answer:
          "Usually no. Most entries here are still in clinical trials and are not available as prescription treatments, and most investigational drugs never reach the market at all. Only entries marked “Approved” are cleared for use, and even then only for the specific condition on their label. A filed application, such as cebranopadol's, is not an approval. Ask your clinician what is available for your situation.",
      },
      {
        question: "What do the trial phases mean?",
        answer:
          "Phase 1 tests safety in a small group. Phase 2 looks for early signs the treatment works and refines the dose. Phase 3 is the large, pivotal test against placebo or standard care that regulators weigh for approval. “Approved” means the FDA has cleared it. Each phase is a filter – many candidates stop here.",
      },
      {
        question: "Why include treatments that failed?",
        answer:
          "Because a pipeline includes its setbacks. Failures like tanezumab and the halted acute-pain arm of VX-993 shaped the field and explain why today's candidates are designed the way they are. Showing only the wins would misrepresent how slow and uncertain drug development really is.",
      },
    ],
    references: [
      { source: "FDA", title: "Drug Trials Snapshots: Journavx", url: "https://www.fda.gov/drugs/drug-trials-snapshots/drug-trials-snapshots-journavx" },
      {
        source: "PubMed",
        title: "Mayorga et al. – Randomized single-dose study of mavatrep for painful knee osteoarthritis",
        url: "https://pubmed.ncbi.nlm.nih.gov/28850367/",
      },
      {
        source: "PubMed",
        title: "Manitpisitkul et al. – Multiple-dose double-blind randomized study of mavatrep (JNJ-39439335)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29794306/",
      },
      {
        source: "U.S. FDA",
        title:
          "FDA guidance – Development of Non-Opioid Analgesics for Chronic Pain",
        url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/development-non-opioid-analgesics-chronic-pain",
      },
      {
        source: "NIH",
        title: "ClinicalTrials.gov – registry of clinical studies",
        url: "https://clinicaltrials.gov/",
      },
      {
        source: "IASP",
        title:
          "FDA Approves Non-Opioid Treatment for Moderate-to-Severe Acute Pain",
        url: "https://www.iasp-pain.org/publications/iasp-news/fda-approves-non-opioid-treatment-for-moderate-to-severe-acute-pain/",
      },
      {
        source: "Adneuris Therapeutics",
        title:
          "NDA submission for cebranopadol in moderate-to-severe acute pain (9 Nov 2026)",
        url: "https://www.biospace.com/press-releases/adneuris-therapeutics-reaches-key-regulatory-milestone-with-fda-submission-of-new-drug-application-for-cebranopadol-in-moderate-to-severe-acute-pain",
      },
      {
        source: "Dogwood Therapeutics",
        title:
          "Halneuron meets primary endpoint in Phase 2b CINP study (23 Nov 2026)",
        url: "https://www.globenewswire.com/news-release/2026/11/23/3408242/0/en/dogwood-therapeutics-announces-halneuron-meets-primary-endpoint-with-statistically-significant-pain-reduction-vs-placebo-in-phase-2b-study-of-chemotherapy-induced-neuropathic-pain.html",
      },
      {
        source: "Vertex Pharmaceuticals",
        title: "Third-quarter 2026 results – JOURNAVX and VX-993 (2 Nov 2026)",
        url: "https://news.vrtx.com/news-releases/news-release-details/vertex-reports-third-quarter-2026-financial-results",
      },
    ],
    related: [
      {
        title: "The future of pain medicine",
        href: "/future-of-pain-medicine",
        blurb: "How the whole field is changing – the hub this tracker sits in.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "Why new drugs target specific pain mechanisms.",
      },
      {
        title: "Diabetic neuropathy",
        href: "/conditions/diabetic-neuropathy",
        blurb:
          "The nerve pain VX-993 and pilavapadin are being studied for, and what is available now.",
      },
      {
        title: "Suzetrigine (Journavx)",
        href: "/treatments/suzetrigine",
        blurb: "What the approval covers and where evidence is limited.",
      },
    ],
  },

  {
    hub: "future-of-pain-medicine",
    slug: "regenerative-medicine",
    title: "Regenerative medicine for pain",
    seoTitle: "PRP, Stem Cells and Prolotherapy for Knee Pain",
    description: "Compare PRP, stem cells, exosomes and prolotherapy for knee pain. See how much relief lasted and how research teams measured quality of life worldwide.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Some people with knee osteoarthritis report less pain after injections sold as regenerative medicine. The extra relief compared with placebo varies by product and may fade. Evidence for lasting improvements in quality of life is limited. Feeling better alone cannot show that cartilage has grown back.",
    faqs: [
      { question: "Will PRP regrow knee cartilage?", answer: "In the RESTORE trial, people receiving PRP and saline had similar changes in cartilage volume after a year. Pain relief alone cannot establish tissue repair." },
      { question: "Which injection gives the longest relief?", answer: "Trials used different products, patient groups and follow-up times. A positive result at one year in one study cannot establish that a treatment lasts longer than another tested elsewhere." },
      { question: "Can I use knee studies to decide about tendon pain?", answer: "Look for trials of your specific tendon problem. In a UK trial of chronic midportion Achilles pain, one PRP injection showed no clear benefit over a sham procedure at six months." },
    ],
    references: [
      { source: "PubMed", title: "Effect of Intra-articular Platelet-Rich Plasma vs Placebo Injection on Pain and Medial Tibial Cartilage Volume in Patients With Knee Osteoarthritis: The RESTORE Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/34812863/" },
      { source: "PubMed", title: "Efficacy of intra-articular platelet-rich plasma compared with placebo in knee osteoarthritis: A systematic review and meta-analysis", url: "https://pubmed.ncbi.nlm.nih.gov/40653151/" },
      { source: "PubMed", title: "Younger age and platelet-rich plasma characteristics influence short-term outcomes in knee osteoarthritis, but independent effects remain uncertain: A systematic review with meta-analysis and meta-regression of placebo-controlled randomised trials", url: "https://pubmed.ncbi.nlm.nih.gov/42605960/" },
      { source: "PubMed", title: "Stem cell injections for osteoarthritis of the knee", url: "https://pubmed.ncbi.nlm.nih.gov/40169165/" },
      { source: "PubMed", title: "Efficacy of Intra-Articular Hypertonic Dextrose (Prolotherapy) for Knee Osteoarthritis: A Randomized Controlled Trial", url: "https://pubmed.ncbi.nlm.nih.gov/32393559/" },
      { source: "PubMed", title: "Safety and efficacy of placental mesenchymal stromal cells-derived extracellular vesicles in knee osteoarthritis: a randomized, triple-blind, placebo-controlled clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/39465400/" },
      { source: "PubMed", title: "Effect of Platelet-Rich Plasma Injection vs Sham Injection on Tendon Dysfunction in Patients With Chronic Midportion Achilles Tendinopathy: A Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/34255009/" },
      { source: "PubMed", title: "Global, regional, and national burden of osteoarthritis, 1990-2020 and projections to 2050: a systematic analysis for the Global Burden of Disease Study 2021", url: "https://pubmed.ncbi.nlm.nih.gov/37675071/" },
      { source: "PubMed", title: "Kolasinski et al. – 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee", url: "https://pubmed.ncbi.nlm.nih.gov/31908163/" },
      { source: "FDA", title: "Important patient and consumer information about regenerative medicine therapies", url: "https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/important-patient-and-consumer-information-about-regenerative-medicine-therapies" },
    ],
    related: [
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Compare injections with other options." },
      { title: "Knee osteoarthritis trials", href: "/research-observatory/knee-osteoarthritis", blurb: "Check study designs and results." },
      { title: "Peptides for pain", href: "/future-of-pain-medicine/peptides", blurb: "Examine the evidence for BPC-157 and TB-500." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "psychedelics",
    title: "Psychedelics for chronic pain",
    seoTitle: "Psychedelics for Chronic Pain | Psilocybin, LSD and Ketamine",
    description: "Do psychedelics relieve chronic pain? Compare psilocybin and LSD studies in fibromyalgia and headache with ketamine trials, side effects and limits.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Psilocybin and LSD remain experimental for chronic pain. Some people reported fewer headaches or less disruption from fibromyalgia, but small studies leave the size and duration of any benefit uncertain. Ketamine works differently and may provide temporary relief for some people with severe nerve pain.",
    faqs: [
      { question: "Does microdosing psilocybin relieve chronic pain?", answer: "The studies reviewed here do not establish that microdosing provides lasting pain relief. Even small amounts can disrupt sleep and worsen anxiety." },
      { question: "Does a drop in cluster attacks mean the treatment worked?", answer: "Cluster periods can end naturally. Comparing people who received the treatment with a similar group who received a placebo helps account for that change." },
      { question: "Can pain improve without better daily function?", answer: "Yes. In one trial of ketamine for complex regional pain syndrome, pain scores fell but physical function did not improve. Sleep, mobility and work are worth tracking separately." },
    ],
    references: [
      { source: "PubMed", title: "Classic Psychedelics for Chronic Pain: A Critical Review of the Literature and Practical Advice for Clinicians", url: "https://pubmed.ncbi.nlm.nih.gov/42243569/" },
      { source: "PubMed", title: "Preliminary safety and effectiveness of psilocybin-assisted therapy in adults with fibromyalgia: an open-label pilot clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/40171515/" },
      { source: "PubMed", title: "Comparing single- and repeat-dose psilocybin with active placebo for migraine prevention in an exploratory randomized controlled clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/41459830/" },
      { source: "PubMed", title: "Exploratory investigation of a patient-informed low-dose psilocybin pulse regimen in the suppression of cluster headache: Results from a randomized, double-blind, placebo-controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/36416492/" },
      { source: "PubMed", title: "Psilocybin pulse regimen reduces cluster headache attack frequency in the blinded extension phase of a randomized controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/38581739/" },
      { source: "PubMed", title: "Response of cluster headache to psilocybin and LSD", url: "https://pubmed.ncbi.nlm.nih.gov/16801660/" },
      { source: "PubMed", title: "Ketamine produces effective and long-term pain relief in patients with Complex Regional Pain Syndrome Type 1", url: "https://pubmed.ncbi.nlm.nih.gov/19604642/" },
      { source: "PubMed", title: "Ketamine and other NMDA receptor antagonists for chronic pain", url: "https://pubmed.ncbi.nlm.nih.gov/40819842/" },
      { source: "NCCIH", title: "Psilocybin for mental health and addiction", url: "https://www.nccih.nih.gov/health/psilocybin-for-mental-health-and-addiction-what-you-need-to-know" },
      { source: "ClinicalTrials.gov", title: "The impact of psilocybin on pain in fibromyalgia patients", url: "https://clinicaltrials.gov/study/NCT06368492" },
      { source: "American Society of Anesthesiologists", title: "Guidance on safe use of ketamine", url: "https://www.asahq.org/advocating-for-you/guidance/ketamine-safe-use" },
    ],
    related: [
      { title: "Ketamine for pain", href: "/treatments/ketamine", blurb: "Understand monitoring and risks with repeated use." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore options for pain, fatigue and sleep." },
      { title: "Mind and brain", href: "/future-of-pain-medicine/mind-and-brain", blurb: "Compare other approaches to changing pain perception." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "longevity",
    title: "Longevity medicine and chronic pain",
    seoTitle: "Longevity Medicine for Pain | Metformin, NAD+ and LDN",
    description: "Do longevity treatments ease chronic pain? Compare metformin, NAD+ boosters, senolytics and low-dose naltrexone studies on pain and daily function.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "No study reviewed here shows that slowing biological aging relieves chronic pain. Metformin modestly improved knee pain in one trial. Larger fibromyalgia trials found no clear benefit from low-dose naltrexone. Changes in inflammation or cellular energy markers alone cannot establish pain relief.",
    faqs: [
      { question: "Should I take metformin for arthritis?", answer: "One trial in people with knee osteoarthritis and overweight or obesity suggests a modest benefit. A clinician can review the uncertainties, other treatments, kidney function and side effects with you." },
      { question: "Can an NAD+ supplement treat nerve pain?", answer: "The muscle study measured chemical changes. It did not establish relief from nerve pain. A separate chemotherapy-related neuropathy study had no posted results at our last check." },
      { question: "Can low-dose naltrexone interfere with opioid pain medicine?", answer: "Yes. Naltrexone blocks opioid effects and can cause withdrawal in people who are physically dependent on opioids. Discuss opioid use with your prescriber before considering it." },
    ],
    references: [
      { source: "PubMed", title: "Metformin for Knee Osteoarthritis in Patients With Overweight or Obesity: A Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/40274279/" },
      { source: "PubMed", title: "Epigenetic age predictors in community-dwelling adults with high impact knee pain", url: "https://pubmed.ncbi.nlm.nih.gov/35968561/" },
      { source: "PubMed", title: "Cellular Senescence in Osteoarthritis: Mechanisms, Pathological Roles, and Therapeutic Opportunities", url: "https://pubmed.ncbi.nlm.nih.gov/42922297/" },
      { source: "PubMed", title: "Nicotinamide Riboside Augments the Aged Human Skeletal Muscle NAD+ Metabolome and Induces Transcriptomic and Anti-inflammatory Signatures", url: "https://pubmed.ncbi.nlm.nih.gov/31412242/" },
      { source: "PubMed", title: "Low-dose naltrexone for the treatment of fibromyalgia: findings of a small, randomized, double-blind, placebo-controlled, counterbalanced, crossover trial assessing daily pain levels", url: "https://pubmed.ncbi.nlm.nih.gov/23359310/" },
      { source: "PubMed", title: "Naltrexone 6 mg once daily versus placebo in women with fibromyalgia: a randomised, double-blind, placebo-controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/38258677/" },
      { source: "PubMed", title: "Efficacy of Low-Dose Naltrexone in Women With Fibromyalgia Syndrome: A 12-Month Randomised, Double-Blind, Placebo-Controlled Single-Centre Clinical Trial (INNOVA Study)", url: "https://pubmed.ncbi.nlm.nih.gov/42385209/" },
      { source: "ClinicalTrials.gov", title: "UBX0101 in knee osteoarthritis, week 12 results", url: "https://clinicaltrials.gov/study/NCT04129944?tab=results" },
      { source: "ClinicalTrials.gov", title: "NIAGEN and persistent chemotherapy-induced peripheral neuropathy", url: "https://clinicaltrials.gov/study/NCT04112641" },
      { source: "MedlinePlus", title: "Metformin", url: "https://medlineplus.gov/druginfo/meds/a696005.html" },
      { source: "MedlinePlus", title: "Naltrexone", url: "https://medlineplus.gov/druginfo/meds/a685041.html" },
    ],
    related: [
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Compare options for joint pain." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore pain, sleep and daily activity." },
      { title: "Regenerative medicine", href: "/future-of-pain-medicine/regenerative-medicine", blurb: "See what injection trials measured." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "glp-1",
    title: "GLP-1 medications and chronic pain",
    seoTitle: "GLP-1 Drugs for Pain | Semaglutide and Tirzepatide",
    description: "Compare knee pain and function with semaglutide versus placebo. See what studies show about tirzepatide, arthritis, fibromyalgia and weight loss.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "In people with obesity and knee osteoarthritis, semaglutide reduced pain by an average of 14.2 points more than placebo on a 100-point scale over 68 weeks. People also reported better physical function. How much relief came from weight loss remains unclear. Evidence for other chronic pain conditions varies.",
    faqs: [
      { question: "Do GLP-1 medicines work as painkillers?", answer: "They have no established role as general painkillers. A trial in people with obesity and knee osteoarthritis found less pain with semaglutide. The participants also lost more weight, so the trial could not isolate a direct effect on pain." },
      { question: "Is tirzepatide better than semaglutide for knee pain?", answer: "The studies reviewed here did not compare these two medicines head to head for knee pain. A tirzepatide trial in psoriatic arthritis tested a different condition and combined tirzepatide with arthritis treatment." },
      { question: "Can a GLP-1 medicine replace arthritis treatment?", answer: "Do not replace prescribed arthritis treatment on your own. Both groups in the psoriatic arthritis trial received ixekizumab. Ask your rheumatologist how any additional medicine would fit into your care." },
    ],
    references: [
      { source: "PubMed", title: "Once-Weekly Semaglutide in Persons with Obesity and Knee Osteoarthritis", url: "https://pubmed.ncbi.nlm.nih.gov/39476339/" },
      { source: "PubMed", title: "Liraglutide after diet-induced weight loss for pain and weight control in knee osteoarthritis: a randomized controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/33471039/" },
      { source: "PubMed", title: "The role of GLP-1 receptor in pain disorders and its pharmacological properties", url: "https://pubmed.ncbi.nlm.nih.gov/41207354/" },
      { source: "PubMed", title: "Ixekizumab With Tirzepatide Achieved Greater Disease Control Than Ixekizumab Alone in Adults With Psoriatic Arthritis and Overweight or Obesity: Results From a Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/41903163/" },
      { source: "PubMed", title: "Durable and Additive Disease Control at 52 Weeks With Ixekizumab Plus Tirzepatide Versus Ixekizumab Alone in Adults With Psoriatic Arthritis and Obesity or Overweight: Additional Results From a Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/43012507/" },
      { source: "PubMed", title: "Effect of Glucagon-Like Peptide 1 Receptor Agonists on Patients With Rheumatoid Arthritis", url: "https://pubmed.ncbi.nlm.nih.gov/40932015/" },
      { source: "PubMed", title: "Exploring the effects of GLP-1 receptor agonists in fibromyalgia: a propensity-matched real-world cohort using the TriNetX research platform", url: "https://pubmed.ncbi.nlm.nih.gov/41578948/" },
      { source: "ClinicalTrials.gov", title: "STOP KNEE-OA · Tirzepatide in obesity and knee osteoarthritis", url: "https://clinicaltrials.gov/study/NCT06191848" },
      { source: "Novo Nordisk", title: "Wegovy US prescribing information and medication guide", url: "https://www.novo-pi.com/wegovy.pdf" },
      { source: "Eli Lilly", title: "Zepbound US prescribing information and medication guide", url: "https://pi.lilly.com/us/zepbound-uspi.pdf" },
    ],
    related: [
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Compare treatments for movement and pain." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Understand widespread pain and fatigue." },
      { title: "Longevity medicine and chronic pain", href: "/future-of-pain-medicine/longevity", blurb: "See what metformin trials measured." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "microbiome",
    title: "The gut microbiome and chronic pain",
    seoTitle: "Gut Microbiome and Chronic Pain | Do Probiotics Help?",
    description: "Can probiotics help migraine or fibromyalgia? Compare changes in pain and quality of life, and learn the limits of home microbiome tests.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Probiotics may reduce migraine attacks, but the evidence is very uncertain. Fibromyalgia trials have found mixed results. In one small diet study, women reported less pain and better quality of life. Researchers could not tell whether changes in gut microbes explained the relief.",
    faqs: [
      { question: "Does an unusual gut microbiome mean it caused my pain?", answer: "No. Studies comparing people with and without chronic pain can identify differences in gut bacteria. They cannot tell which came first or whether changing those bacteria would help you." },
      { question: "Would two fewer migraine attacks mean two fewer headache days?", answer: "One attack can last several days. Track headache days and missed activities separately to see how migraine affects your life." },
      { question: "Can a home stool test pick a probiotic for pain?", answer: "There is no reliable way to choose a probiotic for chronic pain from a commercial microbiome report. Ask about studies of the specific product in people with your condition." },
    ],
    references: [
      { source: "PubMed", title: "Altered serum bile acid profile in fibromyalgia is associated with specific gut microbiome changes and symptom severity", url: "https://pubmed.ncbi.nlm.nih.gov/35587528/" },
      { source: "PubMed", title: "Effects of Probiotics on Migraine in Children and Adults: A Systematic Review and Meta-Analysis", url: "https://pubmed.ncbi.nlm.nih.gov/42980681/" },
      { source: "PubMed", title: "The effects of a multispecies probiotic on migraine and markers of intestinal permeability-results of a randomized placebo-controlled study", url: "https://pubmed.ncbi.nlm.nih.gov/28537581/" },
      { source: "PubMed", title: "Effect of prebiotic and probiotic supplementation on reduced pain in patients with fibromyalgia syndrome: a double-blind, placebo-controlled randomized clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/37224267/" },
      { source: "PubMed", title: "The Probiotic VSL#3® Does Not Seem to Be Efficacious for the Treatment of Gastrointestinal Symptomatology of Patients with Fibromyalgia: A Randomized, Double-Blind, Placebo-Controlled Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/34681287/" },
      { source: "PubMed", title: "An anti-inflammatory and low fermentable oligo, di, and monosaccharides and polyols diet improved patient reported outcomes in fibromyalgia: A randomized controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/36091254/" },
      { source: "PubMed", title: "Gut Microbiota Modulation and Its Implications on Neuropathic Pain: A Comprehensive Literature Review", url: "https://pubmed.ncbi.nlm.nih.gov/38087070/" },
      { source: "PubMed", title: "Probiotics alleviate painful diabetic neuropathy by modulating the microbiota-gut-nerve axis in rats", url: "https://pubmed.ncbi.nlm.nih.gov/39894793/" },
      { source: "PubMed", title: "International consensus statement on microbiome testing in clinical practice", url: "https://pubmed.ncbi.nlm.nih.gov/39647502/" },
      { source: "PubMed", title: "The gut microbiota promotes pain in fibromyalgia", url: "https://pubmed.ncbi.nlm.nih.gov/40280127/" },
      { source: "ClinicalTrials.gov", title: "Fibromyalgia and gastrointestinal symptoms · Trial results", url: "https://clinicaltrials.gov/study/NCT04256785?tab=results" },
      { source: "NCCIH", title: "Probiotics · What you need to know", url: "https://www.nccih.nih.gov/health/probiotics-what-you-need-to-know" },
    ],
    related: [
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Understand widespread pain and fatigue." },
      { title: "Migraine", href: "/conditions/migraine", blurb: "Track headache days and explore prevention." },
      { title: "Diabetic neuropathy", href: "/conditions/diabetic-neuropathy", blurb: "Learn how to protect your feet and manage nerve pain." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "neuroinflammation",
    title: "Neuroinflammation and chronic pain",
    seoTitle: "Neuroinflammation and Chronic Pain | Scans and Trials",
    description: "How might microglia affect pain? See what PET scans and treatment studies reveal about fibromyalgia, chronic low back pain and migraine.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Immune cells in the brain and spinal cord can release signals that make nerves more sensitive. Researchers have found differences on brain scans in some people with chronic pain. These scans cannot measure how much pain you feel. Medicines aimed at these cells have yet to show reliable pain relief in human trials.",
    faqs: [
      { question: "Is neuroinflammation the same as central sensitization?", answer: "Neuroinflammation is an immune response in the nervous system. Central sensitization means nerve cells in the brain or spinal cord respond more strongly to incoming signals. Immune signals may contribute to this sensitivity." },
      { question: "Do I need a PET scan to prove I have pain?", answer: "No. These research scans compare groups of people. Your description of symptoms and how they affect your life matters even when scans show no clear explanation." },
      { question: "Does minocycline relieve chronic low back pain?", answer: "In a two-week trial, people taking minocycline and people taking placebo reported similar improvements. The trial found no clear reason to use this antibiotic for chronic low back pain." },
    ],
    references: [
      { source: "PubMed", title: "Neuroinflammation and Central Sensitization in Chronic and Widespread Pain", url: "https://pubmed.ncbi.nlm.nih.gov/29462012/" },
      { source: "PubMed", title: "Brain glial activation in fibromyalgia - A multi-site positron emission tomography investigation", url: "https://pubmed.ncbi.nlm.nih.gov/30223011/" },
      { source: "PubMed", title: "Evidence for brain glial activation in chronic pain patients", url: "https://pubmed.ncbi.nlm.nih.gov/25582579/" },
      { source: "PubMed", title: "Investigating the potential of minocycline in reducing brain inflammation in chronic low back pain: a randomized, placebo-controlled mechanistic clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/40839604/" },
      { source: "PubMed", title: "A double-blind, randomized, placebo-controlled pilot trial to determine the efficacy and safety of ibudilast, a potential glial attenuator, in chronic migraine", url: "https://pubmed.ncbi.nlm.nih.gov/27826212/" },
      { source: "PubMed", title: "Glial-modulating agents for the treatment of pain: a systematic review", url: "https://pubmed.ncbi.nlm.nih.gov/39432726/" },
      { source: "PubMed", title: "Efficacy of Low-Dose Naltrexone in Women With Fibromyalgia Syndrome: A 12-Month Randomised, Double-Blind, Placebo-Controlled Single-Centre Clinical Trial (INNOVA Study)", url: "https://pubmed.ncbi.nlm.nih.gov/42385209/" },
      { source: "MedlinePlus", title: "Naltrexone", url: "https://medlineplus.gov/druginfo/meds/a685041.html" },
    ],
    related: [
      { title: "Central sensitization", href: "/understanding-pain/central-sensitization", blurb: "Learn why ordinary touch can hurt." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore care for widespread pain and fatigue." },
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "Compare treatment options and prepare for a visit." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "mitochondria",
    title: "Mitochondrial dysfunction and chronic pain",
    seoTitle: "Mitochondrial Dysfunction and Chronic Pain | CoQ10",
    description: "Does CoQ10 help chronic pain? Compare migraine attacks, fibromyalgia fatigue and sleep with diabetic nerve pain in placebo-controlled trials.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Researchers have linked changes in mitochondrial function to some chronic pain conditions. Whether these changes cause pain remains unclear. CoQ10 may reduce migraine attacks. Evidence for fibromyalgia and painful diabetic neuropathy is limited, and improvements in blood tests can occur without symptom relief.",
    faqs: [
      { question: "Does fatigue mean I have mitochondrial disease?", answer: "Fatigue has many possible causes. A group difference in a research study cannot diagnose a mitochondrial disorder in an individual. Discuss persistent fatigue with your clinician." },
      { question: "Does CoQ10 stop a migraine in progress?", answer: "The studies here tested prevention over time. They do not establish that CoQ10 can stop an attack once it starts." },
      { question: "Can CoQ10 replace pregabalin?", answer: "Both groups in the add-on trial took pregabalin. Ask your prescriber before changing any nerve pain medicine." },
    ],
    references: [
      { source: "PubMed", title: "Understanding the role of mitochondria in the pathogenesis of chronic pain", url: "https://pubmed.ncbi.nlm.nih.gov/24151337/" },
      { source: "PubMed", title: "Mitochondrial function in patients affected with fibromyalgia syndrome is impaired and correlates with disease severity", url: "https://pubmed.ncbi.nlm.nih.gov/39632893/" },
      { source: "PubMed", title: "Can coenzyme q10 improve clinical and molecular parameters in fibromyalgia?", url: "https://pubmed.ncbi.nlm.nih.gov/23458405/" },
      { source: "PubMed", title: "Efficacy of coenzyme Q10 in migraine prophylaxis: a randomized controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/15728298/" },
      { source: "PubMed", title: "Coenzyme Q10 supplementation for prophylaxis in adult patients with migraine-a meta-analysis", url: "https://pubmed.ncbi.nlm.nih.gov/33402403/" },
      { source: "PubMed", title: "Coenzyme Q10 as a potential add-on treatment for patients suffering from painful diabetic neuropathy: results of a placebo-controlled randomized trial", url: "https://pubmed.ncbi.nlm.nih.gov/36273066/" },
      { source: "PubMed", title: "Effect of Coenzyme Q10 on Oxidative Stress, Glycemic Control and Inflammation in Diabetic Neuropathy: A Double Blind Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/26255546/" },
      { source: "NCCIH", title: "Coenzyme Q10", url: "https://www.nccih.nih.gov/health/coenzyme-q10" },
    ],
    related: [
      { title: "Migraine", href: "/conditions/migraine", blurb: "Explore prevention and track headache days." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore care for widespread pain and fatigue." },
      { title: "Diabetic neuropathy", href: "/conditions/diabetic-neuropathy", blurb: "Compare options for burning feet and disrupted sleep." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "epigenetics",
    title: "Epigenetics and chronic pain",
    seoTitle: "Epigenetics and Chronic Pain | Can DNA Tests Help?",
    description: "Explore DNA methylation in fibromyalgia, pain after surgery and back pain. Learn what epigenetic tests and experimental treatments can tell you.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Researchers have linked chronic pain to changes in how cells regulate genes. Some DNA marks can change over time, but reversing a mark has yet to show lasting pain relief in the studies reviewed here. These studies also leave open whether using a test to choose treatment improves daily life.",
    faqs: [
      { question: "Does persistent pain permanently rewrite my DNA?", answer: "The studies here examined chemical tags on DNA. These tags can change while the sequence of DNA letters stays the same. A research finding cannot tell you that pain will be permanent." },
      { question: "Can a methylation test prove that I have pain?", answer: "No. Patterns overlap across groups and can vary by tissue. Your description of pain and how it affects your life remains important regardless of test results." },
      { question: "Can yoga reverse epigenetic changes?", answer: "A small study found changes in some DNA marks after yoga. It could not show whether yoga caused those changes or whether they explained improvements in pain." },
    ],
    references: [
      { source: "PubMed", title: "Epigenome-wide profiling identifies distinct DNA methylation architecture underlying ME/CFS and fibromyalgia symptom burden", url: "https://pubmed.ncbi.nlm.nih.gov/42811334/" },
      { source: "PubMed", title: "DNA Methylation Changes in Blood Cells of Fibromyalgia and Chronic Fatigue Syndrome Patients", url: "https://pubmed.ncbi.nlm.nih.gov/38054109/" },
      { source: "PubMed", title: "Next-generation DNA methylation sequencing: loci and regions differentially methylated in adolescents with chronic postsurgical pain", url: "https://pubmed.ncbi.nlm.nih.gov/42602478/" },
      { source: "PubMed", title: "A feasibility study on yoga's mechanism of action for chronic low back pain: psychological and neurophysiological changes, including global gene expression and DNA methylation, following a yoga intervention for chronic low back pain", url: "https://pubmed.ncbi.nlm.nih.gov/35794661/" },
      { source: "PubMed", title: "Yoga for chronic non-specific low back pain", url: "https://pubmed.ncbi.nlm.nih.gov/36398843/" },
      { source: "PubMed", title: "Epigenetic age predictors in community-dwelling adults with high impact knee pain", url: "https://pubmed.ncbi.nlm.nih.gov/35968561/" },
      { source: "NHGRI", title: "Epigenomics Fact Sheet", url: "https://www.genome.gov/about-genomics/fact-sheets/Epigenomics-Fact-Sheet" },
      { source: "ClinicalTrials.gov", title: "STAND · ST-503 for small fiber neuropathy", url: "https://clinicaltrials.gov/study/NCT06980948" },
    ],
    related: [
      { title: "Pain after surgery", href: "/research-observatory/pain-after-surgery", blurb: "Explore what researchers measure during recovery." },
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore care for widespread pain and fatigue." },
      { title: "Low back pain", href: "/conditions/low-back-pain", blurb: "Compare treatment options and prepare for a visit." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "peptides",
    title: "Can BPC-157 or TB-500 relieve pain?",
    seoTitle: "BPC-157 and TB-500 for Pain Relief | Human Studies and Risks",
    description: "See what 16 knee patients reported after peptide injections. Compare human studies of BPC-157, TB-500, CJC-1295 and ipamorelin with FDA safety concerns.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    answer: "We do not yet know whether BPC-157 or TB-500 reliably relieves joint or tendon pain. A small knee study found that most people felt better after BPC-157, but it had no comparison group. Neither peptide has FDA approval for pain relief, and important safety questions remain.",
    faqs: [
      { question: "Can BPC-157 repair a torn tendon in people?", answer: "Animal studies suggest possible effects on tissue repair. The human knee study asked about pain and could not establish that a torn tendon healed. A registered shoulder study has yet to report results." },
      { question: "Does combining BPC-157 and TB-500 work better?", answer: "The knee study included only four people who received a combination described as BPC-157 and thymosin beta-4. It cannot show whether adding TB-500 improves relief." },
      { question: "Does a compounded peptide have FDA approval?", answer: "No. The FDA does not verify a compounded drug’s safety, effectiveness or quality before it is marketed." },
    ],
    references: [
      { source: "PubMed", title: "Poolton et al. – Human evidence for BPC-157 in orthopaedic and regenerative medicine", url: "https://pubmed.ncbi.nlm.nih.gov/42885452/" },
      { source: "PubMed", title: "Lee et al. – Intra-Articular Injection of BPC 157 for Multiple Types of Knee Pain", url: "https://pubmed.ncbi.nlm.nih.gov/34324435/" },
      { source: "PubMed", title: "Vasireddi et al. – Emerging Use of BPC-157 in Orthopaedic Sports Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/40756949/" },
      { source: "PubMed", title: "Teichman et al. – Prolonged stimulation of growth hormone (GH) and insulin-like growth factor I secretion by CJC-1295", url: "https://pubmed.ncbi.nlm.nih.gov/16352683/" },
      { source: "PubMed", title: "Beck et al. – Prospective, randomized, controlled, proof-of-concept study of the Ghrelin mimetic ipamorelin", url: "https://pubmed.ncbi.nlm.nih.gov/25331030/" },
      { source: "FDA", title: "Compounding substances that may present significant safety risks", url: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks" },
      { source: "FDA", title: "Compounding and the FDA", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { source: "ClinicalTrials.gov", title: "BPC 157 for acute hamstring muscle strain repair", url: "https://clinicaltrials.gov/study/NCT07437547" },
      { source: "ClinicalTrials.gov", title: "Impact of BPC-157 on recovery following rotator cuff repair surgery", url: "https://clinicaltrials.gov/study/NCT07803250" },
    ],
    related: [
      { title: "Reading clinical trials", href: "/future-of-pain-medicine/reading-clinical-trials", blurb: "See why a comparison group changes the answer." },
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Compare treatment options for joint pain." },
      { title: "Growth hormone for pain", href: "/future-of-pain-medicine/growth-hormone", blurb: "Compare pain scores in placebo-controlled research." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "growth-hormone",
    title: "Can human growth hormone relieve pain?",
    seoTitle: "HGH for Pain Relief in Fibromyalgia and Arthritis",
    description: "Compare human growth hormone (HGH) trials in fibromyalgia, knee arthritis and shoulder surgery. See pain scores, study limits and somatropin risks.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    answer: "Human growth hormone (HGH) has no established role as a routine pain treatment. Small trials found possible benefits in selected people with fibromyalgia, but a larger trial found similar pain scores with HGH and placebo at six months. European rheumatology guidelines strongly recommend against HGH for fibromyalgia. HGH itself can cause joint pain.",
    faqs: [
      { question: "How much research has tested HGH for pain?", answer: "This review covers three fibromyalgia trials, one knee arthritis injection trial and two studies of recovery after surgery. The studies measured different outcomes, including tenderness, muscle strength and pain. Combining them into a single success rate would be misleading." },
      { question: "Can HGH rebuild knee cartilage and stop arthritis pain?", answer: "The knee injection trial measured arthritis symptoms and function. It did not establish cartilage regrowth or lasting relief. A separate pilot study focuses on whether people can follow a treatment plan." },
      { question: "Does a low IGF-1 level mean I need growth hormone?", answer: "A single blood result usually cannot establish adult growth hormone deficiency. An endocrinologist can interpret it alongside your medical history and decide whether you need additional testing." },
      { question: "Are HGH supplements the same as the treatment in these trials?", answer: "The trials described here used manufactured growth hormone. Their findings do not establish that supplements advertised as growth hormone boosters relieve pain." },
    ],
    references: [
      { source: "ClinicalTrials.gov", title: "NCT00933686 · Six-month and twelve-month fibromyalgia outcomes", url: "https://clinicaltrials.gov/study/NCT00933686?tab=results" },
      { source: "Pain / PubMed", title: "Cuatrecasas et al. – Growth hormone treatment for sustained pain reduction and improvement in quality of life in severe fibromyalgia", url: "https://pubmed.ncbi.nlm.nih.gov/22465047/" },
      { source: "PubMed", title: "Bennett et al. – A randomized, double-blind, placebo-controlled study of growth hormone in the treatment of fibromyalgia", url: "https://pubmed.ncbi.nlm.nih.gov/9552084/" },
      { source: "PubMed", title: "Cuatrecasas et al. – Growth hormone as concomitant treatment in severe fibromyalgia associated with low IGF-1 serum levels", url: "https://pubmed.ncbi.nlm.nih.gov/18053120/" },
      { source: "EULAR / PubMed", title: "Macfarlane et al. – EULAR revised recommendations for the management of fibromyalgia", url: "https://pubmed.ncbi.nlm.nih.gov/27377815/" },
      { source: "Biomedicines / PubMed", title: "Kia and Choy – Update on Treatment Guideline in Fibromyalgia Syndrome with Focus on Pharmacology", url: "https://pubmed.ncbi.nlm.nih.gov/28536363/" },
      { source: "PubMed", title: "Rahimzadeh et al. – Adding intra-articular growth hormone to platelet rich plasma in knee osteoarthritis", url: "https://pubmed.ncbi.nlm.nih.gov/28975078/" },
      { source: "PubMed", title: "Oh et al. – Effect of recombinant human growth hormone on rotator cuff healing after arthroscopic repair: preliminary result of a multicenter, prospective, randomized, open-label blinded end point clinical exploratory trial", url: "https://pubmed.ncbi.nlm.nih.gov/29337026/" },
      { source: "PubMed", title: "Mendias et al. – Recombinant human growth hormone and muscle weakness after anterior cruciate ligament reconstruction", url: "https://pubmed.ncbi.nlm.nih.gov/32452208/" },
      { source: "ClinicalTrials.gov", title: "NCT07036003 · Knee osteoarthritis pilot", url: "https://clinicaltrials.gov/study/NCT07036003" },
      { source: "Endocrine Society / PubMed", title: "Molitch et al. – Evaluation and treatment of adult growth hormone deficiency", url: "https://pubmed.ncbi.nlm.nih.gov/21602453/" },
      { source: "Pfizer", title: "Genotropin (somatropin) US prescribing information", url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=577" },
    ],
    related: [
      { title: "Fibromyalgia", href: "/conditions/fibromyalgia", blurb: "Explore treatment options and questions for a visit." },
      { title: "Knee and hip osteoarthritis", href: "/conditions/knee-and-hip-osteoarthritis", blurb: "Compare evidence for common treatments." },
      { title: "Measuring pain", href: "/understanding-pain/measuring-pain", blurb: "Describe changes in pain and daily activity." },
    ],
  },
  ...drugProfiles,
  {
    hub: "future-of-pain-medicine",
    slug: "reading-clinical-trials",
    title: "How to read a pain clinical trial",
    seoTitle: "How to Read Clinical Trial Results for Pain Relief",
    description: "Try a sample pain study, compare treatment with placebo and learn where to check outcomes, side effects and missing results on ClinicalTrials.gov.",
    status: "sourced",
    lastUpdated: "2026-12-20",
    answer: "Start with who took part, what the treatment was compared with and how long researchers followed people. Then compare how many people benefited and how many had side effects in each group. Check whether the study measured a change you care about, such as walking farther or sleeping better.",
    faqs: [
      { question: "What is a primary outcome?", answer: "It is a main measure researchers choose to answer their study question. In pain research it might be the change in a weekly pain score or the amount of relief over the first two days after surgery." },
      { question: "What is the difference between a percentage and a percentage point?", answer: "If 40% improve with treatment and 30% improve with placebo, the gap is 10 percentage points. That means 10 more people in every 100 improved in the treatment group in this example." },
      { question: "Does a completed clinical trial mean the drug worked?", answer: "No. Completion means the study ended normally. You need the results to assess benefits and harms. FDA approval for a particular use requires a separate decision." },
      { question: "How can I find a trial by number?", answer: "Search ClinicalTrials.gov for the letters NCT followed by eight digits. Check the treatment, condition and study dates to confirm you have the right record." },
    ],
    references: [
      { source: "ClinicalTrials.gov", title: "How to read a study record", url: "https://clinicaltrials.gov/study-basics/how-to-read-study-record" },
      { source: "ClinicalTrials.gov", title: "How to read study results", url: "https://clinicaltrials.gov/study-basics/how-to-read-study-results" },
      { source: "US FDA", title: "Step 3, clinical research", url: "https://www.fda.gov/patients/drug-development-process/step-3-clinical-research" },
      { source: "ClinicalTrials.gov", title: "NCT05558410 · Suzetrigine after abdominoplasty", url: "https://clinicaltrials.gov/study/NCT05558410" },
    ],
    related: [
      { title: "Surgery trials", href: "/research-observatory/pain-after-surgery", blurb: "Compare four trials with different starting points." },
      { title: "Nerve pain studies", href: "/research-observatory/nerve-pain", blurb: "See why researchers use different outcomes." },
      { title: "Knee arthritis research", href: "/research-observatory/knee-osteoarthritis", blurb: "Compare two trials that used the same questionnaire." },
    ],
  },
  {
    hub: "future-of-pain-medicine",
    slug: "neuromodulation",
    title: "Neuromodulation for pain",
    seoTitle: "Neuromodulation for Pain | Spinal Cord, DRG, PNS and rTMS",
    description: "Compare spinal cord, DRG, peripheral nerve and brain stimulation for pain. See trial results by condition, quality of life, risks and follow-up needs.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Neuromodulation uses electrical or magnetic pulses to change how the nervous system processes pain. Some people with diabetic nerve pain or complex regional pain syndrome get substantial relief. For low back pain, a six-month placebo comparison found little benefit. The diagnosis, device and comparison treatment all matter.",
    faqs: [
      { question: "How long does spinal cord stimulation relieve pain?", answer: "Some participants with diabetic nerve pain reported relief two years after implantation. The follow-up included people who switched treatments, so it cannot tell us how many would have improved with medical care alone." },
      { question: "Is a nerve stimulator always permanent?", answer: "No. A temporary spinal cord stimulation trial can help you and your care team decide whether to proceed with an implant. Magnetic brain stimulation uses an external coil." },
      { question: "Can stimulation reduce pain without improving quality of life?", answer: "Yes. In one trial, magnetic stimulation over the motor cortex reduced nerve pain more than sham treatment, but the groups saw similar changes in sleep and quality of life." },
    ],
    references: [
      { source: "PubMed", title: "Effect of High-frequency (10-kHz) Spinal Cord Stimulation in Patients With Painful Diabetic Neuropathy: A Randomized Clinical Trial", url: "https://pubmed.ncbi.nlm.nih.gov/33818600/" },
      { source: "PubMed", title: "Long-term efficacy of high-frequency (10 kHz) spinal cord stimulation for the treatment of painful diabetic neuropathy: 24-Month results of a randomized controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/37536514/" },
      { source: "PubMed", title: "Spinal cord stimulation for low back pain", url: "https://pubmed.ncbi.nlm.nih.gov/36878313/" },
      { source: "PubMed", title: "Dorsal root ganglion stimulation yielded higher treatment success rate for complex regional pain syndrome and causalgia at 3 and 12 months: a randomized comparative trial", url: "https://pubmed.ncbi.nlm.nih.gov/28030470/" },
      { source: "PubMed", title: "Percutaneous peripheral nerve stimulation for the treatment of chronic neuropathic postamputation pain: a multicenter, randomized, placebo-controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/30954936/" },
      { source: "PubMed", title: "Repetitive transcranial magnetic stimulation for neuropathic pain: a randomized multicentre sham-controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/34196698/" },
      { source: "PubMed", title: "ECAP-controlled closed-loop versus open-loop SCS for the treatment of chronic pain: 36-month results of the EVOKE blinded randomized clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/37640452/" },
      { source: "PubMed", title: "Development of Machine Learning-Based Models to Predict Treatment Response to Spinal Cord Stimulation", url: "https://pubmed.ncbi.nlm.nih.gov/35179133/" },
      { source: "PubMed", title: "Evidence-based consensus guidelines on patient selection and trial stimulation for spinal cord stimulation therapy for chronic non-cancer pain", url: "https://pubmed.ncbi.nlm.nih.gov/37001888/" },
    ],
    related: [
      {
        title: "Spinal cord stimulation",
        href: "/treatments/spinal-cord-stimulation",
        blurb:
          "The stimulator as it is used today: who it helps, the trial, and what to expect.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "Where these devices sit among everything in development.",
      },
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "The spinal “gate” these devices act on.",
      },
      {
        title: "Pain Research Observatory",
        href: "/research-observatory",
        blurb: "Browse dated research updates, trial stages and original sources.",
      },
    ],
  },

  {
    hub: "future-of-pain-medicine",
    slug: "biologics-and-gene-therapy",
    title: "Biologics & gene-targeted therapy",
    seoTitle: "Biologics and Gene Therapy for Pain",
    description:
      "Find out how CGRP antibodies work for migraine and what researchers are studying in gene therapy for pain.",
    status: "sourced",
    lastUpdated: "2027-01-02",
    answer:
      "Some newer treatments aim at one target in the body. Antibody shots that block a protein called CGRP are approved and can prevent migraine attacks. Similar medicines for arthritis pain are not approved. No gene therapy is approved for pain. One large trial missed its main goal, and another is on hold.",
    faqs: [
      {
        question: "What is a biologic, and how is it different from a normal drug?",
        answer:
          "A biologic is a medicine made from living cells. Many are antibodies, which are large proteins that stick to one target. Most pills are small molecules made with chemicals. Biologics are usually given as a shot or through a vein, because the stomach would break them down.",
      },
      {
        question: "Did the CGRP migraine drugs really change things?",
        answer:
          "Yes, for many people with migraine. In a trial of 955 people who had about 8 migraine days a month, erenumab cut that by 3 to 4 days. A placebo cut it by about 2 days. These medicines help to prevent attacks, but they do not help everyone.",
      },
      {
        question: "Is gene therapy for pain real?",
        answer:
          "It is being studied, but none is approved. In a trial of 500 people with painful diabetic nerve damage, one gene therapy missed its main goal. Another, called ST-503, is on hold while the company looks for someone to take over the trial. Be careful if a clinic offers gene therapy for pain.",
      },
    ],
    references: [
      papers.alphaDelta.reference,
      papers.cgrpSignal.reference,
      papers.geneRepression.reference,
      {
        source: "NCBI / PMC",
        title:
          "King et al. – Discovery of the migraine prevention therapeutic Aimovig (erenumab), the first FDA-approved antibody against a G-protein-coupled receptor",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7088995/",
      },
      {
        source: "FierceBiotech",
        title: "Lilly & Pfizer halt tanezumab (anti-NGF) after FDA rejection",
        url: "https://www.fiercebiotech.com/biotech/lilly-pfizer-stop-development-osteoarthritis-drug-after-fda-rejection-extending-bleak-run",
      },
      {
        source: "The Lancet",
        title:
          "LEVI-04 (NT-3 inhibitor) Phase 2 trial in knee osteoarthritis",
        url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(26)00131-5/fulltext",
      },
      {
        source: "ClinicalTrials.gov",
        title: "ST-503 – NaV1.7 gene-therapy Phase 1/2 (NCT06980948)",
        url: "https://clinicaltrials.gov/study/NCT06980948",
      },
      {
        source: "N Engl J Med / PubMed",
        title: "Goadsby et al. – A controlled trial of erenumab for episodic migraine (2017)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29171821/",
      },
      {
        source: "Arthritis Rheumatol / PubMed",
        title: "Hochberg et al. – Long-term safety and efficacy of subcutaneous tanezumab versus NSAIDs for hip or knee osteoarthritis (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33538113/",
      },
      {
        source: "Clin Transl Sci / PubMed",
        title: "Gene therapy for diabetic peripheral neuropathy: a randomized, placebo-controlled phase III study of VM202 (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/33465273/",
      },
      {
        source: "Cochrane Database Syst Rev / PubMed",
        title: "Stem cell injections for osteoarthritis of the knee (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40169165/",
      },
      {
        source: "JAMA / PubMed",
        title: "Bennell et al. – Platelet-rich plasma vs placebo injection in knee osteoarthritis: the RESTORE trial (2021)",
        url: "https://pubmed.ncbi.nlm.nih.gov/34812863/",
      },
      {
        source: "Int J Rheum Dis / PubMed",
        title: "Effectiveness of platelet-rich plasma in knee osteoarthritis: a systematic review and meta-analysis (2026)",
        url: "https://pubmed.ncbi.nlm.nih.gov/42590894/",
      },
      {
        source: "FDA",
        title: "Consumer alert on regenerative medicine products including stem cells and exosomes",
        url: "https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/consumer-alert-regenerative-medicine-products-including-stem-cells-and-exosomes",
      },
    ],
    related: [
      {
        title: "CGRP therapies and headache medications",
        href: "/treatments/cgrp-and-headache-treatments",
        blurb: "How CGRP medicines are used now, and their risks.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "Which treatments are being tested, and how far along they are.",
      },
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "How the type of pain you have affects what may help.",
      },
      {
        title: "Pain Research Observatory",
        href: "/research-observatory",
        blurb: "Recent research news, with links to the sources.",
      },
    ],
  },

  {
    hub: "future-of-pain-medicine",
    slug: "precision-pain-medicine",
    title: "Precision medicine and chronic pain",
    seoTitle: "Precision Medicine for Chronic Pain | Genetic Testing",
    description: "Can a genetic test help choose pain medicine? See what CYP2D6 trials found, when testing can flag safety risks and how to track daily function.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer: "Precision pain medicine uses your symptoms, health history and sometimes genetic results to guide care. A test can flag a safety risk with a particular drug. In a large chronic pain trial, giving clinicians genetic guidance changed prescribing very little and produced no clear improvement in pain over usual care.",
    faqs: [
      { question: "Can a DNA test find the best painkiller for me?", answer: "No single test ranks all pain medicines for you. CYP2D6 results can help a prescriber decide whether to avoid codeine or tramadol. Other medicines you take can also affect how this enzyme works." },
      { question: "Should I stop taking a medicine if my report flags it?", answer: "Review the full report and your medication list with your prescriber or pharmacist before changing treatment. Ask which result applies to your medicine and what alternatives would be safer." },
      { question: "Can care be personalized without a genetic test?", answer: "Yes. For example, a clinician can use your symptoms, ability to move and risk of ongoing disability to decide how much support you need for back pain." },
    ],
    references: [
      { source: "PubMed", title: "CYP2D6-guided opioid therapy improves pain control in CYP2D6 intermediate and poor metabolizers: a pragmatic clinical trial", url: "https://pubmed.ncbi.nlm.nih.gov/30670877/" },
      { source: "PubMed", title: "CYP2D6-Guided Opioid Therapy for Chronic Pain: A Multi-Center Pragmatic Randomized Controlled Trial", url: "https://pubmed.ncbi.nlm.nih.gov/42878248/" },
      { source: "PubMed", title: "Clinical Pharmacogenetics Implementation Consortium Guideline for HLA Genotype and Use of Carbamazepine and Oxcarbazepine: 2017 Update", url: "https://pubmed.ncbi.nlm.nih.gov/29392710/" },
      { source: "PubMed", title: "Comparison of stratified primary care management for low back pain with current best practice (STarT Back): a randomised controlled trial", url: "https://pubmed.ncbi.nlm.nih.gov/21963002/" },
      { source: "PubMed", title: "Effect of Low Back Pain Risk-Stratification Strategy on Patient Outcomes and Care Processes: the MATCH Randomized Trial in Primary Care", url: "https://pubmed.ncbi.nlm.nih.gov/29790073/" },
      { source: "PubMed", title: "Next-generation DNA methylation sequencing: loci and regions differentially methylated in adolescents with chronic postsurgical pain", url: "https://pubmed.ncbi.nlm.nih.gov/42602478/" },
      {
        source: "NCBI Bookshelf",
        title: "Codeine Therapy and the CYP2D6 Genotype (Medical Genetics Summaries)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK100662/",
      },
      {
        source: "CPIC",
        title:
          "CPIC Guideline for CYP2D6, OPRM1, COMT and opioid therapy (codeine, tramadol)",
        url: "https://files.cpicpgx.org/data/guideline/publication/opioids/2020/33387367.pdf",
      },
      {
        source: "NCBI Bookshelf",
        title:
          "Tramadol Therapy and the CYP2D6 Genotype (Medical Genetics Summaries)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK315950/",
      },
    ],
    related: [
      {
        title: "The three types of pain",
        href: "/understanding-pain/types-of-pain",
        blurb: "The mechanisms precision medicine matches treatment to.",
      },
      {
        title: "The pain treatment pipeline",
        href: "/future-of-pain-medicine/pipeline",
        blurb: "Many new drugs are built for specific patient groups.",
      },
      {
        title: "Pain Research Observatory",
        href: "/research-observatory",
        blurb: "Browse dated research updates, trial stages and original sources.",
      },
    ],
  },

  {
    hub: "future-of-pain-medicine",
    slug: "mind-and-brain",
    title: "Mind, brain & new frontiers",
    seoTitle: "Virtual Reality and Brain-Based Therapies for Pain",
    description:
      "Explore the evidence for pain reprocessing therapy and virtual reality, plus early research on sound, nature and psychedelics for chronic pain.",
    status: "sourced",
    lastUpdated: "2026-12-21",
    answer:
      "If the brain builds the experience of pain, then the brain can be part of the treatment, and that is no longer just a metaphor. Pain reprocessing therapy helped most patients in a landmark trial become pain-free by unlearning a false alarm. An FDA-authorized virtual-reality program treats chronic back pain at home. Early studies of psychedelics have yet to establish lasting relief.",
    faqs: [
      {
        question: "Isn't a “mind-based” treatment just saying my pain is imaginary?",
        answer:
          "No. Because all pain is produced by the nervous system, brain-focused treatments act on the real machinery that generates pain. In a landmark trial, pain reprocessing therapy produced large, lasting relief in people with genuine chronic back pain – the opposite of dismissing it.",
      },
      {
        question: "Is virtual reality for pain a real medical treatment?",
        answer:
          "Yes. In 2021 the FDA authorized a prescription virtual-reality program (RelieVRx) for chronic low back pain – an eight-week, at-home course of pain education, breathing, and mindfulness delivered through a VR headset.",
      },
      {
        question: "Does nature or being outdoors help with chronic pain?",
        answer:
          "Modestly, and the evidence is early. Time in nature is linked to lower chronic pain symptoms, and immersive “nature” virtual reality engages the brain's own top-down pain-dampening systems in experimental studies. But the randomized trials are small and short: in one 2025 trial, thirty minutes of nature sounds during burn-dressing changes eased pain within the group, yet the difference against usual care was not statistically significant. Treat it as a low-risk addition to a plan, not a replacement for one.",
      },
      {
        question: "Are psychedelics used to treat pain?",
        answer:
          "Psilocybin remains experimental for pain. A small fibromyalgia study reported improvements in sleep and pain, but without a comparison group it could not show how much the drug contributed.",
      },
    ],
    references: [
      {
        source: "JAMA Psychiatry / PubMed",
        title: "Effect of Pain Reprocessing Therapy vs Placebo and Usual Care for Patients With Chronic Back Pain: A Randomized Clinical Trial",
        url: "https://pubmed.ncbi.nlm.nih.gov/34586357/",
      },
      {
        source: "FDA",
        title: "De Novo classification request for EaseVRx (DEN210014)",
        url: "https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210014.pdf",
      },
      {
        source: "University of Colorado Boulder",
        title:
          "Pain reprocessing therapy trial (Ashar et al., JAMA Psychiatry, 2021)",
        url: "https://www.colorado.edu/today/2021/09/29/how-therapy-not-pills-can-nix-chronic-pain-and-change-brain",
      },
      {
        source: "Burns / PubMed",
        title:
          "Zarei et al. – Effect of nature-based sounds on pain and anxiety during dressing changes in hospitalized burn patients: a randomized controlled trial (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/41066932/",
      },
      {
        source: "Curr Opin Support Palliat Care / PubMed",
        title:
          "Hughes – Immersive nature-based virtual reality for chronic pain: from analgesia to accessibility (2025)",
        url: "https://pubmed.ncbi.nlm.nih.gov/40679918/",
      },
      {
        source: "Frontiers in Pain Research",
        title:
          "Psilocybin-assisted therapy in fibromyalgia – open-label pilot (2025)",
        url: "https://www.frontiersin.org/journals/pain-research/articles/10.3389/fpain.2025.1527783/full",
      },
    ],
    related: [
      {
        title: "How pain works",
        href: "/understanding-pain/how-pain-works",
        blurb: "Why the brain, not the injury alone, builds pain.",
      },
      {
        title: "Acute vs. chronic pain",
        href: "/understanding-pain/acute-vs-chronic-pain",
        blurb: "The sensitized alarm these treatments aim to calm.",
      },
      {
        title: "Attention and distraction",
        href: "/understanding-pain/attention-and-distraction",
        blurb: "Explore the role of attention in the experience of pain.",
      },
    ],
  },
];
