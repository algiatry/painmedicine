import type { Reference } from "./understanding";
import type { FigureSource } from "../components/science/Figure";

// Keep the article bibliography and the shorter, scope-specific caption in sync.
function paper(pmid: string, source: string, title: string, scope: string) {
  const url = "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/";
  return {
    reference: { source, title, url } satisfies Reference,
    link: { label: scope + " · PMID " + pmid, href: url },
  };
}

export const papers = {
  shoulderOverlap: paper("32206519", "Katsuura et al.", "Overlapping, Masquerading, and Causative Cervical Spine and Shoulder Pathology: A Systematic Review",
    "Review of overlapping neck and shoulder symptoms"),
  crossSensitivity: paper("17920206", "Malykhina", "Neural mechanisms of pelvic organ cross-sensitization",
    "Review of shared pelvic sensory pathways"),
  endoMuscles: paper("33326662", "Phan et al.", "Widespread myofascial dysfunction and sensitisation in women with endometriosis-associated chronic pelvic pain: A cross-sectional study",
    "Study of muscle pain and sensitivity in endometriosis"),
  modulation: paper("29454976", "O'Brien et al.", "Defective Endogenous Pain Modulation in Fibromyalgia: A Meta-Analysis of Temporal Summation and Conditioned Pain Modulation Paradigms",
    "Meta-analysis of pain modulation in fibromyalgia"),
  substanceP: paper("7526868", "Russell et al.", "Elevated cerebrospinal fluid levels of substance P in patients with the fibromyalgia syndrome",
    "Study of substance P in spinal fluid"),
  cgrpSignal: paper("33008504", "Chen & Wu", "A new era for migraine: The role of calcitonin gene-related peptide in the trigeminovascular system",
    "CGRP and trigeminal signaling"),
  geneRepression: paper("33692134", "Moreno et al.", "Long-lasting analgesia via targeted in situ repression of NaV1.7 in mice",
    "Experimental NaV1.7 repression in mice"),
  acuteMigraine: paper("40238974", "American Family Physician", "Acute Migraine Headache: Treatment Strategies",
    "Review of acute migraine treatments"),
  alphaDelta: paper("27118808", "Alles & Smith", "The Anti-Allodynic Gabapentinoids: Myths, Paradoxes, and Acute Effects",
    "Gabapentinoid binding to calcium channel subunits"),
  descendingControl: paper("29160850", "Obata", "Analgesic Mechanisms of Antidepressants for Neuropathic Pain",
    "How antidepressants may affect pain pathways"),
  gabapentinReview: paper("28597471", "Wiffen et al.", "Gabapentin for chronic neuropathic pain in adults",
    "Cochrane review of gabapentin for nerve pain"),
  duloxetineReview: paper("24385423", "Lunn et al.", "Duloxetine for treating painful neuropathy, chronic pain or fibromyalgia",
    "Duloxetine review including fibromyalgia"),
  combinedRehab: paper("25694111", "Kamper et al.", "Multidisciplinary biopsychosocial rehabilitation for chronic low back pain: Cochrane systematic review and meta-analysis",
    "Review of coordinated rehabilitation for chronic low back pain"),
  paracetamol: paper("21054454", "Toussaint et al.", "What do we (not) know about how paracetamol (acetaminophen) works?",
    "Review of proposed acetaminophen mechanisms"),

  gate: paper("5320816", "Melzack & Wall", "Pain mechanisms: a new theory",
    "Original gate control theory"),
  mechanisms: paper("26835783", "Kosek et al.", "Do we need a third mechanistic descriptor for chronic pain states?",
    "Proposal for a third pain descriptor"),
  touch: paper("10805332", "Burstein et al.", "An association between migraine and cutaneous allodynia",
    "Clinical example of allodynia in migraine"),
  affect: paper("9252330", "Rainville et al.", "Pain affect encoded in human anterior cingulate but not somatosensory cortex",
    "Brain imaging study of pain unpleasantness"),
  fear: paper("18242858", "Leeuw et al.", "Exposure in vivo versus operant graded activity in chronic low back pain patients: results of a randomized controlled trial",
    "Randomized trial of two approaches for chronic low back pain"),
  assessment: paper("15042521", "Tan et al.", "Validation of the Brief Pain Inventory for chronic nonmalignant pain",
    "Assessment example · Brief Pain Inventory validation study"),
  organ: paper("23726390", "Coxib and traditional NSAID Trialists’ Collaboration",
    "Vascular and upper gastrointestinal effects of non-steroidal anti-inflammatory drugs: meta-analyses of individual participant data from randomised trials",
    "Meta-analysis of NSAID trials on vascular and gastrointestinal risks"),
  combinations: paper("23299844", "Lapi et al.",
    "Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study",
    "Case-control study of NSAIDs, blood pressure medicines and kidney injury"),
};

export const sedativeWarning: Reference = {
  source: "FDA",
  title: "New safety measures for opioid analgesics, prescription opioid cough products and benzodiazepines",
  url: "https://www.fda.gov/drugs/food-and-drug-administration-overdose-prevention-framework/new-safety-measures-announced-opioid-analgesics-prescription-opioid-cough-products-and",
};

const terminology = { label: "IASP pain terminology", href: "https://www.iasp-pain.org/resources/terminology/" };
const acetaminophen = {
  label: "FDA guidance on acetaminophen and duplicate ingredients",
  href: "https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen",
};

export const figureSources = {
  signaling: [
    papers.gate.link,
    { label: "Review of gate control theory", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4676495/" },
  ],
  mechanisms: [terminology, papers.mechanisms.link],
  touch: [terminology, papers.touch.link],
  emotion: [
    { label: "Review of cognitive and emotional control of pain", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4465351/" },
    papers.affect.link,
  ],
  fear: [
    { label: "Review of the fear-avoidance model", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4383173/" },
    papers.fear.link,
  ],
  visit: [
    { label: "Stanford Medicine guide to planning a visit", href: "https://med.stanford.edu/pain/patients/planning-your-visit.html" },
    papers.assessment.link,
  ],
  practice: [
    { label: "ABMS guide to board certification and patient verification", href: "https://abms.org/board-certification/" },
    { label: "IASP guidance on pain treatment services", href: "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/" },
  ],
  organ: [
    acetaminophen,
    { label: "NIDDK guidance on kidney safety", href: "https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe" },
    papers.organ.link,
  ],
  combinations: [
    acetaminophen,
    { label: "FDA warning on opioids and benzodiazepines", href: sedativeWarning.url },
    papers.combinations.link,
  ],
  openPlacebo: [
    { label: "Carvalho trial of open-label placebo for back pain", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5113234/" },
  ],
  remifentanil: [
    { label: "Bingel heat-pain experiment in healthy volunteers · PMID 21325618", href: "https://pubmed.ncbi.nlm.nih.gov/21325618/" },
  ],
  samson: [
    { label: "SAMSON crossover trial of statin symptoms · PMID 34531021", href: "https://pubmed.ncbi.nlm.nih.gov/34531021/" },
  ],
  codeine: [
    { label: "NCBI review of CYP2D6 and codeine metabolism", href: "https://www.ncbi.nlm.nih.gov/books/NBK100662/" },
    { label: "CPIC guidance on opioid pharmacogenetics", href: "https://files.cpicpgx.org/data/guideline/publication/opioids/2020/33387367.pdf" },
  ],
  sedation: [
    { label: "CDC guidance on sedative combinations and naloxone", href: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
  ],
  acuteOpioids: [
    { label: "Overview of 59 reviews of opioids for acute pain · PMID 41739420", href: "https://pubmed.ncbi.nlm.nih.gov/41739420/" },
    { label: "OPAL trial of acute back and neck pain · PMID 37392748", href: "https://pubmed.ncbi.nlm.nih.gov/37392748/" },
  ],
  ketamine: [
    { label: "Consensus guidance on monitored IV ketamine for chronic pain · PMID 29870458", href: "https://pubmed.ncbi.nlm.nih.gov/29870458/" },
    { label: "ASA safety concerns about home delivery", href: "https://www.asahq.org/about-asa/newsroom/news-releases/2026/06/boom-in-ketamine-clinics-and-at-home-delivery-sparks-safety-concerns" },
  ],
  breathing: [
    { label: "Dahan study comparing IV buprenorphine and fentanyl · PMID 15833777", href: "https://pubmed.ncbi.nlm.nih.gov/15833777/" },
    { label: "Butrans label warnings about breathing and sedatives", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=794aa355-66de-41b8-aedf-f2c40f6bc664" },
  ],
  cannabinoids: [
    { label: "BMJ systematic review of cannabinoids for chronic pain · PMID 34497047", href: "https://pubmed.ncbi.nlm.nih.gov/34497047/" },
  ],
  taper: [
    { label: "CDC guidance on individualized opioid tapering", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/" },
    { label: "Observational study of risks associated with tapering · PMID 34342618", href: "https://pubmed.ncbi.nlm.nih.gov/34342618/" },
  ],
  mint: [
    { label: "MINT trials of radiofrequency denervation plus exercise · PMID 28672319", href: "https://pubmed.ncbi.nlm.nih.gov/28672319/" },
    { label: "NICE guideline NG59 on selection for radiofrequency denervation", href: "https://www.nice.org.uk/guidance/ng59" },
  ],
  epidural: [
    { label: "Systematic review of epidural injections for radiculopathy and stenosis · PMID 26302454", href: "https://pubmed.ncbi.nlm.nih.gov/26302454/" },
    { label: "LESS trial of injections for lumbar spinal stenosis · PMID 24988555", href: "https://pubmed.ncbi.nlm.nih.gov/24988555/" },
  ],
  vertebroplasty: [
    { label: "Kallmes sham-controlled vertebroplasty trial · PMID 19657122", href: "https://pubmed.ncbi.nlm.nih.gov/19657122/" },
    { label: "Buchbinder sham-controlled vertebroplasty trial · PMID 19657121", href: "https://pubmed.ncbi.nlm.nih.gov/19657121/" },
  ],
  palliative: [
    { label: "Temel trial in metastatic non-small-cell lung cancer · PMID 20818875", href: "https://pubmed.ncbi.nlm.nih.gov/20818875/" },
  ],
  shoulder: [
    { label: "SIX-Shoulder trial of injection and exercise therapy · PMID 41534300", href: "https://pubmed.ncbi.nlm.nih.gov/41534300/" },
  ],
  lowBack: [
    { label: "WHO overview of nonspecific low back pain", href: "https://www.who.int/news-room/fact-sheets/detail/low-back-pain" },
    { label: "Systematic review of spine imaging in people without symptoms", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/" },
  ],
  sciatica: [
    { label: "NHS guide to sciatica symptoms", href: "https://www.nhs.uk/conditions/sciatica/" },
    { label: "Ropper and Zafonte review of sciatica · PMID 25806916", href: "https://pubmed.ncbi.nlm.nih.gov/25806916/" },
  ],
  widespread: [
    { label: "Revised fibromyalgia diagnostic criteria · PMID 27916278", href: "https://pubmed.ncbi.nlm.nih.gov/27916278/" },
    { label: "NIAMS guide to widespread pain and other symptoms", href: "https://www.niams.nih.gov/health-topics/fibromyalgia" },
  ],
  nerveDamage: [
    { label: "Review of nerve injury and pain signaling", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/" },
    { label: "IASP definition of neuropathic pain", href: "https://www.iasp-pain.org/resources/terminology/" },
  ],
  lengthDependent: [
    { label: "NINDS guide to peripheral neuropathy", href: "https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy" },
    { label: "Clinical review of neuropathic pain patterns", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/" },
  ],
  migrainePhases: [
    { label: "Clinical review of migraine · PMID 33211930", href: "https://pubmed.ncbi.nlm.nih.gov/33211930/" },
    { label: "MedlinePlus guide to the phases of an attack", href: "https://medlineplus.gov/migraine.html" },
  ],
  migrainePathway: [
    { label: "Charles review of migraine mechanisms · PMID 29229375", href: "https://pubmed.ncbi.nlm.nih.gov/29229375/" },
  ],
  jointChanges: [
    { label: "NIAMS overview of joint changes in osteoarthritis", href: "https://www.niams.nih.gov/health-topics/osteoarthritis" },
    { label: "Rheumatoid arthritis review covering joint inflammation · PMID 27156434", href: "https://pubmed.ncbi.nlm.nih.gov/27156434/" },
  ],
  jointTiming: [
    { label: "NIAMS guide to osteoarthritis symptoms", href: "https://www.niams.nih.gov/health-topics/osteoarthritis" },
    { label: "Clinical review of rheumatoid arthritis · PMID 27156434", href: "https://pubmed.ncbi.nlm.nih.gov/27156434/" },
  ],
  diabeticPattern: [
    { label: "NIDDK guide to diabetic peripheral neuropathy", href: "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy" },
    { label: "Review of diabetic neuropathy and sensory changes", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7096070/" },
  ],
  stenosis: [
    { label: "Review of symptoms and posture in lumbar stenosis", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3260477/" },
    { label: "MedlinePlus overview of spinal stenosis", href: "https://medlineplus.gov/spinalstenosis.html" },
  ],
  neckPatterns: [
    { label: "Review of neck pain diagnosis and management · PMID 28807894", href: "https://pubmed.ncbi.nlm.nih.gov/28807894/" },
  ],
  budapest: [
    { label: "Validation study of the Budapest criteria · PMID 20493633", href: "https://pubmed.ncbi.nlm.nih.gov/20493633/" },
    { label: "Clinical overview of complex regional pain syndrome", href: "https://www.ncbi.nlm.nih.gov/books/NBK430719/" },
  ],
  shingles: [
    { label: "CDC guidance on rash healing and persistent pain", href: "https://www.cdc.gov/shingles/hcp/clinical-signs/index.html" },
    { label: "CDC overview of antiviral treatment timing", href: "https://www.cdc.gov/shingles/hcp/clinical-overview/index.html" },
    { label: "National Institute on Aging guide to the course of shingles", href: "https://www.nia.nih.gov/health/shingles/shingles" },
  ],
  facialBranches: [
    { label: "NINDS guide to trigeminal nerve branches", href: "https://www.ninds.nih.gov/health-information/disorders/trigeminal-neuralgia" },
    { label: "Clinical review of trigeminal neuralgia · PMID 32813951", href: "https://pubmed.ncbi.nlm.nih.gov/32813951/" },
  ],
  duration: [
    { label: "European Pain Federation overview of ICD-11", href: "https://europeanpainfederation.eu/icd-11-and-chronic-pain/" },
    { label: "Classification of chronic pain · PMID 33863861", href: "https://pubmed.ncbi.nlm.nih.gov/33863861/" },
  ],
  numericPain: [
    { label: "Clinical overview of numeric pain assessment", href: "https://www.ncbi.nlm.nih.gov/books/NBK556098/" },
  ],
  dol: [
    { label: "Hardy, Wolff and Goodell on pain discrimination", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC439460/" },
    { label: "Wellcome history of the dol scale", href: "https://wellcomecollection.org/stories/getting-the-measure-of-pain" },
  ],
  dailyImpact: [
    { label: "Clinical assessment of pain and daily function", href: "https://www.ncbi.nlm.nih.gov/books/NBK556098/" },
    { label: "IASP definition of pain and personal experience", href: "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/" },
  ],
  sleepCycle: [
    { label: "Review of longitudinal research on sleep and pain", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4046588/" },
  ],
  sleepLoss: [
    { label: "Brain imaging after sleep deprivation", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6433768/" },
    { label: "Sleep loss and conditioned pain modulation", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6892491/" },
  ],
  placeboPath: [
    { label: "Naloxone and placebo analgesia · PMID 80579", href: "https://pubmed.ncbi.nlm.nih.gov/80579/" },
    { label: "Spinal cord imaging during placebo analgesia · PMID 19833962", href: "https://pubmed.ncbi.nlm.nih.gov/19833962/" },
    { label: "Review of learning and expectation in placebo effects", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013051/" },
  ],
  noceboPath: [
    { label: "Postoperative study of nocebo pain and proglumide · PMID 9211474", href: "https://pubmed.ncbi.nlm.nih.gov/9211474/" },
    { label: "Experimental pain and stress hormone responses · PMID 17108175", href: "https://pubmed.ncbi.nlm.nih.gov/17108175/" },
    { label: "Clinical review of placebo and nocebo effects · PMID 32023375", href: "https://pubmed.ncbi.nlm.nih.gov/32023375/" },
  ],
  attention: [
    { label: "Imaging attention and the periaqueductal gray · PMID 11923440", href: "https://pubmed.ncbi.nlm.nih.gov/11923440/" },
    { label: "Functional MRI study of attention during pain · PMID 11844731", href: "https://pubmed.ncbi.nlm.nih.gov/11844731/" },
  ],
  sensitization: [
    { label: "IASP terminology for pain and sensitization", href: "https://www.iasp-pain.org/resources/terminology/" },
    { label: "Review of central sensitization · PMID 20961685", href: "https://pubmed.ncbi.nlm.nih.gov/20961685/" },
  ],
  stimulationSites: [
    { label: "Brain stimulation trial in neuropathic pain · PMID 34196698", href: "https://pubmed.ncbi.nlm.nih.gov/34196698/" },
    { label: "High-frequency spinal stimulation in diabetic neuropathy · PMID 33818600", href: "https://pubmed.ncbi.nlm.nih.gov/33818600/" },
    { label: "EVOKE study of closed-loop spinal stimulation · PMID 37640452", href: "https://pubmed.ncbi.nlm.nih.gov/37640452/" },
    { label: "Dorsal root ganglion stimulation trial · PMID 28030470", href: "https://pubmed.ncbi.nlm.nih.gov/28030470/" },
    { label: "Peripheral stimulation after amputation · PMID 30954936", href: "https://pubmed.ncbi.nlm.nih.gov/30954936/" },
  ],
  brainTherapies: [
    { label: "Pain reprocessing trial in chronic back pain · PMID 34586357", href: "https://pubmed.ncbi.nlm.nih.gov/34586357/" },
    { label: "FDA decision summary for EaseVRx", href: "https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210014.pdf" },
    { label: "Open-label pilot of psilocybin-assisted therapy in fibromyalgia", href: "https://www.frontiersin.org/journals/pain-research/articles/10.3389/fpain.2025.1527783/full" },
  ],
  rehabilitation: [
    { label: "Cochrane overview of exercise for chronic pain · PMID 28436583", href: "https://pubmed.ncbi.nlm.nih.gov/28436583/" },
    { label: "Cochrane review of psychological therapies · PMID 32794606", href: "https://pubmed.ncbi.nlm.nih.gov/32794606/" },
  ],
  mindfulness: [
    { label: "Cherkin trial of mindfulness, CBT and usual care · PMID 27002445", href: "https://pubmed.ncbi.nlm.nih.gov/27002445/" },
  ],
  mirror: [
    { label: "Clinical overview of CRPS rehabilitation", href: "https://www.ncbi.nlm.nih.gov/books/NBK430719/" },
    { label: "Cochrane review of physiotherapy for CRPS · PMID 35579382", href: "https://pubmed.ncbi.nlm.nih.gov/35579382/" },
    { label: "Study of sensory maps in chronic CRPS · PMID 31570533", href: "https://pubmed.ncbi.nlm.nih.gov/31570533/" },
  ],
  procedureTargets: [
    { label: "Lumbar epidural anatomy", href: "https://www.ncbi.nlm.nih.gov/books/NBK470189/" },
    { label: "Radiofrequency ablation overview", href: "https://www.ncbi.nlm.nih.gov/books/NBK482387/" },
    { label: "Archived StatPearls overview of stimulator placement", href: "https://www.ncbi.nlm.nih.gov/books/NBK555994/" },
  ],
  procedureDuration: [
    { label: "Review of epidural injection outcomes · PMID 26302454", href: "https://pubmed.ncbi.nlm.nih.gov/26302454/" },
    { label: "Cleveland Clinic on the duration of ablation relief", href: "https://my.clevelandclinic.org/health/treatments/17411-radiofrequency-ablation" },
    { label: "EVOKE follow-up of two stimulation systems at 36 months · PMID 37640452", href: "https://pubmed.ncbi.nlm.nih.gov/37640452/" },
  ],
  stimulatorTrial: [
    { label: "Consensus guidance on patient selection and trial assessment · PMID 37001888", href: "https://pubmed.ncbi.nlm.nih.gov/37001888/" },
  ],
  stimulatorStudies: [
    { label: "High-frequency stimulation for painful diabetic neuropathy · PMID 33818600", href: "https://pubmed.ncbi.nlm.nih.gov/33818600/" },
    { label: "Kemler trial in complex regional pain syndrome · PMID 10965008", href: "https://pubmed.ncbi.nlm.nih.gov/10965008/" },
    { label: "ACCURATE trial of dorsal root ganglion stimulation · PMID 28030470", href: "https://pubmed.ncbi.nlm.nih.gov/28030470/" },
    { label: "EVOKE trial in chronic back and leg pain · PMID 31870766", href: "https://pubmed.ncbi.nlm.nih.gov/31870766/" },
    { label: "Review of burst versus tonic stimulation · PMID 42742508", href: "https://pubmed.ncbi.nlm.nih.gov/42742508/" },
    { label: "Burst stimulation versus placebo after spine surgery · PMID 36255427", href: "https://pubmed.ncbi.nlm.nih.gov/36255427/" },
    { label: "Cochrane review of stimulation for low back pain · PMID 36878313", href: "https://pubmed.ncbi.nlm.nih.gov/36878313/" },
  ],
  activityPattern: [
    { label: "NHS guide to activity pacing", href: "https://www.merseycare.nhs.uk/chronic-pain/pacing" },
    { label: "Review of pacing outcomes in chronic pain · PMID 31120836", href: "https://pubmed.ncbi.nlm.nih.gov/31120836/" },
  ],
  topicalOptions: [
    { label: "Cochrane review of topical NSAIDs · PMID 27103611", href: "https://pubmed.ncbi.nlm.nih.gov/27103611/" },
    { label: "Cochrane review of topical lidocaine · PMID 25058164", href: "https://pubmed.ncbi.nlm.nih.gov/25058164/" },
    { label: "Cochrane review of high-concentration capsaicin · PMID 28085183", href: "https://pubmed.ncbi.nlm.nih.gov/28085183/" },
    { label: "Mechanism of the capsaicin patch · PMID 21852280", href: "https://pubmed.ncbi.nlm.nih.gov/21852280/" },
  ],
  topicalDepth: [
    { label: "ACR and Arthritis Foundation osteoarthritis guideline · PMID 31908149", href: "https://pubmed.ncbi.nlm.nih.gov/31908149/" },
    { label: "Review of topical NSAIDs for chronic musculoskeletal pain · PMID 27103611", href: "https://pubmed.ncbi.nlm.nih.gov/27103611/" },
  ],
  medialBranch: [
    { label: "NICE guidance on selecting patients for lumbar denervation", href: "https://www.nice.org.uk/guidance/ng59" },
    { label: "Radiofrequency ablation technique", href: "https://www.ncbi.nlm.nih.gov/books/NBK482387/" },
  ],
  epiduralTarget: [
    { label: "Anatomy of a lumbar epidural injection", href: "https://www.ncbi.nlm.nih.gov/books/NBK470189/" },
    { label: "NICE guidance on epidurals for sciatica", href: "https://www.nice.org.uk/guidance/ng59" },
    { label: "Review of epidural injections for radiculopathy and stenosis · PMID 26302454", href: "https://pubmed.ncbi.nlm.nih.gov/26302454/" },
  ],
  relaxantGroups: [
    { label: "BMJ review and classification of muscle relaxants · PMID 34233900", href: "https://pubmed.ncbi.nlm.nih.gov/34233900/" },
  ],
  relaxantStudies: [
    { label: "ACP guideline on low back pain · PMID 28192789", href: "https://pubmed.ncbi.nlm.nih.gov/28192789/" },
    { label: "BMJ review of benefits and adverse effects · PMID 34233900", href: "https://pubmed.ncbi.nlm.nih.gov/34233900/" },
    { label: "Emergency department trial of naproxen with cyclobenzaprine · PMID 26501533", href: "https://pubmed.ncbi.nlm.nih.gov/26501533/" },
  ],
  jointTarget: [
    { label: "Review of knee joint steroid injections · PMID 26490760", href: "https://pubmed.ncbi.nlm.nih.gov/26490760/" },
    { label: "Lumbar epidural injection anatomy", href: "https://www.ncbi.nlm.nih.gov/books/NBK470189/" },
  ],
  intrathecal: [
    { label: "Johns Hopkins guide to pump and catheter placement", href: "https://www.hopkinsmedicine.org/health/expert-qa/intrathecal-pain-pump" },
    { label: "Consensus recommendations on intrathecal drug delivery · PMID 28042904", href: "https://pubmed.ncbi.nlm.nih.gov/28042904/" },
  ],
  progression: [
    { label: "Exercise review in chronic low back pain · PMID 34580864", href: "https://pubmed.ncbi.nlm.nih.gov/34580864/" },
    { label: "NHS examples of activity planning", href: "https://www.merseycare.nhs.uk/chronic-pain/pacing" },
  ],
  pacing: [
    { label: "NHS guide to balancing activity and rest", href: "https://www.merseycare.nhs.uk/chronic-pain/pacing" },
    { label: "Systematic review of pacing in chronic pain · PMID 31120836", href: "https://pubmed.ncbi.nlm.nih.gov/31120836/" },
  ],
  precisionTargets: [
    papers.alphaDelta.link,
    papers.cgrpSignal.link,
    papers.geneRepression.link,
  ],
  teamRoles: [
    { label: "IASP guidance on pain treatment services", href: "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/" },
    { label: "Cleveland Clinic overview of pain team roles", href: "https://my.clevelandclinic.org/health/treatments/21514-pain-management" },
  ],
  kratomProducts: [
    { label: "FDA overview of kratom and its risks", href: "https://www.fda.gov/news-events/public-health-focus/fda-and-kratom" },
    { label: "FDA guide to identifying concentrated 7-OH products", href: "https://www.fda.gov/news-events/public-health-focus/hiding-plain-sight-7-oh-products" },
  ],
  dependence: [
    { label: "CDC guidance on withdrawal, tapering and opioid use disorder", href: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
  ],
  evidenceExamples: [
    { label: "Cochrane overview of exercise for chronic pain · PMID 28436583", href: "https://pubmed.ncbi.nlm.nih.gov/28436583/" },
    { label: "Cochrane review of psychological therapies · PMID 32794606", href: "https://pubmed.ncbi.nlm.nih.gov/32794606/" },
    { label: "SPACE trial of opioid and nonopioid strategies · PMID 29509867", href: "https://pubmed.ncbi.nlm.nih.gov/29509867/" },
  ],
  combinedCare: [
    papers.combinedRehab.link,
    { label: "CDC guidance on combining treatments and checking risks", href: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
  ],
  cgrpTargets: [
    papers.cgrpSignal.link,
    { label: "Erenumab prevention trial · PMID 29171821", href: "https://pubmed.ncbi.nlm.nih.gov/29171821/" },
    { label: "Rimegepant prescribing information", href: "https://labeling.pfizer.com/ShowLabeling.aspx?id=19036" },
  ],
  migraineUses: [
    papers.acuteMigraine.link,
    { label: "American Headache Society statement on CGRP prevention · PMID 38466028", href: "https://pubmed.ncbi.nlm.nih.gov/38466028/" },
    { label: "PREEMPT trials in chronic migraine · PMID 20487038", href: "https://pubmed.ncbi.nlm.nih.gov/20487038/" },
    { label: "Rimegepant indications for adults", href: "https://labeling.pfizer.com/ShowLabeling.aspx?id=19036" },
  ],
  nerveTargets: [
    papers.alphaDelta.link,
    papers.descendingControl.link,
  ],
  nerveIndications: [
    papers.gabapentinReview.link,
    papers.duloxetineReview.link,
    { label: "Placebo-controlled pregabalin trial in sciatica · PMID 28328324", href: "https://pubmed.ncbi.nlm.nih.gov/28328324/" },
    { label: "NICE guidance on chronic primary pain", href: "https://www.nice.org.uk/guidance/ng193" },
  ],
  suzetrigineTarget: [
    { label: "Journavx prescribing information and mechanism", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0976da4-1d20-4517-945c-b60ed2f41c12" },
    { label: "VX-548 trial in acute postoperative pain · PMID 37530822", href: "https://pubmed.ncbi.nlm.nih.gov/37530822/" },
  ],
  commonAnalgesics: [
    papers.paracetamol.link,
    { label: "NSAID mechanisms and risks", href: "https://www.ncbi.nlm.nih.gov/books/NBK547742/" },
    { label: "Review of oral pain medicines after acute soft tissue injury · PMID 32797734", href: "https://pubmed.ncbi.nlm.nih.gov/32797734/" },
  ],
  complementaryCare: [
    { label: "Acupuncture meta-analysis for chronic pain · PMID 22965186", href: "https://pubmed.ncbi.nlm.nih.gov/22965186/" },
    { label: "Cochrane overview of TENS for chronic pain · PMID 30941745", href: "https://pubmed.ncbi.nlm.nih.gov/30941745/" },
    { label: "Spinal manipulation review for chronic low back pain · PMID 21328304", href: "https://pubmed.ncbi.nlm.nih.gov/21328304/" },
  ],
  headachePatterns: [
    { label: "Clinical review of tension-type headache · PMID 33767185", href: "https://pubmed.ncbi.nlm.nih.gov/33767185/" },
    { label: "Clinical review of cluster headache · PMID 29493566", href: "https://pubmed.ncbi.nlm.nih.gov/29493566/" },
  ],
  arthritisOptions: [
    { label: "ACR and Arthritis Foundation osteoarthritis guideline · PMID 31908163", href: "https://pubmed.ncbi.nlm.nih.gov/31908163/" },
    { label: "Review of knee steroid injections · PMID 26490760", href: "https://pubmed.ncbi.nlm.nih.gov/26490760/" },
    { label: "Randomized trial of total knee replacement · PMID 26488691", href: "https://pubmed.ncbi.nlm.nih.gov/26488691/" },
  ],
  trainingRoutes: [
    { label: "ACGME pain medicine fellowship requirements", href: "https://www.acgme.org/globalassets/pfassets/programrequirements/2026-prs/530_painmedicine_2026.pdf" },
    { label: "ABMS requirements by certifying board", href: "https://abms.org/wp-content/uploads/2026/10/ABMS-Member-Board-Requirements-for-Initial-Certification-Subspecialty_20261028.pdf" },
    { label: "American Board of Anesthesiology exam overview", href: "https://www.theaba.org/subspecialty-exam-type/pain-medicine-exam/" },
  ],
  medicationSites: [
    { label: "NSAIDs and inflammatory signaling", href: "https://www.ncbi.nlm.nih.gov/books/NBK547742/" },
    { label: "FDA overview of suzetrigine and peripheral pain signals", href: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain" },
    { label: "Review of nerve pain medicines and topical treatments", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493167/" },
    papers.alphaDelta.link,
    papers.descendingControl.link,
    { label: "CDC guidance on opioids for pain", href: "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm" },
    papers.paracetamol.link,
  ],
  deepHip: [
    { label: "Review of sciatic nerve and piriformis variants · PMID 19998490", href: "https://pubmed.ncbi.nlm.nih.gov/19998490/" },
    { label: "Deep gluteal anatomy and nerve entrapment · PMID 27011826", href: "https://pubmed.ncbi.nlm.nih.gov/27011826/" },
    { label: "BodyParts3D anatomical data", href: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" },
  ],
  piriformisSigns: [
    { label: "Systematic review of reported clinical features · PMID 20596735", href: "https://pubmed.ncbi.nlm.nih.gov/20596735/" },
    { label: "Updated review of symptoms and examination findings · PMID 28836092", href: "https://pubmed.ncbi.nlm.nih.gov/28836092/" },
  ],
  fibromyalgiaFindings: [
    { label: "Brain imaging during pressure stimulation · PMID 12115241", href: "https://pubmed.ncbi.nlm.nih.gov/12115241/" },
    papers.substanceP.link,
    papers.modulation.link,
  ],
  cancerSources: [
    { label: "National Cancer Institute guide to cancer pain", href: "https://www.cancer.gov/about-cancer/treatment/side-effects/pain" },
    { label: "ASCO guideline on pain in adult cancer survivors · PMID 27458286", href: "https://pubmed.ncbi.nlm.nih.gov/27458286/" },
  ],
  surgicalRecovery: [
    { label: "IASP classification of chronic postsurgical pain · PMID 30586070", href: "https://pubmed.ncbi.nlm.nih.gov/30586070/" },
    { label: "Review of pain trajectories after surgery · PMID 30983589", href: "https://pubmed.ncbi.nlm.nih.gov/30983589/" },
  ],
  endometriosisLayers: [
    { label: "ESHRE guideline on endometriosis", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/" },
    papers.endoMuscles.link,
  ],
  jawSites: [
    { label: "NIDCR guide to jaw joints and muscles", href: "https://www.nidcr.nih.gov/health-info/tmd" },
    { label: "Diagnostic criteria for muscle and joint pain · PMID 24482784", href: "https://pubmed.ncbi.nlm.nih.gov/24482784/" },
  ],
  jawClick: [
    { label: "NIDCR guidance on painless jaw sounds", href: "https://www.nidcr.nih.gov/health-info/tmd" },
    { label: "Clinical criteria for disc displacement · PMID 24482784", href: "https://pubmed.ncbi.nlm.nih.gov/24482784/" },
    { label: "Review of pain mechanisms in jaw disorders · PMID 27422858", href: "https://pubmed.ncbi.nlm.nih.gov/27422858/" },
  ],
  pelvicOverlap: [
    { label: "Clinical review of chronic pelvic pain in women · PMID 34128995", href: "https://pubmed.ncbi.nlm.nih.gov/34128995/" },
    papers.crossSensitivity.link,
  ],
  pelvicDomains: [
    { label: "Original UPOINT study of symptom patterns and severity · PMID 19118880", href: "https://pubmed.ncbi.nlm.nih.gov/19118880/" },
  ],
  strokePathway: [
    { label: "Clinical review of central post-stroke pain · PMID 19679277", href: "https://pubmed.ncbi.nlm.nih.gov/19679277/" },
    { label: "Mapping thalamic lesions associated with pain · PMID 22719000", href: "https://pubmed.ncbi.nlm.nih.gov/22719000/" },
  ],
  strokeTiming: [
    { label: "Meta-analysis of central post-stroke pain onset · PMID 32451951", href: "https://pubmed.ncbi.nlm.nih.gov/32451951/" },
  ],
  shoulderSites: [
    { label: "Clinical review of shoulder pain in primary care · PMID 42606850", href: "https://pubmed.ncbi.nlm.nih.gov/42606850/" },
    papers.shoulderOverlap.link,
  ],
} satisfies Record<string, FigureSource[]>;
