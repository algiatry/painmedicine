# Trial-to-publication relationship methodology

**Source:** ClinicalTrials.gov API v2 study records  
**Scope:** References explicitly listed in neuromodulation trial records  
**Purpose:** Show registry-submitted relationships between study records and citations without implying independent publication appraisal.

## Source fields

The registry reads the study record's references module. Each reference may contain a PubMed identifier (PMID), a bibliographic citation and a Boolean indication of whether the reference reports results from the clinical study.

## Relationship labels

- **Registry-designated results reference:** the ClinicalTrials.gov record marks the citation as reporting results from that study.
- **Registry-listed related citation:** the record lists a citation but does not mark it as a results reference, or the results-reference flag is unavailable.

These labels describe the registry record. They are not editorial determinations that an article is the primary publication, a secondary analysis, a protocol, or a statistical analysis plan.

## Linking rules

- A PMID is linked to its corresponding PubMed record.
- A citation without a PMID is displayed as text, not assigned an inferred URL.
- No relationship is created from title similarity alone.
- A registry-listed reference is not described as independently verified or peer-reviewed by PainMedicine.com.
- The presence or absence of a citation is not evidence that a trial has or has not been published elsewhere.

## Interpretation safeguards

- A results-reference flag is submitted as part of the ClinicalTrials.gov record.
- A citation does not establish that findings are positive, clinically important or reproducible.
- A publication relationship does not establish efficacy or safety.
- Corrections, retractions and subsequent publications require separate source review and are not inferred from this registry field.

## Limitations

This is a registry-reference graph, not a comprehensive bibliographic search, systematic review, citation network or independent publication audit. It may omit publications not listed in the ClinicalTrials.gov record.
