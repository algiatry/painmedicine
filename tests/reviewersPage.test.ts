import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { LAUNCH_SET } from "../src/lib/launchSet";
import { REVIEWERS } from "../src/lib/reviewers";
import { buildSearchIndex } from "../src/lib/search";
import { SUPPORT_LINKS } from "../src/lib/site";

// SITE reads the environment once at import, so render each state in its own process.
function render(email: string): string {
  const script = `
    import { createElement } from "react";
    import { renderToStaticMarkup } from "react-dom/server";
    import page from "./src/app/reviewers/page.tsx";
    process.stdout.write(renderToStaticMarkup(createElement(page.default ?? page)));`;
  return execFileSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", script], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    env: { ...process.env, EDITORIAL_EMAIL: email },
    encoding: "utf8",
  });
}

test("/reviewers explains the role with and without an editorial inbox", () => {
  const unset = render("");
  const set = render("inbox@example.com");
  for (const html of [unset, set]) {
    assert.ok(html.includes('id="review-status"') && html.includes('id="review-coverage"'));
    assert.ok(html.indexOf('id="join"') < html.indexOf('id="standard-heading"'), "Join precedes the checklist");
    for (const path of LAUNCH_SET) assert.ok(html.includes(`href="/${path}"`), path);
    assert.ok(html.includes("30 to 60 minutes"));
  }
  assert.ok(!unset.includes("mailto:"));
  assert.ok(unset.includes("Applications are not open yet"));
  assert.ok(set.includes('href="mailto:inbox@example.com"'));
  assert.ok(!set.includes("Applications are not open yet"));
});

test("public labels do not claim an editorial board while there are no reviewers", { skip: REVIEWERS.length > 0 }, () => {
  assert.equal(SUPPORT_LINKS.find((l) => l.href === "/reviewers")?.label, "Medical review");
  assert.equal(buildSearchIndex().find((e) => e.href === "/reviewers")?.title, "Medical review");
  assert.doesNotMatch(render(""), /editorial board/i);
});
