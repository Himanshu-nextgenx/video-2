import assert from "node:assert/strict";
import fs from "node:fs";
import beats from "../edit/beats.json" with { type: "json" };
import markers from "../edit/cue-markers.json" with { type: "json" };
import links from "../research/links.json" with { type: "json" };
assert.equal(beats.length, 64);
assert.equal(markers.length, 266);
let cursor = 0;
for (const b of beats) {
  assert.equal(b.startFrame, cursor);
  assert.equal(b.cueFrames[0], cursor);
  assert.deepEqual(
    b.cueFrames,
    markers.filter((m) => m.id === b.id).map((m) => m.frame),
  );
  b.cueFrames.forEach((x, i) =>
    assert(
      Number.isInteger(x) && x < b.endFrame && (!i || x > b.cueFrames[i - 1]),
    ),
  );
  cursor = b.endFrame;
}
assert.equal(cursor, 21600);
assert.deepEqual(
  beats.filter((b) => b.id.endsWith(".01")).map((b) => b.startFrame / 30),
  [0, 68, 167, 244, 323, 403, 516, 620],
);
for (const k of "ABCDEFGHIJK")
  assert.equal(new URL(links[k]).protocol, "https:");
assert.equal(Math.round(((12 - 2) * 916) / 10), 916);
assert.deepEqual(
  [23, 25].map((x) => Math.cbrt((x * 1e6) / 19300).toFixed(1)),
  ["10.6", "10.9"],
);
for (const key of ["music", "ambience", "foley"]) {
  const p = "public/" + key + ".wav";
  if (fs.existsSync(p)) assert.equal(fs.statSync(p).size, 44 + cursor * 3200);
}
console.log("64 scenes / 266 cues / 21,600 frames");

const clips = JSON.parse(fs.readFileSync("assets/footage.json"));
let last = 0;
for (const c of clips) {
  assert.ok(c.from >= last);
  assert.ok(c.length >= 3 && c.length <= 8);
  assert.ok(fs.statSync(c.file).size > 2048);
  assert.ok(Number(c.nb_frames) >= c.length * 30);
  assert.equal(new URL(c.page).hostname, "www.pexels.com");
  assert.ok(c.license);
  last = c.from + c.length;
}
for (let i = 0; i < 25; i++)
  assert.equal(
    clips.filter((c) => i >= c.from && i < c.from + c.length).length,
    i < 3 || (i >= 12 && i < 18) ? 0 : 1,
  );
for (const file of ["archer.jpg", "urbana.jpg"])
  assert.ok(fs.statSync("public/" + file).size > 1024);
console.log(
  clips.length,
  "licensed cutaways,",
  clips.reduce((n, c) => n + c.length, 0),
  "seconds",
);
