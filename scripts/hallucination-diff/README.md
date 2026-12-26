# Quarterly AI answer check

AI tools can misstate an approval, drop a safety caution or quote an old trial
phase. This exports what our guides say so an editor can compare it with live
answers. Nothing here contacts an AI service; the comparison is manual.

1. Run `npm run snapshot:answers`. It prints what changed since last quarter.
2. Work through `snapshots/latest.md` in ChatGPT, Perplexity and Google.
3. When an engine is wrong, check our page first. If ours is unclear, tighten
   its `answerFirst` or `evidenceTable` entry. Never copy a fact from an AI answer.
4. Commit the snapshot as the baseline for next quarter.

The snapshot covers drug profiles, guides with structured blocks, the device
guides listed in `snapshot.ts`, the pipeline tracker and Observatory trials.
