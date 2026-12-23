# PainMedicine.com — Next Steps

> **Purpose.** A prioritized worklist for the site as of 2026-11-14, written
> from the state of `main`. Pair it with `CONTENT-INTAKE.md` (the standard),
> `REVIEWER-BRIEF.md` (recruitment), and `CONTENT-TEMPLATE.md` (gating
> rules). Re-cut it as items close.

---

## 1. Where the site stands

| Signal | State |
|---|---|
| Content | 53 articles: 21 condition guides, 13 treatment pages, 10 understanding-pain explainers, 5 future-of-pain-medicine pages, 4 specialty pages |
| Review status | **0 / 53 reviewed.** `REVIEWERS` is empty; every page publishes as `sourced` with the "not yet medically reviewed" notice |
| Contact route | `SITE.editorialEmail` is empty. `/reviewers` cannot take applications, and the "Report a correction" links stay hidden until it is set |
| CI | `verify` (audit, lint, build) is a required check on `main`; Dependabot is on |
| Citations | `npm run check:refs` runs monthly and on demand. Last full run: 0 dead, 0 mismatched |
| Content lint | 0 errors, 0 warnings. Enforces the cross-link triangle, that every internal link resolves, and per-page caps on house-style tics (spaced en dashes, "honest", "actually") |
| Search | Header search over articles, hubs, and glossary; runs in the browser |
| Search data | No Search Console or Bing report has been run; `reports/` does not exist |
| Tests | `npm test` covers the pure logic (search ranking, citation title matcher) via `node:test`; content lint covers the rest |

The site is built and its citations are checked. What it lacks is the one
thing every page is waiting for: a named reviewer.

---

## 2. Priority 1 — Land the first medical reviewer

Still the largest trust and ranking lever, and still entirely off-repo.

1. **Set `SITE.editorialEmail`** in `src/lib/site.ts` to a monitored inbox.
   This one line opens `/reviewers` to applications and switches on the
   "Report a correction" link on every article and on `/about`.
2. **Have the one-page letter of agreement** from `REVIEWER-BRIEF.md` looked
   at by counsel.
3. **Send `REVIEWER-EMAIL.md`** to 10–20 candidates.
4. **Pre-build the launch-set packets** (`npm run review:packet -- <hub>/<slug>`)
   so a "yes" can be answered the same day.
5. **On sign-off:** add the profile to `src/lib/reviewers.ts`, run
   `review:apply`, lint, deploy, then `npm run indexnow`.
6. **Second reviewer (PharmD)** for the medication pages. That set is now
   larger: `medications-for-pain`, `medication-organ-safety`,
   `opioid-stewardship`, `opioids-for-acute-pain`, `tapering-opioids`,
   `buprenorphine-for-pain`, `ketamine`, `kratom`,
   `cannabis-and-cannabinoids`.

**Review these first.** The November pages carried open questions recorded
in PRs #40 and #41. The four below were worked through against primary
sources on 2026-11-20; a reviewer should still confirm them:

- `tapering-opioids` quotes the CDC's "about 10% a month or slower"
  benchmark. **Kept** — it is accurately attributed to the 2022 guideline
  (PMC9639433) and already framed as a clinician benchmark, not a schedule.
- `trigeminal-neuralgia` omitted genetic testing before carbamazepine.
  **Added** a note on HLA-B\*15:02 screening and the Stevens-Johnson risk,
  cited to the CPIC guideline (PMID 29392710). The EAN guideline already on
  the page does not cover it.
- `shingles-pain` **now** anchors the postherpetic-neuralgia definition to
  the CDC's "more than 90 days after rash onset" and states the proportion
  who develop it (CDC: about 10–18%), cited to the CDC Clinical Features
  page.
- `cannabis-and-cannabinoids` **now** covers federal scheduling: still
  Schedule I, with the 2024 proposal to move it to Schedule III not
  finalized as of 2026 (Federal Register 91 FR 22777). Fast-moving — recheck
  at the next reference sweep.

---

## 3. Priority 2 — Measure before writing more

The site has grown from 41 to 53 pages with no search data behind the
choices. Close the loop before the next wave.

1. **Search Console.** Follow the setup comment in `scripts/gsc-report.mjs`,
   then `npm run gsc -- --days=90`.
2. **Bing Webmaster.** Keep the daily Search Performance Overview CSV
   outside the keyword inbox. Run `python3 scripts/bing-overview.py path/to/export.csv`
   to compare consecutive 28-day and 7-day windows ending on the last date
   in the export. Match those dates in Search Console and report each search
   engine separately. Review page and query exports before attributing changes
   to a guide. For Keyword Research CSVs, use `reports/bing/inbox/` and
   `npm run bing`.
3. **`npm run indexnow` after every content deploy.** Twelve pages have
   shipped since September; confirm it was run for them.
4. **One dated report a month** in `reports/`, read before choosing the
   next page.

---

## 4. Priority 3 — Keep the citations honest

- **Read the monthly reference-check issue.** Dead or mismatched citations
  fail the run and open one GitHub issue.
- **About 25 links cannot be checked by script** (IASP, CDC, JAMA, investor
  pages refuse automated requests). Open them by hand once a quarter.
- **Three citations point at archive.org copies** because FDA and ABMS
  removed the originals. Replace them if the agencies republish.
- **The pipeline tracker promises quarterly updates.** Entries are current
  to 2026-11 except Evoke (2026-08) and Tanezumab (2021-12, discontinued).
  Next sweep due February 2027.

---

## 5. Priority 4 — Next content wave (after §3 has data)

Let the search reports reorder this list.

**Conditions**
- Carpal tunnel and entrapment neuropathies.
- Pain in older adults; pain in pregnancy.
- Hand osteoarthritis, if joint-specific queries justify a third joint page.

**Treatments**
- Spinal cord stimulation as its own page (now split between
  `interventional-procedures` and `future/neuromodulation`).
- Acupuncture, TENS, and complementary approaches.

Every new page: template in `CONTENT-INTAKE.md` §3, at least three primary
sources, every figure taken from a source read while drafting,
`npm run check:refs -- --only=<hub>/<slug>` clean, links in all three
directions, and into the review queue the day it ships.

---

## 6. Priority 5 — Trust surface polish (after the first byline)

- Reviewer profiles with photos and NPI numbers; the `Reviewer` type
  supports both.
- A "what changed in review" note (`review.note`) on every reviewed page.
- Link the editorial board and policy from each article's byline.

---

## 7. Small engineering items

- **Tests for the pure logic.** Done: `npm test` runs `node:test` suites for
  `search()` ranking in `src/lib/search.ts` and the `looksLike`/`words` title
  matcher in `scripts/check-references.ts`, the two pieces easiest to break
  silently. `npm test` runs in the `verify` CI job between lint and build.
- **Search analytics.** Nothing records what people search for and fail to
  find. The privacy policy states that search terms never leave the
  device, so any logging would need that page changed first.

---

## 8. Not now

- **Redesign, new brand assets, or animation work.**
- **A CMS or Markdown pipeline for articles.** Typed records plus the lint
  still work at 53 pages. Glossary terms are the one exception: they live in
  `glossary/*.md`.
- **Internationalization / non-US help lines.**
- **Newsletter, comments, accounts.**

---

## 9. The order, in one glance

1. Set `editorialEmail`; send the reviewer email; pre-build the packets.
2. Wire Search Console and Bing; run IndexNow; one report a month.
3. Read the monthly reference-check issue; hand-check the blocked links
   quarterly.
4. Write the next content wave in the order the data says.
5. Polish the trust surface once the first byline is live.
