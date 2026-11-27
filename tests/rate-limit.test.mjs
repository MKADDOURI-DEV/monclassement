import test from "node:test";
import assert from "node:assert/strict";
import { allowHit, clientIp, resetRateLimit } from "@/lib/rate-limit.server";

test("allows 60 calls per 5 minutes per client, then refuses", () => {
  resetRateLimit();
  const t0 = 1_000_000;
  for (let i = 0; i < 60; i += 1) assert.equal(allowHit("availability:1.2.3.4", t0 + i), true);
  assert.equal(allowHit("availability:1.2.3.4", t0 + 61), false);
  assert.equal(allowHit("availability:5.6.7.8", t0 + 61), true, "other clients are not affected");
  assert.equal(allowHit("availability:1.2.3.4", t0 + 5 * 60 * 1000 + 100), true, "window slides");
});

test("reads the client IP from proxy headers", () => {
  assert.equal(clientIp(new Request("http://x", { headers: { "x-forwarded-for": "9.9.9.9, 10.0.0.1" } })), "9.9.9.9");
  assert.equal(clientIp(new Request("http://x", { headers: { "x-real-ip": "8.8.8.8" } })), "8.8.8.8");
  assert.equal(clientIp(undefined), "unknown");
});
