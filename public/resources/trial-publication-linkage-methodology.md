# Trial-to-publication relationship methodology

**Source:** ClinicalTrials.gov API v2 study records  
**Scope:** References explicitly listed in neuromodulation trial records  
**Purpose:** Show registry-submitted relationships between study records and citations without implying independent publication appraisal.

## Source fields

The registry reads `protocolSection.referencesModule.references`. A reference may contain a PubMed identifier (`pmid`), a bibliographic citation (`citation`), a reference-type enum (`type`) and retraction metadata (`retractions`).

## Relationship labels

- **Registry-designated results reference:** the API reference type is `RESULT`.
- **Registry-listed background citation:** the API reference type is `BACKGROUND`.
- **Registry-listed derived citation:** the API reference type is `DERIVED`.
- **Registry-listed related citation:** the reference type is absent or not recognized.

These labels describe the ClinicalTrials.gov record. They are not editorial determinations that an article is the primary publication, a secondary analysis, a protocol, or a statistical analysis plan.

## Linking rules

- A PMID is linked to its corresponding PubMed record.
- A citation without a PMID is displayed as text, not assigned an inferred URL.
- No relationship is created from title similarity alone.
- A registry-listed reference is not described as independently verified or peer-reviewed by PainMedicine.com.
- A missing registry citation is not evidence that no publication exists elsewhere.
- Retraction metadata supplied in the study record is displayed as a warning and linked by PMID when available.

## Interpretation safeguards

- The `RESULT` type is a registry classification of the reference, not an independent editorial assessment.
- A citation does not establish that findings are positive, clinically important or reproducible.
- A publication relationship does not establish efficacy or safety.
- A retraction notice should prompt review of the linked publication and retraction record; the graph does not adjudicate the reason or scope of the retraction.

## Limitations

This is a registry-reference graph, not a comprehensive bibliographic search, systematic review, citation network or independent publication audit. It may omit publications not listed in the ClinicalTrials.gov record.
