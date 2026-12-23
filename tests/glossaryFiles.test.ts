import assert from "node:assert/strict";
import * as fs from "node:fs";
import test from "node:test";
import { outputs, parseGlossaryFile, readGlossary } from "../scripts/glossary";
import { termSlug } from "../src/lib/glossary";
import { isEditorialDate } from "../src/lib/reviewers";

test("the site copy and README index match the Markdown files", () => {
  for (const [file, text] of outputs())
    assert.equal(fs.readFileSync(file, "utf8"), text, `${file} is out of date: run npm run glossary`);
});

test("file names match the public anchors", () => {
  for (const { slug, term } of readGlossary()) assert.equal(slug, termSlug(term));
});

test("version histories count down to 1 with dates in order", () => {
  for (const { slug, history } of readGlossary()) {
    assert.deepEqual(history.map((row) => row.version), history.map((_, i) => history.length - i), slug);
    for (const [i, { date }] of history.entries()) {
      assert.ok(isEditorialDate(date), `${slug}: ${date}`);
      if (i) assert.ok(date <= history[i - 1].date, `${slug}: ${date} is out of order`);
    }
  }
});

test("a term without a source is rejected", () => {
  const file = "---\nterm: X\n---\n\n# X\n\nA term.\n\n## Sources\n\n## Version history\n\n| 1 | 2026-12-23 | First published. |\n";
  assert.throws(() => parseGlossaryFile("x", file), /glossary\/x\.md: needs at least one source/);
});
