import assert from "node:assert/strict";
import test from "node:test";
import { fetchEntries, takeEntries } from "../src/lib/searchEntries";

test("search shares its initial request and releases failed entries for retry", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => Response.json([]));
  request.mock.mockImplementationOnce(async () => new Response(null, { status: 503 }));
  const early = fetchEntries();
  assert.equal(takeEntries(), early);
  await assert.rejects(early, /503/);
  const retry = takeEntries();
  assert.deepEqual(await retry, []);
  assert.deepEqual(request.mock.calls.map(call => call.arguments), [
    ["/search-index.json"], ["/search-index.json"],
  ]);
});
