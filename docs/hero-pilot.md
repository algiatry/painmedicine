# Homepage artwork pilot

The 45-day production window is [2026-12-17 00:40 UTC, 2027-01-31 00:40 UTC).
New homepage loads outside it use Signal and report the ordinary homepage path.
The browser clock controls eligibility. Redeploying does not move the window.

Signal and Synapse share the same copy, links, controls and image download.
Assignment is a fair random draw per tab with session storage, falling back to
a fresh draw per document if storage is blocked. A reader can see both over
time. Do not interpret the split as randomized unique patients.

## Measure

Use **Vercel → painmedicine → Web Analytics → Production → Pages**, filtering
to painmedicine.com. Select each page label separately, with other filters
cleared. The labels are analytics-only. The real route, canonical and sitemap
entry stay at /. Routes groups both variants together.

| Homepage page label | Artwork |
| --- | --- |
| /home/signal | A |
| /home/synapse | B |

Keep the reports private. Capture the date range and timezone, visitors, page
views and Vercel bounce rate for each group. Include bounce and session counts
only if actually available. Save no referrers or individual paths. Check the
labels early. If they are missing, combined, or the filtered bounce rate is
unavailable, flag the measurement gap before interpreting results.

Hobby has a one-month reporting window. Use UTC day boundaries for two
non-overlapping captures, Dec 17–Jan 7 inclusive and Jan 8–Jan 31 inclusive.
Allow time after the cutoff for reporting. Only pilot views carry these labels.
If constrained to a different dashboard timezone, document equivalent
non-overlapping ranges covering the window.

## Interpret

Compare the two bounce rates in percentage points, with lower as the
directional preference. Show each period separately unless the correct
denominators and bounce counts are available for pooling. Never average
percentages, substitute page views for sessions or add unique visitors across
periods. Small samples, repeat visits, blocked analytics and excluded private
pages can distort results. An on-page search or dialog may still count as a
bounce. This cannot measure clinical benefit or exact clicks. Do not change
the default automatically based on observed rates.

For early rollback, revert the pilot PR. After closeout remove assignment,
the temporary page labels and the unused half of the artwork in a follow-up.
