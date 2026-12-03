import assert from "node:assert/strict";
import { NARRATIVE_EVENTS, TOTAL_EVENTS } from "../data/questions";
import { CAREER_TREES, DIMENSION_ORDER } from "../data/trees";
import { calculatePohonKarierResult } from "./scoring";

const GOLDEN_VECTOR = "BADBBDCADDBABCBDABDCBACBBCDCCBBDDBCDADACDCCAC";

assert.equal(TOTAL_EVENTS, 45, "Expected exactly 45 narrative events");
assert.equal(CAREER_TREES.length, 16, "Expected exactly 16 Career Trees");
assert.equal(DIMENSION_ORDER.length, 12, "Expected exactly 12 canonical dimensions");
assert.equal(GOLDEN_VECTOR.length, 45, "Golden vector must be 45 letters");

for (const event of NARRATIVE_EVENTS) {
  assert.equal(event.options.length, 4, `Event ${event.index} must have 4 options`);
  for (const opt of event.options) {
    assert.equal(opt.dims.length, 2, `Event ${event.index} ${opt.letter} must map 2 dims`);
  }
}

const result = calculatePohonKarierResult(GOLDEN_VECTOR, "test-user");
assert.equal(result.rawAnswers, GOLDEN_VECTOR);
assert.equal(result.primaryTreeId, "kenari");
assert.equal(result.parentClusterId, "akademisi");
assert.equal(result.ranking.length, 16);

const top4 = result.ranking.slice(0, 4).map((r) => `${r.treeId}:${r.percentage}`);
assert.deepEqual(top4, [
  "kenari:79",
  "trembesi:74",
  "bakau:73",
  "ketapang:70",
]);

console.log("GOLDEN_VECTOR_PASS:", top4.join(", "));
console.log("TOP_3_DIMS:", result.topDimensions.join(", "));
