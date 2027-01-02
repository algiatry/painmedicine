# Neuromodulation Trial Registry — methodology

**Source:** ClinicalTrials.gov REST API v2  
**Scope:** Selected human clinical research involving neuromodulation for pain  
**Purpose:** Research discovery and record tracking, not clinical recommendations or an evidence rating.

## Discovery

The registry searches intervention terminology for spinal cord stimulation, dorsal root ganglion stimulation, peripheral nerve stimulation and neuromodulation for pain. Searches are overlapping and records are deduplicated by NCT identifier.

Search terms are discovery aids, not proof that a record belongs in a platform category.

## Inclusion

- Human clinical research with an identifiable neuromodulation intervention.
- Interventional and observational studies.
- Recruiting, not-yet-recruiting, active, completed, suspended, terminated and withdrawn records when returned by the source.
- Pilot, feasibility and mechanistic studies when the intervention is identifiable.

## Exclusion from the main index

- Animal-only or laboratory-only records.
- Records where neuromodulation appears only in background text and is not an intervention.
- Records without an identifiable neural intervention after normalization.
- Duplicate records, deduplicated by NCT identifier.

## Classification

Platform labels (SCS, DRG, PNS, other) and study-design labels are editorial classifications based on retrieved title, condition, design and intervention fields. Ambiguous classifications require manual review.

## Interpretation safeguards

- Registry status is not evidence of efficacy, safety or clinical utility.
- Study completion is not publication.
- Publication is not proof of benefit.
- Estimated dates are not actual dates.
- Sponsor-submitted registry data are distinct from independently verified publications.
- Publication relationships require an explicit NCT identifier or another independently verifiable connection. Title similarity alone is insufficient.
- Always consult the linked official record for the current version and full details.

## Data freshness

The application retrieves the ClinicalTrials.gov API v2 dataset timestamp from `/api/v2/version`. ClinicalTrials.gov reports weekday data refreshes, generally by 9 a.m. Eastern Time; the timestamp is displayed so readers can see which dataset version was available.

## Limitations

This is a selected discovery index, not a comprehensive systematic search, systematic review, trial-quality assessment or clinical guideline. Search vocabulary and editorial classifications can miss eligible records or include records that need reclassification.
