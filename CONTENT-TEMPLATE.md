# PainMedicine.com — Content Template & Editorial Rules

This site is YMYL (Your Money / Your Life) medical content. Every rule here
exists to protect readers and the site's credibility. **No exceptions without
explicit sign-off.**

## Publication gate (hard rules)

1. **Clinical content is HELD until council reviewer credentials are
   confirmed.** Until then, pages ship as structural/orientation content with
   `status: "pending-review"` and the in-review notice rendered by
   `ReviewByline`.
2. A page may set `status: "reviewed"` ONLY when a named reviewer with
   publishable credentials (MD, DO, PharmD, DPT, PhD, etc.) has reviewed it.
   A `review` record (`reviewer` slug into src/lib/reviewers.ts, `reviewedAt`, optional `reviewDue` + public `note`) is then required, and the slug must resolve to a registered profile.
3. Every page renders the footer disclaimer (automatic via layout). Opioid
   content additionally must include the SAMHSA helpline inline.
4. A page that discusses opioid overdose tells the reader to call 911 in the
   guide itself. Each condition guide has its own urgent-care signs in
   `src/lib/urgentSigns.ts`, taken from the guide's urgent-care section or a
   listed source. `content-lint` enforces both.

## Voice & tone

- Compassionate, plain-English, evidence-cited. Target ~8th-grade reading level.
- The emotional spine: **"You are not imagining your pain — and you are not powerless over it."**
- Describe, never prescribe. Always route decisions to "discuss with your physician."

### Default to the optimistic take — opportunity over anxiety

Pain content tends to catastrophize. We do the opposite. When the evidence
supports hope, we lead with it in plain, confident language. The reader
should leave each page knowing what they *can* do next, not just what might
go wrong. Opportunity over anxiety, every time the science allows.

This is not spin — it is honest prognosis, stated with the confidence the
evidence earns. The discipline is **calibrating the promise to the
condition**, never promising more than the science, and never promising less:

- **Recovery-realistic (lead boldly with recovery).** Acute musculoskeletal
  and orthopedic injury, most post-surgical pain, many sports injuries — the
  large ortho audience where full recovery is the *expected* outcome. Say so
  directly: "Most people make a complete recovery." Pessimism here is its own
  inaccuracy. Frame healing as the default and the reader as its active
  participant (movement, rehab, pacing).
- **Momentum-realistic (lead with a field that is winning).** Migraine and
  conditions where the science is visibly improving — newer targeted
  preventives, clearer hormone-cycle and perimenopausal management, nerve
  blocks and procedures that can now target close to the source. The honest
  message is forward motion: "This is one of the fastest-moving areas in
  medicine, and the options keep getting better." Hope anchored to a named,
  citable advance — never to a vague someday.
- **Management-realistic (lead with agency, not cure).** Chronic and
  neuropathic pain where the honest goal is *less pain, more life* rather than
  zero pain. Here optimism means control and self-efficacy — neuroplasticity,
  the brain's gate, the real relief in the placebo page — not a finish line
  that may never come.

### Agency without blame (hard rule)

Never imply that remaining pain is a failure of will, effort, or attitude.
No "where there's a will there's a way," no "beat it / rise above it / mind
over matter." The enemy is the mystery and the pain, never the patient.
Agency language ("here's your next move," "here's what to ask your doctor")
lifts; willpower framing blames the sick for being sick.

### Charisma on a medical site = credibility, not mystique

Our authority is "built from primary sources, not other websites." Keep it.
No esoteric, hidden-knowledge, or mystical framing — "no secrets, no
miracles, just the truth told kindly" is a stronger voice than any guru's.
Coach *beside* the reader (companion), never *above* them (guru).

### Banned phrasings
- "cure," "best treatment," "guaranteed relief," "miracle," "breakthrough" (unless quoting).
  Note: these are superlative *marketing* claims, not the word "recovery."
  Honest prognosis — "most people recover fully," "a complete recovery is the
  usual outcome" — is encouraged where the evidence supports it and is cited.
- Willpower-as-treatment framing ("where there's a will there's a way,"
  "rise above / beat / conquer your pain," "mind over matter") — see
  *Agency without blame* above.
- Esoteric / hidden-knowledge / mystical framing ("unlock the secret,"
  "ancient wisdom they don't want you to know").
- Any dosing instruction to the reader (established regulator/label safety
  limits printed as harm-reduction literacy — "the FDA ceiling is…" — are
  allowed per CONTENT-INTAKE.md §2, never framed as the reader's dose)
- Any "how to obtain" framing for controlled substances

### House-style tics (capped by `content-lint`)
Each of these is fine once and reads as a formula when repeated. The lint
fails a page that goes over the cap (`TIC_CAPS` in `scripts/content-lint.ts`):
- **Spaced en dash as a pause** (` – `): at most 8 per 1,000 words. Prefer a
  comma, colon, parentheses, or a full stop.
- **"honest / honestly"**: at most 5 per page. State the finding instead of
  vouching for it.
- **"actually"**: at most 1 per page. It can almost always be deleted.

Titles, headings, and nav labels use sentence case. Quoted terms in typed
content use curly double quotes (“like this”), not straight single quotes.

## Required sections per clinical page

1. **Title + one-paragraph plain answer** (AEO: answer the query in the first 60 words)
2. **Body sections** per the page type template (condition / treatment / science)
3. **FAQ block** (3–6 questions, mirrored into `FAQPage` JSON-LD)
4. **References** — ≥3 primary/authoritative sources (NIH, CDC, IASP, FDA labels, Cochrane, peer-reviewed journals), linked and dated
5. **Reviewer byline block** (or in-review notice)
6. **Last-updated date** (`lastUpdated`; see *Publish & update dates*)

### Optional structured blocks

Set these on the typed article record (types in `src/lib/evidence.ts`), then
render them from the guide's component. `treatments/suzetrigine` and
`treatments/antidepressants-and-anticonvulsants` are working examples.

- `answerFirst`: a question heading with a 40–60 word answer directly below,
  rendered with `<AnswerFirst>`. List wording the answer must never lose, such
  as "not approved", in `requiredQualifiers`. Lint warns outside 40–70 words
  and fails when a required qualifier is missing.
- `evidenceTable`: mechanism, onset and tradeoffs, organ and interaction
  cautions, and FDA or trial status with its source, rendered with
  `<EvidenceTable>`. Use `null` for anything not checked against a source. The
  page shows "Not yet verified" and lint lists the gap. Never guess a value.

## Condition page template

what it is → why it hurts (mechanism, patient-level) → **prognosis register
(see below)** → today's treatment ladder (described, not recommended) → what's
coming (link to /future-of-pain-medicine) → when to seek a specialist → FAQ →
references.

### Prognosis register cue (every clinical page)

Before drafting, pick the page's register from *Voice & tone → Default to the
optimistic take* and set the honest-hope note accordingly. It belongs in the
opening plain answer and in the transition into the treatment ladder — not as a
disclaimer bolted on at the end. Calibrate to the condition, cite the claim,
default to the optimistic take the evidence supports:

- **Condition pages → choose one register per page:**
  - *Recovery-realistic* (acute ortho, post-surgical, most sports injury):
    lead with recovery as the expected outcome — "most people recover fully" —
    and frame the reader as its active participant.
  - *Momentum-realistic* (migraine, fast-moving areas): lead with a field that
    is winning, anchored to a named, citable advance; never a vague someday.
  - *Management-realistic* (chronic/neuropathic): lead with agency and control
    — *less pain, more life* — not a cure finish line.
- **Treatment pages:** set expectations by mechanism and honest response rates
  — "works well for many, here's who it helps and how we'll know" — opportunity
  over anxiety, never "strength" or "best."
- **Science / future pages:** optimism anchored to evidence stage (trial phase,
  approval status). Excitement is fine; it must carry its citation and its
  timeline, and must not read as available-today.

In every register, honor *Agency without blame*: remaining pain is never
framed as a failure of will.

## Publish & update dates

Two separate dates describe a page. They mean different things and must never
be conflated or back-filled from each other.

- **`lastUpdated` (required) — "last modified."** The date of the most recent
  substantive content change. Always present; it drives the re-review cadence
  and is emitted as `dateModified` in the `MedicalWebPage` JSON-LD.
- **`publishedAt` (optional) — "first published."** The date the page first
  went live to the public. Emitted as `datePublished` **only when present**;
  it is never derived from `lastUpdated`. Together the two give search engines
  a published-and-modified pair (a freshness / article signal).

### Source of truth for `publishedAt` (hard rule)

`publishedAt` records a real editorial event — the day the page became
publicly visible — and nothing else. It is **set by the editor by hand**, in
the page's typed record (`src/lib/*.ts`), at the moment the page goes live.

- **Do NOT derive it from git.** The first commit is the repo-import date, not
  an editorial publish date — most pages share one import commit, so their
  "first seen" date is meaningless as a publish date. Never script it from
  `git log`, and never copy it from `lastUpdated`.
- **Pre-launch pages leave it unset.** While the site is not yet public (pages
  `status: "sourced"`, no confirmed public launch), there is no true publish
  date, so the field stays absent and no `datePublished` is emitted. That is
  the correct, honest state — an absent date is better than an invented one.
- **Set it once, then leave it.** Unlike `lastUpdated`, `publishedAt` never
  moves after it is set; later edits bump `lastUpdated` only. A page is
  published once.
- **When the site launches** (or when a new page goes live afterward), stamp
  that page's real go-live date into `publishedAt`. If a batch of pages launch
  together, they share that launch date — because they genuinely did.

`content-lint` enforces the shape, not the policy: when `publishedAt` is
present it must be a valid ISO date, not in the future, and not after
`lastUpdated` (a page cannot be modified before it was published). It does
**not** warn when the field is missing — absence is expected pre-launch.

## Update cadence

- Future-science pages: re-review quarterly (FDA approvals move fast).
- Condition/treatment pages: re-review annually or on major guideline changes.
- Every re-review updates `lastUpdated` and (if clinical) `review.reviewedAt`; `review.reviewDue` (default: quarterly for future-of-pain-medicine, annual elsewhere) drives the cadence check.

## Data model

Typed content lives in `src/lib/*.ts` (`hubs.ts` today; `conditions.ts`,
`treatments.ts`, `future.ts` as sections build out). Hub/spoke pages are
generated via `generateStaticParams`. Do not hand-write one-off page copy that
bypasses the review-status model.
