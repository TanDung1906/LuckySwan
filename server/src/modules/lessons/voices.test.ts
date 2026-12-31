import assert from "node:assert/strict";
import { test } from "node:test";
import { findPieces } from "./voices.js";

test("finds the pieces between the silences, also when the recording starts or ends with one", () => {
  const between = "Duration: 00:00:05.00, bitrate\nsilence_start: 1\nsilence_end: 2 | silence_duration: 1\nsilence_start: 3\nsilence_end: 4 | silence_duration: 1";
  assert.deepEqual(findPieces(between), [{ from: 0, to: 1 }, { from: 2, to: 3 }, { from: 4, to: 5 }]);
  const around = "Duration: 00:00:05.00, bitrate\nsilence_start: -0.01\nsilence_end: 1 | silence_duration: 1\nsilence_start: 4\nsilence_end: 5 | silence_duration: 1";
  assert.deepEqual(findPieces(around), [{ from: 1, to: 4 }]);
});
