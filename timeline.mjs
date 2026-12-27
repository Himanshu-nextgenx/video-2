import fs from "node:fs";
const lines = fs.readFileSync("script.md", "utf8").split(/\r?\n/);
const frames = (s) => {
  const [m, t] = s.split(":").map(Number);
  return (60 * m + t) * 30;
};
const beats = [],
  markers = [];
for (const line of lines) {
  const match = line.match(/^(\d\.\d\d) · (\d\d:\d\d)–(\d\d:\d\d)/);
  if (!match) continue;
  const [, id, start, end] = match;
  const [, title, actions, label, sound] = line.split("\t");
  const startFrame = frames(start),
    endFrame = frames(end);
  const cueFrames = actions.split(" · ").map((action) => {
    const [, time, note] = action.match(/^\+([\d.]+)s (.+)$/);
    const frame = Math.round(startFrame + Number(time) * 30);
    markers.push({ id, frame, note });
    return frame;
  });
  beats.push({ id, title, startFrame, endFrame, cueFrames, label, sound });
}
for (const [name, data] of Object.entries({ beats, "cue-markers": markers }))
  fs.writeFileSync("edit/" + name + ".json", JSON.stringify(data, null, 2));
console.log(beats.length, markers.length);
