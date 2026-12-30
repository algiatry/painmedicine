import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import nextConfig from "../next.config";
import sitemap from "../src/app/sitemap";
import { RETIRED_HUBS } from "../src/lib/redirects";

const paths = new Set(sitemap().map(({ url }) => new URL(url).pathname));

test("retired hubs send a single 301 to an indexable page", async () => {
  const served = await nextConfig.redirects!();
  const sources = new Set<string>(RETIRED_HUBS.map(hub => hub.source));
  for (const { source, destination } of RETIRED_HUBS) {
    assert.deepEqual(served.find(rule => rule.source === source), { source, destination, statusCode: 301 });
    assert.ok(paths.has(destination), destination);
    assert.ok(!sources.has(destination), `${source} starts a redirect chain`);
    assert.ok(!paths.has(source), `${source} is still in the sitemap`);
  }
});

test("no source file links to a retired hub", () => {
  // The analytics exclusion keeps the old path private for cached pages.
  const allowed = new Set(["src/lib/redirects.ts", "src/lib/analyticsPrivacy.ts"]);
  for (const entry of readdirSync("src", { recursive: true, withFileTypes: true })) {
    const file = join(entry.parentPath, entry.name).replaceAll("\\", "/");
    if (!entry.isFile() || !/\.tsx?$/.test(file) || allowed.has(file) || file.startsWith("src/generated")) continue;
    const source = readFileSync(file, "utf8");
    for (const hub of RETIRED_HUBS) assert.ok(!new RegExp(`["'\`(]${hub.source}["'\`#?/)]`).test(source), `${file} links to ${hub.source}`);
  }
});
