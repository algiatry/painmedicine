# SEO reporting

## Public discovery coverage

After `npm run build`, run `python3 scripts/check-rendered.py`. CI runs this on PRs, pushes to main and on the seventh of each month. The job summary shows build coverage, not Google indexing or traffic.

- `reports/discovery.md` lists sitemap paths ordered by distinct referring pages. `reports/referrers.json` lists the actual sources. Both are generated locally and ignored by Git.
- Home distance is the shortest number of links from the homepage without using /search as an intermediate page. A missing route fails CI even if isolated pages link to one another. Links marked nofollow do not count.
- CI rejects duplicate paths, off-site sitemap URLs and restrictive robots, Googlebot or Bingbot meta tags on sitemap pages. Check production response headers separately for X-Robots-Tag and redirects.
- Only rendered anchors from sitemap pages count. Repeated links, queries and fragments from the same page count once. Self-links and external sites do not count. Shared navigation counts. Use the source list to check editorial relevance.
- Orphans and medical pages with just one referring page fail verification. Two sources trigger a review flag in the summary count. Prefer useful contextual links and existing related sections. Preserve the cross-hub rules.
- Review coverage reflects the existing visible byline state. Adding navigation does not change review dates.

The directory at `/search` must link once to every page with a medical review byline. Each medical page also needs at least two distinct referring pages outside the directory. Use `reports/referrers.json` to inspect those routes separately. The rendered checks verify public navigation only. Use Google URL Inspection for indexing status.

## Private monthly search performance

Use a trusted local checkout after building. Set `GSC_SA_KEY_FILE` to a read-only Search Console service account key outside the repository. The existing `GSC_SA_KEY` option also works. The default property is `sc-domain:painmedicine.com`. Override with `GSC_SITE_URL` for the corresponding verified URL-prefix property.

Run `npm run seo:report` around the seventh of each month. Keep the generated `reports/search-YYYY-MM.md` private. The command refreshes discovery coverage and requests finalized web data for the last two calendar months. It writes no query strings, arbitrary landing URLs, key details or raw API responses. Do not run the separate raw-query export (`npm run gsc`) in public CI.

Compare clicks, impressions, CTR and position alongside month length and the estimated non-brand slice. Review high-impression pages with low CTR or positions 4–20 against their referring pages. Thresholds are triage heuristics. Google filters anonymous queries and limits results to the top 25,000 rows per breakdown. Totals come from separate property requests. Missing rows are unavailable.

For a fuller monthly review record indexed versus submitted URLs in Search Console, mobile and desktop Core Web Vitals field status, and existing aggregate landing-page engagement in Vercel privately. These are separate data sources. Avoid collecting patient inputs or associating searches with visits.

## December guide release

Keep a release log with the production deployment date and commit. Separate the date Google recrawls each changed page from the date it went live. When comparing periods, omit incomplete Search Console days and annotate the concurrent homepage artwork experiment.

### Before publishing

- Run `npm run build`, then `python3 scripts/check-rendered.py`. Check the sitemap, canonicals, medical review labels, links and page titles.
- Generate review packets from this build with `npm run review:packet -- --built future-of-pain-medicine/vx-993 future-of-pain-medicine/cebranopadol`. Packets in `reports/review-build` describe proposed content. Use the matching preview to check diagrams and interactive controls. Follow the existing reviewer process for actual sign-off.
- Recheck study and regulatory status at release. Record trial identifiers, dates, endpoints, limitations and source differences. In particular, do not combine the enrollment figures from the cebranopadol poster and registry. Update the pipeline, profile, Observatory and related FAQ together if the evidence changes.
- Check the medication comparison on a small screen. In the private journal, check ratings 0 and 10, blank ratings, deletion, clearing, local download and reload. Use synthetic test entries only.

### After publishing

1. Confirm the two profiles return 200, appear in the live sitemap and have matching canonicals. Inspect the research and medication pages in Search Console after recrawl. An impression count of zero cannot verify exclusion. Check actual URL Inspection results before modifying a route.
2. In Vercel Web Analytics, verify custom events are available on the project plan and arrive in production. Filter by public guide path. Compare event counts to page views on the same paths and dates. Each milestone is counted once per guide mount. Avoid adding milestones together as unique readers.
3. After 28 complete days compare each guide with the preceding 28 days. Include clicks, impressions, CTR, position and device. Review query mix before attributing a CTR change to a title. Track the pipeline and both drug profiles together and separately to detect traffic shifting between them.
4. At 56 days review the guides that received impressions but no visits. Inspect near-page-one terms for missing answers. Prioritize better content and internal discovery for lower-ranked terms. At 90 days verify clinical sources again and review the most frequent unanswered reader needs before commissioning more pages.

### Public guide events

| Event | Interpretation |
| --- | --- |
| article_engaged | 45 cumulative seconds in a focused, visible tab within 30 seconds of user input. An attention estimate only. |
| article_50_percent, article_end_reached | At least 50% or 95% scroll progress through the article. A jump can count. |
| article_engaged_halfway | Both 45 active seconds and 50% progress on the same mounted guide, in either order. A jump can satisfy the depth condition. |
| guide_printable_click | First click on a diary or visit checklist link within a guide. The event omits which resource. It cannot confirm a download or print. |
| reference_click, related_guide_click | A link in the reference list or related guide section was followed. |
| directory_viewed | A guide directory page was visible. Use this as the denominator because search result URLs are also grouped under /search. |
| directory_guide_click | A directory guide link was activated, at most once per directory mount. The topic, destination and any search text are omitted. Compare with directory_viewed over the same period. |
| guide_shortcut_used | A reader followed a quick question link. The question and destination are omitted. |
| comparison_filtered | The medication table filter received input. No text, names or result counts are sent. |
| study_example_used | A reader activated a disclosure in the three-group placebo example. The question and open state are omitted. |
| comparison_used | A link in an article comparison table was activated. |
| guide_print_requested | The browser began a print operation. Completion is unknown. |
| outbound_citation_click | A link from a guide's text or source list to another site. Properties: `domain` and `guide`. Clicks can repeat. |
| ai_referral, search_referral | One per page load arriving from a known AI assistant or search engine. Property: `engine`. Google AI Overviews and AI Mode send a google.com referrer and count as search. Many AI apps send no referrer at all, so treat this as a minimum. |
| diary_download | A blank diary was sent to print or PDF, once per page load. Properties: `diary` and `channel` (ai, search or other). Completion is unknown. |
| checklist_used | The first checkbox change or print on the visit checklist, once per page load. Property: `channel`. Items are never sent. |
| guide_helpful, guide_unhelpful | Optional response to whether a guide answered the question. Report both counts with any percentage. |
| pipeline_filter_change, pipeline_candidate_expand | Filter type or expansion only. Selected values and candidate names are excluded. These interactions can repeat. |

Keep the Pain Toolkit, journal, symptom choices and notes outside analytics. Avoid using demo entries, names, searches or health information in event properties. Test download behavior locally. Do not infer use of a private tool from public page views.

### Interpreting single-page visits

After 28 full days, use event totals for the same guide path and date range.
Divide article_engaged_halfway by article_engaged to see how often active
readers also reached halfway. Divide guide_printable_click by guide page
views for clicks per view. Report the counts alongside each rate and omit
rates with zero denominators. Each new event fires at most once per guide mount.

If depth is low among active readers, check whether the opening answer already
meets their needs using guide feedback before moving content. If readers reach
halfway but rarely follow a relevant printable link, test its wording and placement.
Compare only guides offering a printable. These measures cannot identify which
visits bounced or establish that someone read or benefited from the guide.

### Measuring the editorial changes

Use the production deployment as day zero. Keep Search Console reports private.
For the homepage, pain scale, placebo, medication overview and treatment
pipeline, capture Web clicks, impressions, CTR and position for the 28 complete
days before the release. Annotate any other edits during that window.

After 28 complete days plus the reporting lag, compare the same URLs and repeat
after another 28 days. Check matching queries by device where volume allows.

- For the pain chart and placebo guide, check clicks at similar positions.
- For medications and the pipeline, check whether relevant queries enter
  the top 20. Check drug searches against dedicated guides as well.
  Count growth across both pages before concluding a switch helped.
- For diary and checklist links, use the printable and reading measures above.
  For the pipeline, check comparison and filter use. Keep patient entries and
  search text out of analytics.
- The [artwork pilot](hero-pilot.md) keeps its original assignment and dates.
  Both variants received the same copy changes. Annotate the deployment
  in the results and compare variants within the same time periods.

Record changes in search exposure alongside clicks. With several edits shipping
together, a change in CTR alone cannot establish which wording worked.
