import assert from "node:assert/strict";
import { test } from "node:test";
import { citationProps, classifyReferral } from "../src/lib/referral";

const page = "https://painmedicine.com/treatments/suzetrigine";

test("AI assistants, search engines and everything else are separate channels", () => {
  const cases: [string, string, string][] = [
    ["https://chatgpt.com/", "ai", "ChatGPT"],
    ["https://www.perplexity.ai/search", "ai", "Perplexity"],
    ["https://gemini.google.com/", "ai", "Gemini"],
    ["https://www.google.com/", "search", "Google"],
    ["https://www.google.co.uk/", "search", "Google"],
    ["https://www.bing.com/", "search", "Bing"],
  ];
  for (const [referrer, channel, engine] of cases) {
    assert.deepEqual(classifyReferral(referrer, page), { channel, engine }, referrer);
  }
  for (const referrer of ["", "https://painmedicine.com/", "https://mail.google.com/", "https://notchatgpt.com/", "https://google.evil.example/"]) {
    assert.deepEqual(classifyReferral(referrer, page), { channel: "other" }, referrer);
  }
  assert.deepEqual(classifyReferral("", page + "?utm_source=chatgpt.com"), { channel: "ai", engine: "ChatGPT" });
});

test("citation clicks send a domain and guide, never the address", () => {
  const send = (href: string) => citationProps(href, "https://painmedicine.com", "/treatments/suzetrigine");
  assert.deepEqual(send("https://www.fda.gov/news?x=1#y"), { domain: "fda.gov", guide: "treatments/suzetrigine" });
  for (const href of ["https://painmedicine.com/about", "tel:988", "mailto:a@example.com", ""]) assert.equal(send(href), null, href);
});
