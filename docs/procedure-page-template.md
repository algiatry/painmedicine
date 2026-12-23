# Test and procedure page template

For pages under `/treatments` about one test, injection or device procedure.
Do not use it for condition, anatomy or medication pages: "What happens" and
"What the result means" do not fit them. Those use the templates in
`CONTENT-INTAKE.md` §3.

The rules in `CONTENT-TEMPLATE.md` and `CONTENT-INTAKE.md` still apply. Where
this file and those disagree, they win.

## Before drafting

- Search the site for the term. If an existing guide already answers the main
  question, extend that guide or agree how the two pages will differ.
- Read each source while drafting. Take every number from the source, not from
  memory.
- Delete any section you cannot support with a source, and all bracketed notes.

## Template

```markdown
---
title: "[Term]"
seo_title: "[Search title, 60 characters or fewer with any site-name suffix]"
description: "[One plain sentence, 155 characters or fewer]"
hub: treatments
slug: [term]
status: sourced
scope: [body region or population covered]
last_updated: [YYYY-MM-DD, last substantive content change]
sources_checked: [YYYY-MM-DD]
recheck_by: [YYYY-MM-DD, 6 months after sources_checked]
related: [4 to 6 existing pages, at least one under /conditions]
---

# [Term]

[Plain answer in 50 to 60 words. Start with a one- or two-sentence definition
that makes sense on its own.]

## At a glance
[4 to 6 questions with short answers. These become the page's FAQ.]

## Why it is done
[The problem it addresses, and what is usually tried first]

## What happens
[3 to 6 numbered steps, from the patient's side]

## Before the appointment
[What to tell the clinic: medicines, allergies, pregnancy, infection, implants,
as the sources support. Never tell readers to stop a medicine.]

## What the result means
[Tests only. Each possible result, then how often the test is wrong. For a
procedure that is not a test, use "What to expect afterward".]

## What the evidence says
[Strongest case against. Strongest case for. Name the dispute and who holds
each side. Say what was compared, in whom, and for how long.]

## Risks
[Common, uncommon, very rare but serious]
[When to get emergency care. When to call the clinic.]

## Questions to ask
[4 to 6 questions that help the reader decide]

## Related terms
[Links to pages that exist]

## Sources
[At least 3 primary or authoritative sources, linked and dated. Guidelines and
trials first. Hospital handouts go last and do not count toward the 3.]
```

## Safety rules

- No dosing instructions. Established label limits may appear as limits, never
  as the reader's dose.
- Substantive opioid content carries the SAMHSA helpline (1-800-662-4357)
  inline. The lint fails a page that mentions opioids three or more times
  without it.
- Never write "medically reviewed" by hand. `status: "sourced"` shows the "Not
  yet medically reviewed" notice. Only a registered reviewer's sign-off,
  recorded with `npm run review:apply`, changes it.

## Moving a draft into the site

| Draft | Site |
|---|---|
| `title`, `description`, `hub`, `slug`, `status` | Same field in `src/lib/treatments.ts` |
| `seo_title` | `seoTitle` |
| `last_updated` | `lastUpdated` |
| Opening paragraph | `answer` |
| At a glance | `faqs` (the lint requires 3 to 6) |
| Related terms | `related`, each with a title, link and one-line blurb |
| Sources | `references` |
| Other sections | Prose component in `src/components/treatments/` |
| `scope`, `sources_checked`, `recheck_by` | No field yet. Keep them in the draft and pull request |

Add the page to the treatments hub's `planned` list in `src/lib/hubs.ts`; the
tests fail if it is missing.

Checking sources without changing the page does not move `lastUpdated`.
Unreviewed treatment pages are flagged after a year, so the six-month
`recheck_by` date has to be tracked by hand until it has a field.

Then run `npm run check:refs -- --only=treatments/<slug>`, `npm run lint`,
`npm test` and `npm run build`.

## Left out for now

"Find a clinician" and its `directory_filter` field are omitted because the site
has no clinician directory. Add them back when listings exist for the procedure.
