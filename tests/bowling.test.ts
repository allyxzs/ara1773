
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO, scoreGame, validateRolls } from "../src/bowling.ts";
import { graficoSvg } from "../src/grafico.ts";

test("perfect game is 300", () => {
  assert.equal(scoreGame({ rolls: Array(12).fill(10) }).score, 300);
});
test("all spares 5 is 150", () => {
  assert.equal(scoreGame({ rolls: Array(21).fill(5) }).score, 150);
});
test("gutter game is 0", () => {
  assert.equal(scoreGame({ rolls: Array(20).fill(0) }).score, 0);
});
test("demo game scores 196 with 5 strikes", () => {
  const r = scoreGame(DEMO);
  assert.equal(r.score, 196);
  assert.equal(r.strikes, 5);
  assert.equal(r.spares, 4);
  assert.equal(r.frames.length, 10);
  assert.equal(r.frames[9].cumulative, 196);
});
test("lane adjustment follows the miss", () => {
  assert.match(scoreGame({ rolls: DEMO.rolls, miss: "left" }).adjustment, /left/);
  assert.match(scoreGame({ rolls: DEMO.rolls, miss: "right" }).adjustment, /right/);
});
test("validation rejects bad rolls", () => {
  assert.ok(validateRolls([11]));
  assert.equal(validateRolls([10, 9, 1]), null);
});
test("grafico is deterministic svg", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /<svg/);
});
