# Design decisions after the navigation update

December 13, 2026 · Baseline `a8f5d04`

**Start with a printable first-visit checklist.** A reader can already start preparing from the homepage. Finishing the task involves two long pages. Bring their existing lists together on one sheet, accessible from either page and search. Leave the full guides and clinical review process in place.

## How to judge future designs

Use these weights to compare proposals. They describe priorities for review, with no requirement to divide screen space by percentage.

- **50% patient companion.** Can someone in pain find the next useful action on a phone, understand the label and finish with a keyboard or on paper? Keep the warm background, plain verbs, large targets and quiet teal links.
- **30% medical journal.** Can a reader distinguish draft review status from medical sign-off and find dates, safety information and primary sources? Retain Newsreader headings, Source Sans 3 text and the existing reading width.
- **20% visual encyclopedia.** Does an original illustration explain a relationship that words alone make difficult? Keep a text equivalent and require clinical review of medical detail. On a checklist, use the space for writing.

Reject a proposal that hides urgent guidance, implies a diagnosis, weakens privacy or makes an essential action depend on a graphic. Apply the same tests with larger text, reduced motion and low glare.

## What a reader encounters

Local Next.js production build in Chromium, default text, reduced motion. Reviewed first-screen captures after font load at 390 × 844 and 1440 × 900. No horizontal document overflow across the 12 views. Values below are vertical distances in CSS pixels from the page top, rounded to the nearest pixel. They show where content appears in a normal scroll. They cannot tell us whether readers used shortcuts or abandoned a task.

| Task and route | Phone / desktop | Decision |
| --- | --- | --- |
| Start at `/` | Both show conditions, treatments and visit preparation. The illustration moves below the links on mobile. | Keep the three entry points and test the existing visit link before adding another homepage action. |
| Check safety on `/conditions/low-back-pain` | Review panel starts at 565 / 545. Urgent guidance starts at 875 / 749, just beyond the phone viewport. | Next safety test should assess time to find urgent guidance with enlarged text. Avoid adding controls ahead of it. |
| Compare options at `/treatments` | Coverage starts at 935 / 854. The comparison link starts at 3,755 / 2,862. | Test an earlier descriptive link to the existing comparison before building more tools. |
| Pack for `/what-is-pain-medicine/your-first-visit` | The list starts at 2,209 / 1,997. The link to Find Help appears at 3,966 / 3,380. | Offer the sheet close to the introduction, preserving review visibility. |
| Choose questions at `/find-help` | Questions start at 1,302 / 1,091 after four directory entries. | Give the questions a direct route to the same sheet. |
| Understand `/future-of-pain-medicine/pipeline` | Main content spans 15,851 / 13,688 pixels. The desktop section rail becomes a collapsed contents control. | Test finding an approval stage and explaining it before expanding the tracker. |

Printing the first-visit guide and Find Help in Chromium on US Letter with half-inch margins produced six and three pages respectively. A single sheet should include all four preparation items, all five questions and space for notes on both Letter and A4. Keep it usable without JavaScript through the browser print command. Avoid collecting names, symptoms, answers or checkbox events.

## Patterns worth borrowing

- [Mayo Clinic](https://www.mayoclinic.org/diseases-conditions/back-pain/diagnosis-treatment/drc-20369911) separates what to prepare from what to expect during the visit. Give those tasks distinct headings.
- [MedlinePlus](https://medlineplus.gov/talkingwithyourdoctor.html) encourages writing down concerns and offers patient handouts. Leave room for the patient's own question.
- [NICE](https://www.nice.org.uk/guidance/ng59/ifp/chapter/low-back-pain-and-sciatica-the-care-you-should-expect) puts questions alongside shared decisions. Keep questions open and avoid scoring a treatment or provider.
- [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/7936-lower-back-pain) returned HTTP 403. Its design remains unassessed.

## Feature order

Ranked by observed task friction, how much existing material can be reused and the review burden. This is a working priority order until usage data are available.

1. **Printable visit preparation.** Solves the split task above without new medical guidance.
2. **Treatment comparisons.** The comparison guide already has an evidence chart. Test its discoverability before adding a side-by-side view that could imply personalized advice.
3. **Guided educational pathways.** Test simple links based on reader goals across existing hubs. Avoid symptom triage.
4. **Illustrated glossary.** Pilot one frequently misunderstood concept with a text equivalent and a clinical accuracy check.
5. **Research and treatment tracker.** The pipeline already covers development stages. Establish an update owner and cadence before adding new tracking obligations.
6. **Interactive pain anatomy atlas.** Requires reviewed anatomy, an equivalent keyboard and text path, and testing for misinterpretation as a diagnostic tool.

## What would change the decision

- Compare the last complete 28 days against the preceding 28 by landing page and device. Use Search Console impressions, clicks, CTR and average position together. Check Vercel aggregate visits and referral paths where available. The connected Vercel team lacked project access, Search Console credentials were absent and PageSpeed Insights returned a quota error. Traffic, rankings and field performance remain unknown.
- Check mobile and desktop field data at the 75th percentile over 28 days. Aim for LCP ≤ 2.5 seconds, INP ≤ 200 ms and CLS ≤ 0.1. Record insufficient samples explicitly. Keep local rendering and automated accessibility results separate from field outcomes.
- Run a short moderated test with five people using fictional scenarios. Ask them to find urgent guidance, prepare a paper copy from home, and locate the comparison guide. Record first action, completion without help and barriers, including keyboard and magnification issues. Avoid personal health details. Any missed safety warning takes priority. If fewer than four can complete either remaining task unaided, improve its entry point before adding another feature.
