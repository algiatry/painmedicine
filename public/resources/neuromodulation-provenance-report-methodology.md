# Neuromodulation Evidence Provenance Report — Methodology

## Purpose

The report provides a compact data-lineage and coverage audit for the PainMedicine.com neuromodulation research tools. It describes the source systems, repository snapshots, observed change process and publication-discovery process. It is not an evidence-quality rating or clinical synthesis.

## Source lineage

### ClinicalTrials.gov API v2
Selected study records are discovered through the project's configured neuromodulation queries. The project-maintained JSON archive is a bounded snapshot, not a complete copy of ClinicalTrials.gov.

Official documentation: https://clinicaltrials.gov/data-api/about-api

### Project change ledger
The ledger compares successive successful snapshots and records selected field differences. Its first successful run establishes a baseline and creates no retrospective change events. An observed difference is timestamped when the project detects it; that timestamp is not necessarily the date of the underlying study event.

### NCBI PubMed / E-utilities
The publication watch searches PubMed using NCT identifiers from the project snapshot, retrieves candidate records and includes a relationship only when the exact identifier occurs in the retrieved PubMed record XML.

Official documentation: https://www.ncbi.nlm.nih.gov/books/NBK25499/

## Relationship types

- **Registry-listed reference:** a citation supplied by ClinicalTrials.gov, with its registry reference metadata.
- **PubMed exact-identifier match:** a PubMed record whose retrieved XML contains the exact NCT identifier.
- **Unconfirmed candidate:** title or author similarity without exact identifier evidence. It is not promoted to a confirmed relationship.

These types are not interchangeable.

## Coverage limits

- Registry discovery is limited to configured queries and successful API responses.
- The change ledger cannot reconstruct events before its baseline or changes not visible between snapshots.
- The publication watch checks at most 200 identifiers per run.
- PubMed does not include every scholarly output, and articles may omit registry identifiers.
- Partial runs, empty datasets and absent matches must not be interpreted as proof of absence.
- Snapshot files are refreshed only when the corresponding workflow completes successfully.
- The report is generated at build time from repository JSON files; it does not make live API requests during page rendering.

## Interpretation safeguards

This report makes no claims about treatment efficacy, safety, clinical importance, study quality, publication completeness or clinical recommendations. Source metadata is presented as retrieved and should be checked at the original source.

## Reproducibility

The page reports the timestamps and counts stored in the repository's snapshot files. To reproduce an observation, consult the source URL linked from the corresponding registry or PubMed record and compare it with the project methodology and snapshot timestamp.
