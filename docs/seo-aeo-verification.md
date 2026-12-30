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

Start with the twenty guides that render structured answers and tables.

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
| Six symptom guides below | Check the diagnostic limits and warning signs alongside the patient examples. |
| Four specialist guides below | Check referral timing, urgent advice, credential checks and care coordination. |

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

## Symptom guide evidence, December 29, 2026

Each guide links two primary reports from its study table and bibliography. The answers distinguish symptoms a reader can describe from a diagnosis. Check that summaries preserve the study population and that urgent advice remains visible before the evidence.

| Guide | Study one | Study two |
| --- | --- | --- |
| `/understanding-pain/why-does-my-body-ache-all-over` | [Flu testing](https://pubmed.ncbi.nlm.nih.gov/30803847/) | [Muscle symptoms during a statin trial](https://pubmed.ncbi.nlm.nih.gov/23183941/) |
| `/understanding-pain/burning-tingling-pins-and-needles` | [Carpal tunnel syndrome](https://pubmed.ncbi.nlm.nih.gov/21929918/) | [Diabetic neuropathy](https://pubmed.ncbi.nlm.nih.gov/27088890/) |
| `/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain` | [Nerve pain assessment](https://pubmed.ncbi.nlm.nih.gov/15733628/) | [Knee pain](https://pubmed.ncbi.nlm.nih.gov/31150093/) |
| `/understanding-pain/why-does-pain-come-and-go` | [Facial pain triggers](https://pubmed.ncbi.nlm.nih.gov/28708009/) | [Knee pain diaries](https://pubmed.ncbi.nlm.nih.gov/30995523/) |
| `/understanding-pain/pain-despite-normal-tests` | [Blood tests in rheumatoid arthritis](https://pubmed.ncbi.nlm.nih.gov/19411389/) | [Lower back MRI](https://pubmed.ncbi.nlm.nih.gov/8208267/) |
| `/understanding-pain/why-does-pain-move-around-my-body` | [Joint flares](https://pubmed.ncbi.nlm.nih.gov/30297331/) | [Pain traveling down a leg](https://pubmed.ncbi.nlm.nih.gov/31608144/) |

## Finding the right pain specialist, December 29, 2026

All 97 guide bibliographies now include at least one direct PubMed or ClinicalTrials.gov study URL. This measures link coverage only. A PMID may identify a review and a registration may lack results. Clinical sign-off remains a separate editorial task.

| Guide | Primary study | Limit |
| --- | --- | --- |
| `/what-is-pain-medicine/when-to-see-a-pain-specialist` | [Waiting for pain care](https://pubmed.ncbi.nlm.nih.gov/29322830/) | This observational study cannot set a safe waiting period for an individual. |
| `/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain` | [Matching care to back pain needs](https://pubmed.ncbi.nlm.nih.gov/21963002/) | The study tested a care pathway for back pain. It cannot identify the right specialist for every type of pain. |
| `/what-is-pain-medicine/what-does-a-pain-management-doctor-do` | [Tracking daily function](https://pubmed.ncbi.nlm.nih.gov/19418100/) | The PEG can help track changes. It cannot diagnose the cause of pain or choose a treatment. |
| `/what-is-pain-medicine/pain-clinics-vs-pain-medicine` | [Coordinated care](https://pubmed.ncbi.nlm.nih.gov/19318652/) | This trial studied a care model. It cannot verify a physician’s credentials or rate a particular clinic. |

Check state licensure through the [state medical board directory](https://www.fsmb.org/contact-a-state-medical-board) and ABMS certification through [Certification Matters](https://www.certificationmatters.org/). Keep both links visible on the clinic guide and Find Help.

## Illustration sources after the follow-up

The first nine priority illustrations link directly to the sources below. The guide, library viewer and individual illustration page share the same caption links. On each illustration page, only external links from the caption enter the ImageObject citations. Internal links still point to the guide and its references.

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

### Treatment and outcome illustrations

These 15 figures use 23 links from 14 existing guide bibliographies. The study labels identify the relevant population or comparison. Guidance and product warnings cover separate safety questions.

| Illustration | Sources |
| --- | --- |
| [Honest placebo vs. usual care in chronic low back pain](https://painmedicine.com/illustrations/honest-placebo-vs-usual-care-in-chronic-low-back-pain) | [Carvalho trial of open-label placebo for back pain](https://pmc.ncbi.nlm.nih.gov/articles/PMC5113234/) |
| [The same opioid dose under three expectations](https://painmedicine.com/illustrations/the-same-opioid-dose-under-three-expectations) | [Bingel heat-pain experiment in healthy volunteers · PMID 21325618](https://pubmed.ncbi.nlm.nih.gov/21325618/) |
| [Symptom intensity on no tablet, placebo, and statin](https://painmedicine.com/illustrations/symptom-intensity-on-no-tablet-placebo-and-statin) | [SAMSON crossover trial of statin symptoms · PMID 34531021](https://pubmed.ncbi.nlm.nih.gov/34531021/) |
| [CYP2D6 and codeine – the metabolizer spectrum](https://painmedicine.com/illustrations/cyp2d6-and-codeine-the-metabolizer-spectrum) | [NCBI review of CYP2D6 and codeine metabolism](https://www.ncbi.nlm.nih.gov/books/NBK100662/) · [CPIC guidance on opioid pharmacogenetics](https://files.cpicpgx.org/data/guideline/publication/opioids/2020/33387367.pdf) |
| [Sedative combinations and breathing](https://painmedicine.com/illustrations/sedative-combinations-and-breathing) | [CDC guidance on sedative combinations and naloxone](https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm) |
| [Opioid benefit versus placebo by acute condition](https://painmedicine.com/illustrations/opioid-benefit-versus-placebo-by-acute-condition) | [Overview of 59 reviews of opioids for acute pain · PMID 41739420](https://pubmed.ncbi.nlm.nih.gov/41739420/) · [OPAL trial of acute back and neck pain · PMID 37392748](https://pubmed.ncbi.nlm.nih.gov/37392748/) |
| [Monitored ketamine infusion versus at-home ketamine](https://painmedicine.com/illustrations/monitored-ketamine-infusion-versus-at-home-ketamine) | [Consensus guidance on monitored IV ketamine for chronic pain · PMID 29870458](https://pubmed.ncbi.nlm.nih.gov/29870458/) · [ASA safety concerns about home delivery](https://www.asahq.org/about-asa/newsroom/news-releases/2026/06/boom-in-ketamine-clinics-and-at-home-delivery-sparks-safety-concerns) |
| [Full-agonist opioid versus buprenorphine: effect on breathing as the amount rises](https://painmedicine.com/illustrations/full-agonist-opioid-versus-buprenorphine-effect-on-breathing-as-the-amount-rises) | [Dahan study comparing IV buprenorphine and fentanyl · PMID 15833777](https://pubmed.ncbi.nlm.nih.gov/15833777/) · [Butrans label warnings about breathing and sedatives](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=794aa355-66de-41b8-aedf-f2c40f6bc664) |
| [Benefits and side effects of non-inhaled cannabinoids for chronic pain](https://painmedicine.com/illustrations/benefits-and-side-effects-of-non-inhaled-cannabinoids-for-chronic-pain) | [BMJ systematic review of cannabinoids for chronic pain · PMID 34497047](https://pubmed.ncbi.nlm.nih.gov/34497047/) |
| [A gradual taper compared with an abrupt stop](https://painmedicine.com/illustrations/a-gradual-taper-compared-with-an-abrupt-stop) | [CDC guidance on individualized opioid tapering](https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/) · [Observational study of risks associated with tapering · PMID 34342618](https://pubmed.ncbi.nlm.nih.gov/34342618/) |
| [MINT versus NICE](https://painmedicine.com/illustrations/mint-versus-nice) | [MINT trials of radiofrequency denervation plus exercise · PMID 28672319](https://pubmed.ncbi.nlm.nih.gov/28672319/) · [NICE guideline NG59 on selection for radiofrequency denervation](https://www.nice.org.uk/guidance/ng59) |
| [How long the benefit lasts](https://painmedicine.com/illustrations/how-long-the-benefit-lasts) | [Systematic review of epidural injections for radiculopathy and stenosis · PMID 26302454](https://pubmed.ncbi.nlm.nih.gov/26302454/) · [LESS trial of injections for lumbar spinal stenosis · PMID 24988555](https://pubmed.ncbi.nlm.nih.gov/24988555/) |
| [Vertebroplasty versus sham](https://painmedicine.com/illustrations/vertebroplasty-versus-sham) | [Kallmes sham-controlled vertebroplasty trial · PMID 19657122](https://pubmed.ncbi.nlm.nih.gov/19657122/) · [Buchbinder sham-controlled vertebroplasty trial · PMID 19657121](https://pubmed.ncbi.nlm.nih.gov/19657121/) |
| [Early palliative care in the Temel trial](https://painmedicine.com/illustrations/early-palliative-care-in-the-temel-trial) | [Temel trial in metastatic non-small-cell lung cancer · PMID 20818875](https://pubmed.ncbi.nlm.nih.gov/20818875/) |
| [Relief over time: injection versus exercise](https://painmedicine.com/illustrations/relief-over-time-injection-versus-exercise) | [SIX-Shoulder trial of injection and exercise therapy · PMID 41534300](https://pubmed.ncbi.nlm.nih.gov/41534300/) |

### Condition and anatomy illustrations

These 15 figures add 29 caption links from 12 existing guide bibliographies. The disc regression chart already had a direct study link and is excluded from this batch. Internal links to the guide bibliography remain separate from ImageObject citations.

| Illustration | Sources |
| --- | --- |
| [What can hurt in the lower back](https://painmedicine.com/illustrations/what-can-hurt-in-the-lower-back) | [WHO overview of nonspecific low back pain](https://www.who.int/news-room/fact-sheets/detail/low-back-pain) · [Systematic review of spine imaging in people without symptoms](https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/) |
| [Where sciatica starts and where it hurts](https://painmedicine.com/illustrations/where-sciatica-starts-and-where-it-hurts) | [NHS guide to sciatica symptoms](https://www.nhs.uk/conditions/sciatica/) · [Ropper and Zafonte review of sciatica · PMID 25806916](https://pubmed.ncbi.nlm.nih.gov/25806916/) |
| [The widespread pain pattern of fibromyalgia](https://painmedicine.com/illustrations/the-widespread-pain-pattern-of-fibromyalgia) | [Revised fibromyalgia diagnostic criteria · PMID 27916278](https://pubmed.ncbi.nlm.nih.gov/27916278/) · [NIAMS guide to widespread pain and other symptoms](https://www.niams.nih.gov/health-topics/fibromyalgia) |
| [Healthy nerve vs. damaged nerve](https://painmedicine.com/illustrations/healthy-nerve-vs-damaged-nerve) | [Review of nerve injury and pain signaling](https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/) · [IASP definition of neuropathic pain](https://www.iasp-pain.org/resources/terminology/) |
| [The glove-and-stocking pattern](https://painmedicine.com/illustrations/the-glove-and-stocking-pattern) | [NINDS guide to peripheral neuropathy](https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy) · [Clinical review of neuropathic pain patterns](https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/) |
| [The four phases of a migraine attack](https://painmedicine.com/illustrations/the-four-phases-of-a-migraine-attack) | [Clinical review of migraine · PMID 33211930](https://pubmed.ncbi.nlm.nih.gov/33211930/) · [MedlinePlus guide to the phases of an attack](https://medlineplus.gov/migraine.html) |
| [The trigeminal nerve in migraine](https://painmedicine.com/illustrations/the-trigeminal-nerve-in-migraine) | [Charles review of migraine mechanisms · PMID 29229375](https://pubmed.ncbi.nlm.nih.gov/29229375/) |
| [Healthy joint, osteoarthritis, and inflammatory arthritis](https://painmedicine.com/illustrations/healthy-joint-osteoarthritis-and-inflammatory-arthritis) | [NIAMS overview of joint changes in osteoarthritis](https://www.niams.nih.gov/health-topics/osteoarthritis) · [Rheumatoid arthritis review covering joint inflammation · PMID 27156434](https://pubmed.ncbi.nlm.nih.gov/27156434/) |
| [Mechanical vs. inflammatory pain through the day](https://painmedicine.com/illustrations/mechanical-vs-inflammatory-pain-through-the-day) | [NIAMS guide to osteoarthritis symptoms](https://www.niams.nih.gov/health-topics/osteoarthritis) · [Clinical review of rheumatoid arthritis · PMID 27156434](https://pubmed.ncbi.nlm.nih.gov/27156434/) |
| [The stocking-glove pattern of diabetic neuropathy](https://painmedicine.com/illustrations/the-stocking-glove-pattern-of-diabetic-neuropathy) | [NIDDK guide to diabetic peripheral neuropathy](https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy) · [Review of diabetic neuropathy and sensory changes](https://pmc.ncbi.nlm.nih.gov/articles/PMC7096070/) |
| [Posture pattern in lumbar spinal stenosis](https://painmedicine.com/illustrations/posture-pattern-in-lumbar-spinal-stenosis) | [Review of symptoms and posture in lumbar stenosis](https://pmc.ncbi.nlm.nih.gov/articles/PMC3260477/) · [MedlinePlus overview of spinal stenosis](https://medlineplus.gov/spinalstenosis.html) |
| [Three clinical patterns of neck pain](https://painmedicine.com/illustrations/three-clinical-patterns-of-neck-pain) | [Review of neck pain diagnosis and management · PMID 28807894](https://pubmed.ncbi.nlm.nih.gov/28807894/) |
| [The four sign categories of CRPS](https://painmedicine.com/illustrations/the-four-sign-categories-of-crps) | [Validation study of the Budapest criteria · PMID 20493633](https://pubmed.ncbi.nlm.nih.gov/20493633/) · [Clinical overview of complex regional pain syndrome](https://www.ncbi.nlm.nih.gov/books/NBK430719/) |
| [From shingles to postherpetic neuralgia](https://painmedicine.com/illustrations/from-shingles-to-postherpetic-neuralgia) | [CDC guidance on rash healing and persistent pain](https://www.cdc.gov/shingles/hcp/clinical-signs/index.html) · [CDC overview of antiviral treatment timing](https://www.cdc.gov/shingles/hcp/clinical-overview/index.html) · [National Institute on Aging guide to the course of shingles](https://www.nia.nih.gov/health/shingles/shingles) |
| [The three branches of the trigeminal nerve](https://painmedicine.com/illustrations/the-three-branches-of-the-trigeminal-nerve) | [NINDS guide to trigeminal nerve branches](https://www.ninds.nih.gov/health-information/disorders/trigeminal-neuralgia) · [Clinical review of trigeminal neuralgia · PMID 32813951](https://pubmed.ncbi.nlm.nih.gov/32813951/) |

### Pain science and mechanism illustrations

These 15 figures add 34 caption links across 12 guides. The neuromodulation figure identifies stimulation sites without comparing efficacy across trials. The mirror therapy sources distinguish the exercise from a proposed mechanism. The FDA decision covers one virtual reality device.

| Illustration | Sources |
| --- | --- |
| [Acute versus chronic pain over time](https://painmedicine.com/illustrations/acute-versus-chronic-pain-over-time) | [European Pain Federation overview of ICD-11](https://europeanpainfederation.eu/icd-11-and-chronic-pain/) · [Classification of chronic pain · PMID 33863861](https://pubmed.ncbi.nlm.nih.gov/33863861/) |
| [The 0 to 10 pain rating scale](https://painmedicine.com/illustrations/the-0-to-10-pain-rating-scale) | [Clinical overview of numeric pain assessment](https://www.ncbi.nlm.nih.gov/books/NBK556098/) |
| [The dol scale, 1947 – a retired unit of pain](https://painmedicine.com/illustrations/the-dol-scale-1947-a-retired-unit-of-pain) | [Hardy, Wolff and Goodell on pain discrimination](https://pmc.ncbi.nlm.nih.gov/articles/PMC439460/) · [Wellcome history of the dol scale](https://wellcomecollection.org/stories/getting-the-measure-of-pain) |
| [Same pain number, different lives](https://painmedicine.com/illustrations/same-pain-number-different-lives) | [Clinical assessment of pain and daily function](https://www.ncbi.nlm.nih.gov/books/NBK556098/) · [IASP definition of pain and personal experience](https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/) |
| [The pain and sleep cycle](https://painmedicine.com/illustrations/the-pain-and-sleep-cycle) | [Review of longitudinal research on sleep and pain](https://pmc.ncbi.nlm.nih.gov/articles/PMC4046588/) |
| [The pain system, rested vs. sleep-deprived](https://painmedicine.com/illustrations/the-pain-system-rested-vs-sleep-deprived) | [Brain imaging after sleep deprivation](https://pmc.ncbi.nlm.nih.gov/articles/PMC6433768/) · [Sleep loss and conditioned pain modulation](https://pmc.ncbi.nlm.nih.gov/articles/PMC6892491/) |
| [How expectation becomes pain relief](https://painmedicine.com/illustrations/how-expectation-becomes-pain-relief) | [Naloxone and placebo analgesia · PMID 80579](https://pubmed.ncbi.nlm.nih.gov/80579/) · [Spinal cord imaging during placebo analgesia · PMID 19833962](https://pubmed.ncbi.nlm.nih.gov/19833962/) · [Review of learning and expectation in placebo effects](https://pmc.ncbi.nlm.nih.gov/articles/PMC6013051/) |
| [How expecting harm becomes more pain](https://painmedicine.com/illustrations/how-expecting-harm-becomes-more-pain) | [Postoperative study of nocebo pain and proglumide · PMID 9211474](https://pubmed.ncbi.nlm.nih.gov/9211474/) · [Experimental pain and stress hormone responses · PMID 17108175](https://pubmed.ncbi.nlm.nih.gov/17108175/) · [Clinical review of placebo and nocebo effects · PMID 32023375](https://pubmed.ncbi.nlm.nih.gov/32023375/) |
| [Attention as a dial on the descending pain-control pathway](https://painmedicine.com/illustrations/attention-as-a-dial-on-the-descending-pain-control-pathway) | [Imaging attention and the periaqueductal gray · PMID 11923440](https://pubmed.ncbi.nlm.nih.gov/11923440/) · [Functional MRI study of attention during pain · PMID 11844731](https://pubmed.ncbi.nlm.nih.gov/11844731/) |
| [The same input, felt by a typical and a sensitized pain system](https://painmedicine.com/illustrations/the-same-input-felt-by-a-typical-and-a-sensitized-pain-system) | [IASP terminology for pain and sensitization](https://www.iasp-pain.org/resources/terminology/) · [Review of central sensitization · PMID 20961685](https://pubmed.ncbi.nlm.nih.gov/20961685/) |
| [Where neuromodulation acts](https://painmedicine.com/illustrations/where-neuromodulation-acts) | [Brain stimulation trial in neuropathic pain · PMID 34196698](https://pubmed.ncbi.nlm.nih.gov/34196698/) · [High-frequency spinal stimulation in diabetic neuropathy · PMID 33818600](https://pubmed.ncbi.nlm.nih.gov/33818600/) · [EVOKE study of closed-loop spinal stimulation · PMID 37640452](https://pubmed.ncbi.nlm.nih.gov/37640452/) · [Dorsal root ganglion stimulation trial · PMID 28030470](https://pubmed.ncbi.nlm.nih.gov/28030470/) · [Peripheral stimulation after amputation · PMID 30954936](https://pubmed.ncbi.nlm.nih.gov/30954936/) |
| [Retraining the brain that builds pain](https://painmedicine.com/illustrations/retraining-the-brain-that-builds-pain) | [Pain reprocessing trial in chronic back pain · PMID 34586357](https://pubmed.ncbi.nlm.nih.gov/34586357/) · [FDA decision summary for EaseVRx](https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210014.pdf) · [Open-label pilot of psilocybin-assisted therapy in fibromyalgia](https://www.frontiersin.org/journals/pain-research/articles/10.3389/fpain.2025.1527783/full) |
| [Two levers on the same pain system](https://painmedicine.com/illustrations/two-levers-on-the-same-pain-system) | [Cochrane overview of exercise for chronic pain · PMID 28436583](https://pubmed.ncbi.nlm.nih.gov/28436583/) · [Cochrane review of psychological therapies · PMID 32794606](https://pubmed.ncbi.nlm.nih.gov/32794606/) |
| [CBT and mindfulness](https://painmedicine.com/illustrations/cbt-and-mindfulness) | [Cherkin trial of mindfulness, CBT and usual care · PMID 27002445](https://pubmed.ncbi.nlm.nih.gov/27002445/) |
| [How mirror therapy works](https://painmedicine.com/illustrations/how-mirror-therapy-works) | [Clinical overview of CRPS rehabilitation](https://www.ncbi.nlm.nih.gov/books/NBK430719/) · [Cochrane review of physiotherapy for CRPS · PMID 35579382](https://pubmed.ncbi.nlm.nih.gov/35579382/) · [Study of sensory maps in chronic CRPS · PMID 31570533](https://pubmed.ncbi.nlm.nih.gov/31570533/) |

### Treatment and procedure illustrations

These 15 figures add 37 caption links across 11 guides. The stimulation trial diagram separates assessment from the decision to implant. The procedure duration bars and activity charts illustrate possibilities without predicting individual outcomes.

| Illustration | Sources |
| --- | --- |
| [Where interventional procedures aim](https://painmedicine.com/illustrations/where-interventional-procedures-aim) | [Lumbar epidural anatomy](https://www.ncbi.nlm.nih.gov/books/NBK470189/) · [Radiofrequency ablation overview](https://www.ncbi.nlm.nih.gov/books/NBK482387/) · [Archived StatPearls overview of stimulator placement](https://www.ncbi.nlm.nih.gov/books/NBK555994/) |
| [How long relief might last](https://painmedicine.com/illustrations/how-long-relief-might-last) | [Review of epidural injection outcomes · PMID 26302454](https://pubmed.ncbi.nlm.nih.gov/26302454/) · [Cleveland Clinic on the duration of ablation relief](https://my.clevelandclinic.org/health/treatments/17411-radiofrequency-ablation) · [EVOKE follow-up of two stimulation systems at 36 months · PMID 37640452](https://pubmed.ncbi.nlm.nih.gov/37640452/) |
| [The trial-first pathway](https://painmedicine.com/illustrations/the-trial-first-pathway) | [Consensus guidance on patient selection and trial assessment · PMID 37001888](https://pubmed.ncbi.nlm.nih.gov/37001888/) |
| [Where the evidence is strongest](https://painmedicine.com/illustrations/where-the-evidence-is-strongest) | [High-frequency stimulation for painful diabetic neuropathy · PMID 33818600](https://pubmed.ncbi.nlm.nih.gov/33818600/) · [Kemler trial in complex regional pain syndrome · PMID 10965008](https://pubmed.ncbi.nlm.nih.gov/10965008/) · [ACCURATE trial of dorsal root ganglion stimulation · PMID 28030470](https://pubmed.ncbi.nlm.nih.gov/28030470/) · [EVOKE trial in chronic back and leg pain · PMID 31870766](https://pubmed.ncbi.nlm.nih.gov/31870766/) · [Review of burst versus tonic stimulation · PMID 42742508](https://pubmed.ncbi.nlm.nih.gov/42742508/) |
| [The boom-bust cycle versus pacing](https://painmedicine.com/illustrations/the-boom-bust-cycle-versus-pacing) | [NHS guide to activity pacing](https://www.merseycare.nhs.uk/chronic-pain/pacing) · [Review of pacing outcomes in chronic pain · PMID 31120836](https://pubmed.ncbi.nlm.nih.gov/31120836/) |
| [Three topical pain treatments](https://painmedicine.com/illustrations/three-topical-pain-treatments) | [Cochrane review of topical NSAIDs · PMID 27103611](https://pubmed.ncbi.nlm.nih.gov/27103611/) · [Cochrane review of topical lidocaine · PMID 25058164](https://pubmed.ncbi.nlm.nih.gov/25058164/) · [Cochrane review of high-concentration capsaicin · PMID 28085183](https://pubmed.ncbi.nlm.nih.gov/28085183/) · [Mechanism of the capsaicin patch · PMID 21852280](https://pubmed.ncbi.nlm.nih.gov/21852280/) |
| [Where topical drugs can reach](https://painmedicine.com/illustrations/where-topical-drugs-can-reach) | [ACR and Arthritis Foundation osteoarthritis guideline · PMID 31908149](https://pubmed.ncbi.nlm.nih.gov/31908149/) · [Review of topical NSAIDs for chronic musculoskeletal pain · PMID 27103611](https://pubmed.ncbi.nlm.nih.gov/27103611/) |
| [Test, then treat](https://painmedicine.com/illustrations/test-then-treat) | [NICE guidance on selecting patients for lumbar denervation](https://www.nice.org.uk/guidance/ng59) · [Radiofrequency ablation technique](https://www.ncbi.nlm.nih.gov/books/NBK482387/) |
| [Where an epidural steroid injection is aimed](https://painmedicine.com/illustrations/where-an-epidural-steroid-injection-is-aimed) | [Anatomy of a lumbar epidural injection](https://www.ncbi.nlm.nih.gov/books/NBK470189/) · [NICE guidance on epidurals for sciatica](https://www.nice.org.uk/guidance/ng59) · [Review of epidural injections for radiculopathy and stenosis · PMID 26302454](https://pubmed.ncbi.nlm.nih.gov/26302454/) |
| [Two jobs sharing one name](https://painmedicine.com/illustrations/two-jobs-sharing-one-name) | [BMJ review and classification of muscle relaxants · PMID 34233900](https://pubmed.ncbi.nlm.nih.gov/34233900/) |
| [Three evidence snapshots](https://painmedicine.com/illustrations/three-evidence-snapshots) | [ACP guideline on low back pain · PMID 28192789](https://pubmed.ncbi.nlm.nih.gov/28192789/) · [BMJ review of benefits and adverse effects · PMID 34233900](https://pubmed.ncbi.nlm.nih.gov/34233900/) · [Emergency department trial of naproxen with cyclobenzaprine · PMID 26501533](https://pubmed.ncbi.nlm.nih.gov/26501533/) |
| [Joint injection versus epidural](https://painmedicine.com/illustrations/joint-injection-versus-epidural) | [Review of knee joint steroid injections · PMID 26490760](https://pubmed.ncbi.nlm.nih.gov/26490760/) · [Lumbar epidural injection anatomy](https://www.ncbi.nlm.nih.gov/books/NBK470189/) |
| [Intrathecal pump](https://painmedicine.com/illustrations/intrathecal-pump) | [Johns Hopkins guide to pump and catheter placement](https://www.hopkinsmedicine.org/health/expert-qa/intrathecal-pain-pump) · [Consensus recommendations on intrathecal drug delivery · PMID 28042904](https://pubmed.ncbi.nlm.nih.gov/28042904/) |
| [Progressive loading](https://painmedicine.com/illustrations/progressive-loading) | [Exercise review in chronic low back pain · PMID 34580864](https://pubmed.ncbi.nlm.nih.gov/34580864/) · [NHS examples of activity planning](https://www.merseycare.nhs.uk/chronic-pain/pacing) |
| [Boom-bust versus pacing](https://painmedicine.com/illustrations/boom-bust-versus-pacing) | [NHS guide to balancing activity and rest](https://www.merseycare.nhs.uk/chronic-pain/pacing) · [Systematic review of pacing in chronic pain · PMID 31120836](https://pubmed.ncbi.nlm.nih.gov/31120836/) |

## Medication and clinical decision illustrations

The comparison chart now separates study populations and outcomes. The combined care diagram uses bars for parts of a plan, without assigning a size to their benefits. The gene therapy example identifies the animal model.

| Figure | Caption sources |
| --- | --- |
| [The precision ladder of pain treatments](https://painmedicine.com/illustrations/the-precision-ladder-of-pain-treatments) | [Gabapentinoid binding to calcium channel subunits · PMID 27118808](https://pubmed.ncbi.nlm.nih.gov/27118808/) · [CGRP and trigeminal signaling · PMID 33008504](https://pubmed.ncbi.nlm.nih.gov/33008504/) · [Experimental NaV1.7 repression in mice · PMID 33692134](https://pubmed.ncbi.nlm.nih.gov/33692134/) |
| [The multidisciplinary pain team](https://painmedicine.com/illustrations/the-multidisciplinary-pain-team) | [IASP guidance on pain treatment services](https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/) · [Cleveland Clinic overview of pain team roles](https://my.clevelandclinic.org/health/treatments/21514-pain-management) |
| [Kratom leaf products versus concentrated 7-OH products](https://painmedicine.com/illustrations/kratom-leaf-products-versus-concentrated-7-oh-products) | [FDA overview of kratom and its risks](https://www.fda.gov/news-events/public-health-focus/fda-and-kratom) · [FDA guide to identifying concentrated 7-OH products](https://www.fda.gov/news-events/public-health-focus/hiding-plain-sight-7-oh-products) |
| [Dependence versus opioid use disorder](https://painmedicine.com/illustrations/dependence-versus-opioid-use-disorder) | [CDC guidance on withdrawal, tapering and opioid use disorder](https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm) |
| [Pain treatments by evidence certainty and typical benefit](https://painmedicine.com/illustrations/pain-treatments-by-evidence-certainty-and-typical-benefit) | [Cochrane overview of exercise for chronic pain · PMID 28436583](https://pubmed.ncbi.nlm.nih.gov/28436583/) · [Cochrane review of psychological therapies · PMID 32794606](https://pubmed.ncbi.nlm.nih.gov/32794606/) · [SPACE trial of opioid and nonopioid strategies · PMID 29509867](https://pubmed.ncbi.nlm.nih.gov/29509867/) |
| [Serial single fixes versus stacked modest wins](https://painmedicine.com/illustrations/serial-single-fixes-versus-stacked-modest-wins) | [Review of coordinated rehabilitation for chronic low back pain · PMID 25694111](https://pubmed.ncbi.nlm.nih.gov/25694111/) · [CDC guidance on combining treatments and checking risks](https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm) |
| [How CGRP drugs interrupt a migraine attack](https://painmedicine.com/illustrations/how-cgrp-drugs-interrupt-a-migraine-attack) | [CGRP and trigeminal signaling · PMID 33008504](https://pubmed.ncbi.nlm.nih.gov/33008504/) · [Erenumab prevention trial · PMID 29171821](https://pubmed.ncbi.nlm.nih.gov/29171821/) · [Rimegepant prescribing information](https://labeling.pfizer.com/ShowLabeling.aspx?id=19036) |
| [Acute, preventive, and dual headache drugs](https://painmedicine.com/illustrations/acute-preventive-and-dual-headache-drugs) | [Review of acute migraine treatments · PMID 40238974](https://pubmed.ncbi.nlm.nih.gov/40238974/) · [American Headache Society statement on CGRP prevention · PMID 38466028](https://pubmed.ncbi.nlm.nih.gov/38466028/) · [PREEMPT trials in chronic migraine · PMID 20487038](https://pubmed.ncbi.nlm.nih.gov/20487038/) · [Rimegepant indications for adults](https://labeling.pfizer.com/ShowLabeling.aspx?id=19036) |
| [Two mechanisms of nerve-pain medication](https://painmedicine.com/illustrations/two-mechanisms-of-nerve-pain-medication) | [Gabapentinoid binding to calcium channel subunits · PMID 27118808](https://pubmed.ncbi.nlm.nih.gov/27118808/) · [How antidepressants may affect pain pathways · PMID 29160850](https://pubmed.ncbi.nlm.nih.gov/29160850/) |
| [Where these drugs help, and where they do not](https://painmedicine.com/illustrations/where-these-drugs-help-and-where-they-do-not) | [Cochrane review of gabapentin for nerve pain · PMID 28597471](https://pubmed.ncbi.nlm.nih.gov/28597471/) · [Duloxetine review including fibromyalgia · PMID 24385423](https://pubmed.ncbi.nlm.nih.gov/24385423/) · [Placebo-controlled pregabalin trial in sciatica · PMID 28328324](https://pubmed.ncbi.nlm.nih.gov/28328324/) · [NICE guidance on chronic primary pain](https://www.nice.org.uk/guidance/ng193) |
| [Where suzetrigine acts](https://painmedicine.com/illustrations/where-suzetrigine-acts) | [Journavx prescribing information and mechanism](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0976da4-1d20-4517-945c-b60ed2f41c12) · [VX-548 trial in acute postoperative pain · PMID 37530822](https://pubmed.ncbi.nlm.nih.gov/37530822/) |
| [Acetaminophen versus NSAIDs](https://painmedicine.com/illustrations/acetaminophen-versus-nsaids) | [Review of proposed acetaminophen mechanisms · PMID 21054454](https://pubmed.ncbi.nlm.nih.gov/21054454/) · [NSAID mechanisms and risks](https://www.ncbi.nlm.nih.gov/books/NBK547742/) · [Review of oral pain medicines after acute soft tissue injury · PMID 32797734](https://pubmed.ncbi.nlm.nih.gov/32797734/) |
| [Acupuncture, TENS, manipulation](https://painmedicine.com/illustrations/acupuncture-tens-manipulation) | [Acupuncture meta-analysis for chronic pain · PMID 22965186](https://pubmed.ncbi.nlm.nih.gov/22965186/) · [Cochrane overview of TENS for chronic pain · PMID 30941745](https://pubmed.ncbi.nlm.nih.gov/30941745/) · [Spinal manipulation review for chronic low back pain · PMID 21328304](https://pubmed.ncbi.nlm.nih.gov/21328304/) |
| [Tension-type headache and cluster headache compared](https://painmedicine.com/illustrations/tension-type-headache-and-cluster-headache-compared) | [Clinical review of tension-type headache · PMID 33767185](https://pubmed.ncbi.nlm.nih.gov/33767185/) · [Clinical review of cluster headache · PMID 29493566](https://pubmed.ncbi.nlm.nih.gov/29493566/) |
| [The treatment ladder for knee and hip osteoarthritis](https://painmedicine.com/illustrations/the-treatment-ladder-for-knee-and-hip-osteoarthritis) | [ACR and Arthritis Foundation osteoarthritis guideline · PMID 31908163](https://pubmed.ncbi.nlm.nih.gov/31908163/) · [Review of knee steroid injections · PMID 26490760](https://pubmed.ncbi.nlm.nih.gov/26490760/) · [Randomized trial of total knee replacement · PMID 26488691](https://pubmed.ncbi.nlm.nih.gov/26488691/) |

These 15 illustrations add 39 links across 12 guides. Of 101 illustrations, 86 now link to external sources and 15 still need source checks. Clinician review remains pending.
