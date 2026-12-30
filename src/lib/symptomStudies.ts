import type { StudyTable } from "./evidence";
import type { Reference } from "./understanding";

type Study = Omit<StudyTable["rows"][number], "source"> & { pmid: string; title: string };

// A single PMID supplies both the table link and the article bibliography.
function studies(id: string, caption: string, records: Study[]) {
  const references: Reference[] = records.map(({ pmid, title }) => ({
    source: "PubMed",
    title,
    url: "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/",
  }));
  const table: StudyTable = {
    kind: "studies",
    id,
    caption,
    rows: records.map(({ topic, measure, limit }, i) => ({
      topic, measure, limit, source: references[i].url,
    })),
  };
  return { references, table };
}

export const symptomStudies = {
  bodyAches: studies("onset-studies", "Muscle aches during illness and after a medication change", [
    {
      pmid: "30803847",
      title: "Factors Associated With Influenza in an Emergency Department Setting",
      topic: "Flu testing",
      measure: "Among 119 emergency department patients with respiratory symptoms, muscle aches were more common in those who tested positive for flu.",
      limit: "The study involved people with a respiratory illness. Aches alone cannot confirm flu.",
    },
    {
      pmid: "23183941",
      title: "Effect of statins on skeletal muscle function",
      topic: "Muscle symptoms during a statin trial",
      measure: "In a six-month trial, 19 people taking atorvastatin and 10 taking placebo developed muscle pain.",
      limit: "The trial tested one statin in healthy volunteers. Ask your prescriber about new symptoms before changing treatment.",
    },
  ]),
  tingling: studies("patterns-studies", "How researchers studied changes in hand and foot sensation", [
    {
      pmid: "21929918",
      title: "Often atypical? The distribution of sensory disturbance in carpal tunnel syndrome",
      topic: "Carpal tunnel syndrome",
      measure: "Among 64 people with confirmed carpal tunnel syndrome, changes in sensation were common in the index finger. Some also reported changes in the little finger.",
      limit: "These participants already had the condition. A finger pattern alone cannot confirm it.",
    },
    {
      pmid: "27088890",
      title: "The Pain in Neuropathy Study (PiNS): a cross-sectional observational study determining the somatosensory phenotype of painful and painless diabetic neuropathy",
      topic: "Diabetic neuropathy",
      measure: "Researchers tested nerve function and recorded pain in 191 people with diabetic peripheral neuropathy. People with more severe neuropathy tended to report more pain.",
      limit: "The study compared people at one point in time. It cannot explain tingling in someone without a diagnosis.",
    },
  ]),
  painComparison: studies("compare-studies", "What pain descriptions add to an examination", [
    {
      pmid: "15733628",
      title: "Comparison of pain syndromes associated with nervous or somatic lesions and development of a new neuropathic pain diagnostic questionnaire (DN4)",
      topic: "Nerve pain assessment",
      measure: "In 160 patients, researchers compared descriptions of pain and bedside sensory findings with assessments by two specialists.",
      limit: "The DN4 assessment included a physical exam. A checklist of words alone cannot reproduce that assessment.",
    },
    {
      pmid: "31150093",
      title: "Neuropathic-Like Pain Symptoms in a Community-Dwelling Sample with or at Risk for Knee Osteoarthritis",
      topic: "Knee pain",
      measure: "Of 184 people with knee pain, 32 scored above a screening threshold for symptoms resembling nerve pain.",
      limit: "A screening score cannot confirm nerve damage or determine which treatment will help.",
    },
  ]),
  intermittentPain: studies("between-studies", "Two ways researchers studied pain that comes and goes", [
    {
      pmid: "28708009",
      title: "Triggering trigeminal neuralgia",
      topic: "Facial pain triggers",
      measure: "Of 140 people with trigeminal neuralgia, 136 described triggers for their attacks. Common examples included touching the face and talking.",
      limit: "Everyone in this study already had a diagnosis. A similar trigger cannot identify the cause of new facial pain.",
    },
    {
      pmid: "30995523",
      title: "'Acute flare-ups' in patients with, or at high risk of, knee osteoarthritis: a daily diary study with case-crossover analysis",
      topic: "Knee pain diaries",
      measure: "In a study of people with knee pain or osteoarthritis, 30 of 67 diary keepers recorded a total of 54 flares.",
      limit: "Researchers used a specific definition of a flare. Your symptoms may follow a different pattern.",
    },
  ]),
  normalTests: studies("results-studies", "When symptoms and test results tell different stories", [
    {
      pmid: "19411389",
      title: "Sokka and Pincus – ESR, C-reactive protein and rheumatoid factor at presentation in rheumatoid arthritis in Finland and the United States",
      topic: "Blood tests in rheumatoid arthritis",
      measure: "At two clinics, some people with rheumatoid arthritis had normal results on both common inflammation tests, ESR and CRP, at their first assessment.",
      limit: "Researchers reviewed records of patients with rheumatoid arthritis. The results cannot predict whether you have it.",
    },
    {
      pmid: "8208267",
      title: "Magnetic resonance imaging of the lumbar spine in people without back pain",
      topic: "Lower back MRI",
      measure: "Researchers found at least one bulging disc in 52% of 98 people who had no back pain.",
      limit: "A disc bulge can occur without symptoms. The study cannot tell whether a particular finding explains your pain.",
    },
  ]),
  migratoryPain: studies("patterns-studies", "How researchers studied joint flares and pain traveling down a leg", [
    {
      pmid: "30297331",
      title: "Identification of a distinct imaging phenotype may improve the management of palindromic rheumatism",
      topic: "Joint flares",
      measure: "Researchers used ultrasound to look for inflammation during and between attacks of palindromic rheumatism. They examined 31 of 79 participants during a flare.",
      limit: "The study focused on one condition. Pain that shifts between joints can have other causes.",
    },
    {
      pmid: "31608144",
      title: "Where do patients with MRI-confirmed single-level radiculopathy experience pain, and what is the clinical interpretability of these pain patterns?",
      topic: "Pain traveling down a leg",
      measure: "Researchers compared pain drawings from 93 people with confirmed compression of one of two lower back nerve roots. The patterns overlapped.",
      limit: "Clinicians could not reliably tell which nerve root was affected from a drawing alone.",
    },
  ]),
};
