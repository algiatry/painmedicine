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

Start with the ten guides that render structured answers and tables.

| Guide | Priority for review |
| --- | --- |
| `/treatments/antidepressants-and-anticonvulsants` | Verify label and off-label distinctions and warnings. |
| `/treatments/suzetrigine` | Check dated comparisons. Onset, organ cautions and interactions remain unverified for both VX-993 and cebranopadol. |
| `/future-of-pain-medicine/vx-993` | Distinguish indications and verify results availability against the registry. |
| `/future-of-pain-medicine/cebranopadol` | Reconcile poster and registry counts, then confirm current regulatory status before any update. |
| `/conditions/migraine` and `/treatments/cgrp-and-headache-treatments` | Check attack versus prevention endpoints and the label. |
| `/conditions/neuropathic-pain` and `/treatments/spinal-cord-stimulation` | Check population, comparator and applicability. |
| `/treatments/pain-medicines-and-kidney-disease` | Check clearance and injury risk in the populations actually studied. |
| `/treatments/pain-medicines-and-liver-disease` | Check the overdose subgroup and the limits of the compensated cirrhosis pilot. |

Also review the context of the opioid mention in `/future-of-pain-medicine/neuroinflammation`. The content checker flagged it for human review.

## Medication safety evidence audit, December 29, 2026

The kidney guide separates [gabapentin clearance](https://pubmed.ncbi.nlm.nih.gov/8062491/) from [observed kidney injury risk with NSAID combinations](https://pubmed.ncbi.nlm.nih.gov/25874600/). The liver guide distinguishes [unintentional overdoses among people with acute liver failure](https://pubmed.ncbi.nlm.nih.gov/16317692/) from a [five-day compensated cirrhosis pilot](https://pubmed.ncbi.nlm.nih.gov/34558847/). Neither table supplies a personal dose.

| Comparison field | VX-993 | Cebranopadol |
| --- | --- | --- |
| Tradeoffs | [Vertex surgery report](https://news.vrtx.com/news-releases/news-release-details/vertex-announces-results-phase-2-study-vx-993-treatment-acute) supports the reported adverse events and missed primary endpoint in bunion surgery. This resolves one of the seven gaps. | The existing adverse events are linked to the [sponsor-funded ALLEVIATE poster](https://epostersonline-2.s3.amazonaws.com/asraspring2026/asraspring2026.12001ca.NORMAL.pdf). |
| Onset | The 48-hour pain score does not establish time to relief. | The first hour included in a pain score and [time to peak drug concentration](https://pubmed.ncbi.nlm.nih.gov/28623508/) do not establish time to relief. |
| Organ cautions | Do not transfer suzetrigine label restrictions to VX-993. | The surgical poster does not establish kidney or liver precautions. |
| Interactions | The sponsor report does not establish interaction guidance. | The surgical poster does not establish interaction guidance. |

Keep the six open fields explicitly unverified until the specific endpoint, population and evidence are checked. No regulatory status or clinician review changed.

## Direct identifier gaps

After the medication safety follow-up, 10 of 97 guide reference lists (previously 12) have no direct ClinicalTrials.gov study URL or PubMed identifier URL. Some cite full-text PMC articles, agency guidance or other appropriate authorities. A PMID can describe a review and an NCT number identifies a registration. Neither alone establishes a primary result. Verify source type and claim support before adding any identifier.

- `/understanding-pain/why-does-my-body-ache-all-over`
- `/understanding-pain/burning-tingling-pins-and-needles`
- `/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain`
- `/understanding-pain/why-does-pain-come-and-go`
- `/understanding-pain/pain-despite-normal-tests`
- `/understanding-pain/why-does-pain-move-around-my-body`
- `/what-is-pain-medicine/when-to-see-a-pain-specialist`
- `/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain`
- `/what-is-pain-medicine/what-does-a-pain-management-doctor-do`
- `/what-is-pain-medicine/pain-clinics-vs-pain-medicine`

## Illustration sources after the follow-up

The nine priority illustrations now link directly to the sources below. The guide, library viewer and individual illustration page share the same caption links. On each illustration page, only external links from the caption enter the ImageObject citations. Internal links still point to the guide and its references.

| Illustration | What the sources cover |
| --- | --- |
| [Peripheral-to-central pain signaling pathway](https://painmedicine.com/illustrations/peripheral-to-central-pain-signaling-pathway) | Original gate control theory (PMID 5320816) and historical review |
| [The three mechanism-based types of pain](https://painmedicine.com/illustrations/the-three-mechanism-based-types-of-pain) | IASP terminology and a proposal for a third descriptor (PMID 26835783) |
| [Allodynia and hyperalgesia](https://painmedicine.com/illustrations/allodynia-and-hyperalgesia) | IASP definitions and a migraine example (PMID 10805332) |
| [Shared brain circuitry of pain and emotion](https://painmedicine.com/illustrations/shared-brain-circuitry-of-pain-and-emotion) | Review of pain and emotion and an imaging study of unpleasantness (PMID 9252330) |
| [The fear-avoidance loop](https://painmedicine.com/illustrations/the-fear-avoidance-loop) | Review of the model and a chronic low back pain trial comparing two approaches (PMID 18242858) |
| [The four stages of a first pain evaluation](https://painmedicine.com/illustrations/the-four-stages-of-a-first-pain-evaluation) | Stanford visit guidance and validation of one questionnaire (PMID 15042521). Visit formats vary. |
| [Five signals of a credentialed pain practice](https://painmedicine.com/illustrations/five-signals-of-a-credentialed-pain-practice) | ABMS certification information and IASP practice guidance. These features cannot establish credentials. |
| [Organ-by-organ safety map for common pain medications](https://painmedicine.com/illustrations/organ-by-organ-safety-map-for-common-pain-medications) | FDA and NIDDK guidance and an NSAID trial meta-analysis (PMID 23726390) |
| [Three dangerous combination patterns](https://painmedicine.com/illustrations/three-dangerous-combination-patterns) | FDA ingredient and sedative warnings and a kidney injury case-control study (PMID 23299844) |

Across all 101 figures, 11 now have direct external links, including nine with a PubMed link. The other 90 still need a source-to-figure check. Start with diagrams that compare benefits, harms or trial outcomes. For practice standards and terminology, prefer the relevant professional guidance. The clinician review queue remains unchanged.
