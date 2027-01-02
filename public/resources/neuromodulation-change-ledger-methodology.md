# Neuromodulation Research Change Ledger

## Purpose
The ledger records differences observed between successive project snapshots of selected ClinicalTrials.gov neuromodulation records. It is a change-detection aid, not a complete registry history, systematic review, publication audit or assessment of treatment effectiveness.

## Observation model
- The first successful run establishes the baseline. It creates no retrospective events.
- Later successful runs compare defined fields for records returned by the project's discovery queries.
- Each event records when this project observed a difference, the field, the prior captured value and the newly captured value.
- “Observed” is deliberate: a registry update, recruitment transition or results posting is not necessarily the date the underlying study event occurred.
- Records outside the discovery queries, records no longer returned, and changes between snapshots may be missed.

## Fields compared
Recruitment status; start, primary-completion and completion date structures (including ACTUAL or ESTIMATED qualifiers); results availability; study type and phase; enrollment; intervention names and types; primary outcome measures and time frames; registry-listed references, reference types and retraction metadata.

## Provenance and limitations
The source is the ClinicalTrials.gov API v2. The archive retains the dataset timestamp when supplied and links each record to its registry page. ClinicalTrials.gov is a registry, not an independent adjudicator of study conduct or results. Registry-listed publications and retraction notices are registry-reported metadata.

A changed field does not establish why it changed, whether the change was appropriate, whether a result is positive, or whether an intervention is safe or effective. A missing event is not proof that no change occurred.

## Retention
The workflow runs on weekdays and retains up to 5,000 most recent observed field changes. The archive begins only after its first successful run; no pre-baseline history is implied.
