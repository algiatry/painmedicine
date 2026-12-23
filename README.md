<img src="public/brand/mark.svg" width="64" height="64" alt="">

# PainMedicine.com

**Plain-language guides to pain, pain conditions and pain treatment, with links to the evidence.**

[PainMedicine.com](https://painmedicine.com) is an independent, ad-free guide to pain medicine for patients and caregivers. This repository holds the site's content, sources and code, so anyone can see how a guide was written and what changed.

> [!IMPORTANT]
> This is general education, not medical advice. In an emergency, call 911 or your local emergency number. In the US, call or text 988 for crisis support, or call SAMHSA at 1-800-662-4357 for help with substance use.

## Start here

| If you want to | Go to |
|---|---|
| Learn about a condition, such as back pain, migraine or nerve pain | [Pain conditions](https://painmedicine.com/conditions) |
| Compare medicines, injections, physical therapy and other options | [Pain treatments](https://painmedicine.com/treatments) |
| Understand why pain happens and why it can last | [Understanding pain](https://painmedicine.com/understanding-pain) |
| Learn what pain specialists do and when to see one | [What is pain medicine?](https://painmedicine.com/what-is-pain-medicine) |
| Follow new treatments and clinical trials | [Future of pain medicine](https://painmedicine.com/future-of-pain-medicine) |
| Look up a pain term | [Glossary](https://painmedicine.com/glossary), or its [source files](glossary/README.md) |

**Tools to print:** [pain diary](https://painmedicine.com/pain-diary), [headache diary](https://painmedicine.com/headache-diary) and [first-visit checklist](https://painmedicine.com/visit-checklist).

## How guides are written

- **Sources are linked.** Every guide lists at least three, such as clinical trials, guidelines, systematic reviews and FDA labels. An automated check looks for broken or mismatched citations each month.
- **Review status is shown.** As of December 2026, guides are written from cited sources and marked "Not yet medically reviewed." A guide names a medical reviewer only after that clinician signs off.
- **Options are described, not prescribed.** Guides explain benefits, risks and uncertainty. They do not tell readers what to take or how much.
- **No ads or sponsors.** The site sells no treatments, accepts no advertising and takes no sponsorship from drug or device makers.

Read the full [editorial policy](https://painmedicine.com/about).

## Help improve a guide

- **Report an error.** [Open an issue](https://github.com/algiatry/painmedicine/issues/new) with the page address and a source if you have one. Issues are public, so leave out personal and medical details.
- **Review as a clinician.** Physicians in pain medicine and related specialties, and clinical pharmacists, can read about the [editorial board](https://painmedicine.com/reviewers) and the [reviewer brief](REVIEWER-BRIEF.md).
- **Write or edit.** Start with the [content rules](CONTENT-TEMPLATE.md) and [page templates](CONTENT-INTAKE.md).

## Reuse

The [glossary](glossary/README.md) is free to share and adapt with credit under [CC BY 4.0](glossary/LICENSE). The rest of this repository is not covered by that license.

## Run the site locally

The site uses Next.js and needs Node.js 24.

```bash
npm ci
npm run dev
```

Before opening a pull request, run the same checks as CI:

```bash
npm audit --audit-level=high && npm run lint && npm test && npm run build
```

Set `EDITORIAL_EMAIL` in the build environment to send corrections and reviewer applications to a monitored inbox. Without it, correction links open a public GitHub issue. Redeploy after changing it.

---

Published by Algiatry, from the Greek *algos* (pain) and *iatreia* (healing).
