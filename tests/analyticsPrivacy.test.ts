import { test } from "node:test";
import assert from "node:assert/strict";
import { analyticsUrl } from "../src/lib/analyticsPrivacy";

const home = "https://painmedicine.com/";

test("toolkit analytics are suppressed on arrival and departure", () => {
  assert.equal(analyticsUrl("/pain-toolkit", home), null);
  assert.equal(analyticsUrl(home + "pain-toolkit/?q=test#fragment", home), null);
  assert.equal(analyticsUrl("/about", home + "pain-toolkit"), null);
});

test("site search still strips queries and ordinary pages retain their URL", () => {
  assert.equal(analyticsUrl("/search?q=test#results", home), home + "search");
  assert.equal(analyticsUrl("/search/results/migraine?q=migraine", home), home + "search");
  assert.equal(analyticsUrl(home + "about", home), home + "about");
});

test("situation navigation is excluded in either direction", () => {
  const path = "/pain-relief-by-situation";
  assert.equal(analyticsUrl(path, home), null);
  assert.equal(analyticsUrl(path + "/?q=test#fragment", home), null);
  assert.equal(analyticsUrl("/conditions", home + path.slice(1)), null);
});

test("pain relief today is excluded in either direction", () => {
  const path = "/pain-relief-today";
  assert.equal(analyticsUrl(path, home), null);
  assert.equal(analyticsUrl(path + "/?q=test#fragment", home), null);
  assert.equal(analyticsUrl("/conditions", home + path.slice(1)), null);
});
