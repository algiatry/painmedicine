# SEO reporting

## Public discovery coverage

After `npm run build`, run `python3 scripts/check-rendered.py`. CI runs this on PRs, pushes to main and on the seventh of each month. The job summary shows build coverage, not Google indexing or traffic.

- `reports/discovery.md` lists sitemap paths ordered by distinct referring pages. `reports/referrers.json` lists the actual sources. Both are generated locally and ignored by Git.
- Only rendered anchors from sitemap pages count. Repeated links, queries and fragments from the same page count once. Self-links and external sites do not count. Shared navigation counts. Use the source list to check editorial relevance.
- Orphans and medical pages with just one referring page fail verification. Two sources trigger a review flag in the summary count. Prefer useful contextual links and existing related sections. Preserve the cross-hub rules.
- Review coverage reflects the existing visible byline state. Adding navigation does not change review dates.

## Private monthly search performance

Use a trusted local checkout after building. Set `GSC_SA_KEY_FILE` to a read-only Search Console service account key outside the repository. The existing `GSC_SA_KEY` option also works. The default property is `sc-domain:painmedicine.com`. Override with `GSC_SITE_URL` for the corresponding verified URL-prefix property.

Run `npm run seo:report` around the seventh of each month. Keep the generated `reports/search-YYYY-MM.md` private. The command refreshes discovery coverage and requests finalized web data for the last two calendar months. It writes no query strings, arbitrary landing URLs, key details or raw API responses. Do not run the separate raw-query export (`npm run gsc`) in public CI.

Compare clicks, impressions, CTR and position alongside month length and the estimated non-brand slice. Review high-impression pages with low CTR or positions 4–20 against their referring pages. Thresholds are triage heuristics. Google filters anonymous queries and limits results to the top 25,000 rows per breakdown. Totals come from separate property requests. Missing rows are unavailable.

For a fuller monthly review record indexed versus submitted URLs in Search Console, mobile and desktop Core Web Vitals field status, and existing aggregate landing-page engagement in Vercel privately. These are separate data sources. Avoid collecting patient inputs or associating searches with visits.
