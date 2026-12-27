import fs from "node:fs";
import assert from "node:assert/strict";
const sampleRate = 48000,
  n = 720 * sampleRate;
const tracks = ["music", "ambience", "foley"];
const wav = tracks.map((name) => {
  const data = fs.readFileSync("public/" + name + ".wav");
  assert.equal(data.readUInt32LE(24), sampleRate);
  assert.equal(data.readUInt16LE(22), 1);
  assert.equal(data.readUInt16LE(34), 16);
  assert.equal(data.length, 44 + n * 2);
  return new Int16Array(data.buffer, data.byteOffset + 44, n);
});
const peak = [0, 0, 0, 0];
for (let i = 0; i < n; i++) {
  const a = wav[0][i],
    b = wav[1][i],
    c = wav[2][i];
  if (
    (i < 18 * sampleRate ||
      (i >= 403 * sampleRate && i < 516 * sampleRate) ||
      i >= 691 * sampleRate) &&
    a !== 0
  )
    throw Error("Music in silent region");
  peak[0] = Math.max(peak[0], Math.abs(a));
  peak[1] = Math.max(peak[1], Math.abs(b));
  peak[2] = Math.max(peak[2], Math.abs(c));
  peak[3] = Math.max(peak[3], Math.abs(a + b + c));
}
const db = peak.map((p) => 20 * Math.log10(p / 32768));
assert.ok(db.every((x) => Number.isFinite(x) && x <= -6));
console.log(
  [...tracks, "combined"]
    .map((name, i) => name + " " + db[i].toFixed(2) + " dBFS")
    .join(", "),
);
