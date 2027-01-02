# Neuromodulation PubMed Publication Watch — Methodology

## Purpose

This resource describes a bounded discovery process that checks whether PubMed records explicitly contain ClinicalTrials.gov NCT identifiers already present in the project's neuromodulation registry snapshot.

## Sources and method

- Study identifiers originate from the project-maintained ClinicalTrials.gov API v2 snapshot.
- The workflow searches PubMed through NCBI E-utilities (ESearch), then retrieves matching bibliographic records (EFetch).
- The current implementation checks at most 200 distinct NCT identifiers per run, in batches of ten.
- A publication is included only when the exact NCT identifier occurs in the retrieved PubMed record XML.
- Each included record links to PubMed and its corresponding ClinicalTrials.gov study record.
- Publication types and correction/retraction relationship metadata are displayed as source metadata, not independently adjudicated conclusions.

## Relationship distinctions

1. **Registry-listed citation:** a citation explicitly supplied in the ClinicalTrials.gov record. Its registry reference type is retained separately in the trial-to-publication evidence graph.
2. **PubMed exact-identifier match:** a PubMed record retrieved through an NCT identifier search and containing that exact identifier in its record XML.
3. **Unconfirmed candidate:** title similarity, author overlap or topic similarity alone is not used to assert a link and is not currently promoted as a match.

A registry-listed citation and a PubMed exact-identifier match are different observations. One does not imply the other.

## Limitations

- PubMed does not index every scholarly output, preprint, conference abstract or publication.
- Trial identifiers may be absent from article metadata even when an article concerns the study.
- This bounded search does not establish complete publication coverage or absence of publications.
- The study sample is limited to the first 200 distinct identifiers in the project snapshot; it is not a comprehensive census.
- PubMed indexing and metadata can be updated after a snapshot.
- Publication types and correction/retraction metadata are displayed as retrieved; the project does not independently adjudicate their meaning.
- This is a discovery aid, not a systematic review, clinical guideline, treatment recommendation or assessment of efficacy or safety.

## Refresh

A GitHub Actions workflow runs weekly and can also be dispatched manually. Each snapshot records its generation time, study coverage, exact-identifier match count and any failed search batches. A partial run is labelled as partial rather than presented as complete.

## API references

- NCBI E-utilities: https://www.ncbi.nlm.nih.gov/books/NBK25499/
- NCBI E-utilities usage guidelines: https://eutilities.github.io/site/API_Key/usageandkey/
- PubMed: https://pubmed.ncbi.nlm.nih.gov/
- ClinicalTrials.gov API: https://clinicaltrials.gov/data-api/about-api
