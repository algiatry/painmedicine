export const TRIAL_REGISTRY_METHODOLOGY = {
  source: "ClinicalTrials.gov API v2",
  searchAreas: [
    "Spinal cord stimulation",
    "Dorsal root ganglion stimulation",
    "Peripheral nerve stimulation",
    "Neuromodulation for pain",
  ],
  inclusion: [
    "Human clinical research with an identifiable neuromodulation intervention.",
    "Interventional and observational study records.",
    "Recruiting, not-yet-recruiting, active, completed, suspended, terminated and withdrawn records when returned by the source.",
    "Pilot, feasibility and mechanistic studies when the intervention is identifiable.",
  ],
  exclusions: [
    "Animal-only or laboratory-only records.",
    "Records where neuromodulation appears only in background text and is not an intervention.",
    "Records without an identifiable neural intervention after normalization.",
    "Duplicate records, deduplicated by NCT identifier.",
  ],
  safeguards: [
    "Search terms are discovery aids, not proof of intervention classification.",
    "Platform and design labels are editorial classifications based on retrieved registry fields.",
    "Registry status is not evidence of efficacy, safety or clinical utility.",
    "Study completion is not publication, and publication is not proof of benefit.",
    "Estimated dates are not presented as actual dates.",
    "Publication relationships require an explicit NCT identifier or other independently verifiable connection; title similarity alone is insufficient.",
  ],
} as const;
