import assert from "node:assert/strict";
import { test } from "node:test";
import { assignArtwork, inPilot, pilotStart, pilotEnd } from "../src/lib/heroPilot";
import { analyticsUrl } from "../src/lib/analyticsPrivacy";

const origin = "https://painmedicine.com";

test("45 days on production only, with an exclusive cutoff across deployments", () => {
  assert.equal(pilotEnd - pilotStart, 45 * 24 * 3600 * 1000);
  assert.equal(new Date(pilotEnd).toISOString(), "2027-01-31T00:40:00.000Z");
  assert.equal(inPilot(origin, pilotStart - 1), false);
  assert.equal(inPilot(origin, pilotStart), true);
  assert.equal(inPilot(origin, pilotEnd - 1), true);
  assert.equal(inPilot(origin, pilotEnd), false);
  assert.equal(inPilot("https://preview.vercel.app", pilotStart), false);
});

test("split at 50% and reuse only recognized artwork names", () => {
  for (const draw of [0, 0.49999, 0.5, 0.99999]) {
    let saved = "invalid";
    const storage = {
      getItem: () => saved,
      setItem: (_key: string, value: string) => { saved = value; },
    };
    const expected = draw < 0.5 ? "signal" : "synapse";
    assert.equal(assignArtwork(storage, () => draw), expected);
    assert.equal(saved, expected);
    assert.equal(assignArtwork(storage, () => assert.fail("already assigned")), expected);
  }
});

test("label only real homepage views and discard search and fragment data", () => {
  const home = origin + "/?q=private#private";
  for (const variant of ["signal", "synapse"] as const) {
    assert.equal(analyticsUrl(home, home, () => variant), origin + "/home/" + variant);
  }
  assert.equal(analyticsUrl(home, home, () => null), origin + "/");
  const unexpected = () => assert.fail("must not assign a cohort");
  assert.equal(analyticsUrl("/about", home, unexpected), "/about");
  assert.equal(analyticsUrl("/", origin + "/about", unexpected), "/");
  assert.equal(analyticsUrl("/search?q=private", home, unexpected), origin + "/search");
  assert.equal(analyticsUrl("/", origin + "/pain-toolkit", unexpected), null);
});
