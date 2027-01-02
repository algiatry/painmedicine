<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# CI & branch protection

Every push to `main` and every pull request runs `.github/workflows/ci.yml`
(job name: **verify**). It does a clean install from the lockfile and then
runs, in order:

1. `npm audit --audit-level=high` — fails on high/critical advisories
2. `npm run lint` — eslint + content-lint (`scripts/content-lint.ts`)
3. `npm test` — `node:test` suites for the pure logic (`tests/*.test.ts`)
4. `npm run build` — `next build`

`main` is protected: the **verify** check is a required status check, so a PR
cannot merge while any of those steps is red. Keep changes passing locally
before you push — run `npm run lint`, `npm test` and `npm run build`, and resolve any
high/critical `npm audit` finding (bump the dependency; don't silence it).
Don't weaken the audit gate or skip/disable a failing check to get green.

# Glossary

Each term is one file in `glossary/`, with its sources and version history.
Edit the Markdown, add a version row, then run `npm run glossary`. Don't edit
`src/lib/glossaryTerms.json` or the index in `glossary/README.md` by hand;
`npm test` fails when they are out of date.

# Reference check (monthly, not part of verify)

`.github/workflows/reference-check.yml` runs `npm run check:refs`
(`scripts/check-references.ts`) on the 3rd of each month and on demand. It
confirms every article reference and pipeline source still resolves, and that
each PubMed/PMC ID points at the paper the citation names. Dead or mismatched
citations fail the run and open (or update) one GitHub issue. It is kept out
of **verify** on purpose so a publisher outage cannot block a merge. Run it
locally after adding or editing references.

# Neuromodulation data snapshots

`.github/workflows/trial-registry-snapshot.yml` refreshes the two JSON files in
`public/data/` (trial registry each weekday, PubMed on Mondays). It never
pushes to `main`: it keeps one pull request open from
`automation/neuromodulation-data` and starts **verify** on it. Each run
force-pushes that branch, so don't commit to it by hand.
