# PainMedicine.com: next steps

> A prioritized worklist, re-cut on 2026-12-24. Pair it with
> `CONTENT-INTAKE.md` (the standard), `CONTENT-TEMPLATE.md` (publication rules)
> and `REVIEWER-BRIEF.md` (the reviewer role).
>
> Current counts are not repeated here because they go stale. For review
> status by page, run `npm run review:packet -- --queue`. The live total is on
> [/reviewers](https://painmedicine.com/reviewers#review-status).

## The order

1. Open a contact route.
2. Land the first medical reviewer.
3. Read the search data.
4. Improve the content that exists.

**On hold:** new articles and the directory. See [On hold](#on-hold).

## 1. Contact route

`EDITORIAL_EMAIL` is not set in production, so `/reviewers` cannot take
applications and corrections go to public GitHub issues.

1. Choose an inbox that already receives mail and that someone reads.
2. Set `EDITORIAL_EMAIL` in the Vercel production environment and redeploy.
   Do not write the address into the code.
3. Check that `/reviewers` shows the address and that a correction link on a
   guide opens an email.
4. Say who publishes the site and disclose any relationships. A reviewer will
   look for this before applying.

## 2. First medical reviewer

No page is medically reviewed and `REVIEWERS` is empty. This is what every
page is waiting for.

1. Have the letter of agreement ready. The boundaries section of
   `REVIEWER-BRIEF.md` lists what it covers.
2. Send the message in `REVIEWER-EMAIL.md`.
3. Build packets for the launch set (`src/lib/launchSet.ts`) with
   `npm run review:packet -- <hub>/<slug>`, so a "yes" can be answered the
   same day.
4. On sign-off, add the profile to `src/lib/reviewers.ts`, run
   `npm run review:apply`, lint, deploy, then run `npm run indexnow`.
5. Look for a second reviewer, a PharmD, for the medication pages.

**Ask the reviewer to confirm these.** They were checked against primary
sources in November 2026 and still need a clinician's judgment:

- `tapering-opioids` quotes the CDC benchmark of about 10% a month or slower,
  framed as a clinician benchmark and not a schedule.
- `trigeminal-neuralgia` mentions HLA-B\*15:02 screening before carbamazepine,
  cited to the CPIC guideline.
- `shingles-pain` defines postherpetic neuralgia as pain more than 90 days
  after rash onset, cited to the CDC.
- `cannabis-and-cannabinoids` describes federal scheduling, which can change
  quickly. Recheck it at each reference sweep.

**After the first byline**

- Add reviewer photos and NPI numbers. The `Reviewer` type supports both.
- Add a "what changed in review" note (`review.note`) to each reviewed page.
- Revisit the "Medical review" labels if "Editorial board" becomes accurate.

## 3. Search data

Read this before choosing any content work. `docs/seo-reporting.md` has the
method. Reports are private and ignored by Git, so this file does not record
their results.

1. Run `npm run seo:report` around the seventh of each month for Search
   Console.
2. For Bing, run `python3 scripts/bing-overview.py path/to/export.csv` on the
   Search Performance Overview export. Put Keyword Research CSVs in
   `reports/bing/inbox/` and run `npm run bing`. Report each search engine
   separately.
3. Run `npm run indexnow` after each content deploy.
4. Read the homepage artwork pilot after it ends on 2027-01-31. Do not change
   the homepage hero or layout before then.

## 4. Existing content

Let the search data set the order.

- **Citations.** Read the monthly reference check
  (`.github/workflows/reference-check.yml`). It opens a GitHub issue when a
  citation is dead or mismatched. Some publishers refuse automated requests,
  so open those links by hand once a quarter.
- **Archived sources.** Three citations point at archive.org copies because
  FDA and ABMS moved or removed the originals. Replace them if the agencies
  republish.
- **Pipeline tracker.** It is updated quarterly. `LAST_REVIEWED` in
  `src/lib/pipeline.ts` holds the last sweep.
- **Existing guides.** Improve pages that readers already find before adding
  new ones.

## On hold

- **New articles.** Restart when a first reviewer is in place and the search
  data shows a gap. Ideas so far: carpal tunnel and other nerve entrapments,
  pain in older adults, pain in pregnancy and hand osteoarthritis.
- **The directory.** No clinician directory for now.

## Not planned

- Redesigns, new brand assets or animation.
- A CMS for articles. Glossary terms already live in `glossary/*.md`.
- Help lines outside the US, and translation.
- Newsletter, comments or accounts.
- Logging what people search for. The privacy policy would need to change
  first.
