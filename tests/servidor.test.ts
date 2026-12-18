
import { test } from "node:test";
import assert from "node:assert/strict";
import { handle } from "../src/servidor.ts";

test("health", () => {
  const r = handle("GET", "/api/health", "");
  assert.equal(r.status, 200);
  assert.match(r.body, /"porta":17730/);
});
test("demo api", () => {
  assert.match(handle("GET", "/api/demo", "").body, /"score":196/);
});
test("score api and validation", () => {
  assert.match(handle("POST", "/api/score", JSON.stringify({ rolls: Array(12).fill(10) })).body, /"score":300/);
  assert.equal(handle("POST", "/api/score", JSON.stringify({ rolls: [99] })).status, 400);
});
