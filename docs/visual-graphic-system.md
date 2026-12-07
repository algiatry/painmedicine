# Medical Graphic & Theme Specification

## Surfaces, typography, and contrast

Use the journal plate on the article surface. In light mode it sits on warm paper. Dark mode and Low glare use the same semantic figure tokens against their remapped surfaces. Social cards use the light palette, an editorial rule, the site mark, and an optional article emblem.

Use Source Sans 3 for figure labels and legends, Newsreader for article headings, and JetBrains Mono only where monospaced technical values help. Keep the article measure near 65 characters. Use the editorial spacing and radius tokens rather than adding a figure-specific spacing scale.

| Context | Light accent | Dark accent | Required visible cue |
| --- | --- | --- | --- |
| Nociceptive | `#744422` | `#e4bc91` | Tissue-signal glyph and mechanism name |
| Neuropathic | `#344d75` | `#b8ceef` | Nerve glyph and mechanism name |
| Nociplastic | `#574168` | `#d8bde5` | Signal-ripple glyph and mechanism name |
| Interventional | `#155450` | `#a0d9ce` | Procedure name and distinct procedure glyph |
| Pipeline research | `#414e60` | `#c9d2df` | Numbered phase and trial label |
| Pipeline FDA approval | `#155450` | `#a0d9ce` | Document glyph and explicit indication-specific approval label |

On the figure surface, target 7:1 for normal text and clinical accents. WCAG AA requires at least 4.5:1 for normal text and 3:1 for meaningful graphics. Color carries no unique information, including under color-vision deficiencies and Windows forced colors. Check grayscale and forced colors when adding a new encoding. Keep caution and reviewer states on their existing editorial tokens.

## Vector plates and image slots

- Use `MedicalFigure` with an intrinsic SVG `viewBox`, title and description, visible clinical caption, and direct links to source material or the article references. Use the description to convey the interpretation and add an HTML transcript for diagrams with several stages or labels. Keep essential warnings and eligibility limitations visible in normal article text.
- Use a 300-unit plate for vertically stacked article diagrams. Start with a 1.75 CSS-pixel stroke, non-scaling round caps and joins, 19-unit labels and 17-unit detail text. Use the stylesheet and inherited site font. Check actual text bounds at 320 px as well as desktop and offer the HTML transcript for readers who need larger text. Embedded glyphs inherit color. Use semantic HTML for comparison tables or charts that need detailed values.
- Provide a useful alternative description for every meaningful image. Mark decorative images and glyphs explicitly. For raster exceptions use the optimized image branch with intrinsic dimensions, responsive sizes, and lazy loading below the fold. Verify the page at 320 px with keyboard navigation and Larger text. Avoid fixed-height image crops that could clip medical annotations.
- Keep assets original or document the license and attribution. Use descriptive kebab-case filenames for standalone assets. Favor diagrams and clinical reference art. Use original artwork or an appropriate licensed clinical image when a raster genuinely helps explain a concept.
- Keep dynamic evidence in tracker data. The stage diagram explains how to read trial and approval labels. Candidate stages, indications, and dated source links belong in the tracker. Use explicit sources for any future diagram that visualizes candidate-level status.
- Render social previews through the shared 1200 × 630 template. Check titles, excerpts, and optional emblems for legibility together and supply descriptive metadata alt text. The generated PNG is a platform format exception to the article SVG preference.
