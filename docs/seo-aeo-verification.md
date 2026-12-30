# PainMedicine.com discovery and review audit

December 29, 2026 · baseline `63952a6` · 223 distinct sitemap URLs

## What a reader can reach

| Entry | Canonical destination or behavior |
| --- | --- |
| Understand | The homepage offers four condition links, including the Pain Atlas at `/conditions`. The science hub is `/understanding-pain`. |
| Compare | `/treatments#compare` is part of `/treatments`. The footer links to the separate guide at `/treatments/comparing-your-options`. |
| Prepare | First visit, checklist, pain diary and headache diary are distinct resources. The homepage controls have no extra indexable hub URLs. |
| Pain Atlas, Glossary, Research Observatory | `/conditions`, `/glossary`, `/research-observatory` |
| Pain by situation | `/pain-relief-by-situation` owns both retired entry points. |
| Relief today, Reading paths | `/pain-relief-today` and `/reading-paths` each return 301 then 200 locally. Adding a final slash causes a framework 308 first. No internal links or sitemap entries use those paths. Retain site-wide slash normalization. |
| Search | The directory is indexable. Result routes emit noindex, follow and use `/search` for both canonical and Open Graph URL. Pre-rendered directory variants with only filters or an empty search canonicalize to the directory. |
| Other filters | Sampled illustration, condition, glossary and Observatory queries resolve to the unfiltered page canonical. No query or fragment in the sitemap. |

No duplicate indexable hub surfaced in this set. No competing static robots file, middleware, proxy, custom CDN configuration or repository X-Robots-Tag was found. The sole robots route is static with hourly revalidation. Classic search, AI retrieval and training are separate groups, all allowed. The public browser returned the policy and parsed the XML. Verify actual response headers, bot-specific handling, deployment protection, cache overrides and any firewall challenges in the production project. A browser view cannot attest to the response received by a verified crawler.

## Review queue

All 97 guides, five hubs, the Observatory and four research topic pages lack clinician sign-off. All 101 illustrations lack separate sign-off. The reviewer registry is empty. Keep the guide sign-off and illustration review processes separate. No names, credentials, publication dates or trial states were supplied by this pass.

Start with the eight guides that render structured answers and tables. The first two already used both components. The other six now compare study questions, evidence limits and source links.

| Guide | Priority for review |
| --- | --- |
| `/treatments/antidepressants-and-anticonvulsants` | Verify label and off-label distinctions and warnings. |
| `/treatments/suzetrigine` | Check dated comparisons. VX-993 onset, tradeoffs, organ cautions and interactions remain unverified. Cebranopadol onset, organ cautions and interactions remain unverified. |
| `/future-of-pain-medicine/vx-993` | Distinguish indications and verify results availability against the registry. |
| `/future-of-pain-medicine/cebranopadol` | Reconcile poster and registry counts, then confirm current regulatory status before any update. |
| `/conditions/migraine` and `/treatments/cgrp-and-headache-treatments` | Check attack versus prevention endpoints and the label. |
| `/conditions/neuropathic-pain` and `/treatments/spinal-cord-stimulation` | Check population, comparator and applicability. |

Also review the context of the opioid mention in `/future-of-pain-medicine/neuroinflammation`. The content checker flagged it for human review.

## Direct identifier gaps

The following 18 guide reference lists have no direct ClinicalTrials.gov study URL or PubMed identifier URL. Some cite full-text PMC articles, agency guidance or other appropriate authorities. A PMID can describe a review and an NCT number identifies a registration. Neither alone establishes a primary result. Verify source type and claim support before adding any identifier.

- `/understanding-pain/how-pain-works`
- `/understanding-pain/types-of-pain`
- `/understanding-pain/why-does-my-body-ache-all-over`
- `/understanding-pain/burning-tingling-pins-and-needles`
- `/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain`
- `/understanding-pain/why-does-pain-come-and-go`
- `/understanding-pain/pain-despite-normal-tests`
- `/understanding-pain/why-does-pain-move-around-my-body`
- `/understanding-pain/why-does-my-skin-hurt-to-touch`
- `/understanding-pain/pain-and-emotion`
- `/what-is-pain-medicine/when-to-see-a-pain-specialist`
- `/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain`
- `/what-is-pain-medicine/what-does-a-pain-management-doctor-do`
- `/what-is-pain-medicine/your-first-visit`
- `/what-is-pain-medicine/pain-clinics-vs-pain-medicine`
- `/treatments/medication-organ-safety`
- `/treatments/pain-medicines-and-kidney-disease`
- `/treatments/pain-medicines-and-liver-disease`

Only one of 101 captions links directly to PubMed, the disc regression figure (PMID 25009200). The other 100 need a source-to-figure check. Every figure links to the parent guide references. Start with these nine whose parent guide also lacks a direct NCT or PMID URL.

- `/illustrations/peripheral-to-central-pain-signaling-pathway`
- `/illustrations/the-three-mechanism-based-types-of-pain`
- `/illustrations/allodynia-and-hyperalgesia`
- `/illustrations/shared-brain-circuitry-of-pain-and-emotion`
- `/illustrations/the-fear-avoidance-loop`
- `/illustrations/the-four-stages-of-a-first-pain-evaluation`
- `/illustrations/five-signals-of-a-credentialed-pain-practice`
- `/illustrations/organ-by-organ-safety-map-for-common-pain-medications`
- `/illustrations/three-dangerous-combination-patterns`
