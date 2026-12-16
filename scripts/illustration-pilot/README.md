# D39 clinician validation

Run `npm run review:illustrations` from the repository root. It rebuilds the source figures in memory and writes a standalone HTML viewer and three Markdown worksheets to `reports/review/illustrations/<viewer SHA-256>/`. The directory is ignored by Git. The public application does not import the pilot.

Open `pilot.html` locally in a browser with JavaScript enabled. No server or sign-in is needed. Guide and reference links open the public website. Use the topic buttons to switch figures. Use Tab and the arrow keys to select markers. Escape resets zoom and pauses playback. The text view and original diagram are below the viewer.

## Review process

1. Keep the viewer and blank worksheets together. Supply the corresponding regular article packets separately using the existing review process.
2. Have a qualified clinician check each AI-generated image, marker, explanation and text alternative against the original diagram, article and primary references. Check all pathway steps and any misleading visual implications. Keep corrections with the worksheet for that viewer revision.
3. Keep signed or annotated returns outside the repository. Regenerating a viewer leaves existing worksheets in that revision directory intact. Use a fresh revision for changed artwork or copy and request another review.
4. These worksheets do not authorize publication. Never pass them to `review:apply`. Guide attestation, reviewer verification and publication remain separate. No approval is inferred from the source guide or from a successful build.

The source figures are matched by guide slug and exact diagram title. If either changes, verify the new match and check the draft annotations before updating the mapping.
