import fs from "node:fs";
import beats from "./edit/beats.json" with { type: "json" };
const rate = 48000,
  length = beats.at(-1).endFrame * 1600;
const tau = Math.PI * 2;
let seed = 74;
const noise = () =>
  2 * ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) - 1;
const clamp = (x) => Math.min(1, Math.max(0, x));
const tracks = ["music", "ambience", "foley"];
const events = [];
function add(b, n, f, hiss = 0.3, decay = 15, delta = 0) {
  events.push({ start: b.cueFrames[n] * 1600 + delta, f, hiss, decay });
}
for (const b of beats) {
  const s = b.sound.toLowerCase();
  if (s.includes("zip"))
    for (let i = 0; i < 33; i++)
      add(
        b,
        b.id === "8.05" ? 2 : b.id === "2.02" ? 3 : 0,
        800 + 14 * i,
        0.8,
        120,
        i * 810,
      );
  if (s.includes("footsteps"))
    for (let j = 0; j < 5; j++) add(b, 1, 88, 0.32, 13, j * 23800);
  if (s.includes("clock"))
    for (let j = 0; j < 6; j++) add(b, 0, 820, 0.46, 94, j * 48000);
  if (s.includes("bicycle"))
    for (let j = 0; j < 22; j++)
      add(b, 1, 1310 + 50 * (j % 3), 0.72, 92, j * 3950);
  if (s.includes("drawer") || s.includes("shutter"))
    for (let j = 0; j < 12; j++)
      add(b, b.id === "3.05" ? 3 : 0, 169, 0.7, 32, j * 3800);
  if (b.id === "5.06") add(b, 1, 1820, 0.1, 18);
  if (b.id === "4.06") add(b, 3, 83, 0.23, 10, 64000);
  if (b.id === "7.05")
    for (let j = 0; j < 36; j++) add(b, 3, 281, 0.31, 78, j * 1320);
  if (b.id === "8.01") {
    add(b, 1, 137, 0.01, 3);
    add(b, 2, 108, 0.01, 3);
  }

  if (b.id === "1.03") {
    add(b, 0, 1250, 0.053, 3);
    add(b, 1, 1490, 0.02, 4, 24000);
    continue;
  }
  if (b.id === "1.01") {
    for (let j = 0; j < 6; j++) add(b, 0, 87, 0.43, 18, 3 * rate + 3000 + 21800 * j);
    add(b, 2, 1070, 0.06, 5, 2 * rate);
    add(b, 2, 1380, 0.1, 10, 2 * rate + 4 * 1600);
    continue;
  }
  if (b.id === "1.02") {
    add(b, 1, 160, 0.96, 7);
    add(b, 3, 480, 0.24, 36, 46 * 1600);
    continue;
  }
  if (b.id === "1.04") {
    add(b, 0, 185, 0.95, 5, -3 * rate);
    continue;
  }
  if (b.id === "8.07") {
    add(b, 0, 110, 0.92, 9);
    continue;
  }
  if (
    /paper|receipt|zip|page|pencil|fabric|cloth|velvet|pen|scrape|sleeve/.test(
      s,
    )
  )
    add(b, 1, 170, 0.94, 6);
  if (/chime|metal|bell|hoop/.test(s)) add(b, 2, 1070, 0.06, 5);
  if (/click|clasp|latch|lock|tap|tick|contact|beep/.test(s))
    add(
      b,
      b.id === "1.06" ? 1 : b.cueFrames.length - 1,
      s.includes("beep") ? 930 : 430,
      0.2,
      s.includes("beep") ? 13 : 34,
    );
  if (b.id === "5.07") add(b, 1, 930, 0.06, 8);
  if (b.id === "6.06")
    for (let i = 3; i < 90; i += 6) add(b, 1, 310, 0.45, 52, i * 1600);
  if (b.id === "7.04")
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 5; i++)
        add(b, j, 340 + i * 34, 0.28, 40, (12 + i * 6) * 1600);
  if (b.id === "7.05") add(b, 3, 128, 0.5, 4);
  if (b.id === "7.02") {
    add(b, 0, 147);
    add(b, 1, 220);
  }
}
const bed = [
  [18, 167],
  [167, 244],
  [270, 323],
  [323, 403],
  [566, 604],
  [620, 691],
];
const hz = [146.83, 220, 293.66, 329.63, 261.63, 196, 246.94, 220];
function write(track) {
  const data = Buffer.alloc(44 + length * 2);
  data.write("RIFF");
  data.writeUInt32LE(data.length - 8, 4);
  data.write("WAVEfmt ", 8);
  for (const [offset, value] of [
    [16, 16],
    [24, rate],
    [28, 2 * rate],
    [40, length * 2],
  ])
    data.writeUInt32LE(value, offset);
  for (const [offset, value] of [
    [20, 1],
    [22, 1],
    [32, 2],
    [34, 16],
  ])
    data.writeUInt16LE(value, offset);
  data.write("data", 36);
  const put = (i, x) =>
    data.writeInt16LE(
      Math.round(32767 * Math.max(-0.15, Math.min(0.15, x))),
      44 + i * 2,
    );
  if (track === "foley") {
    for (const { start, f, hiss, decay } of events) {
      for (let j = 0; j < (rate * 8) / decay && j + start < length; j++) {
        const t = j / rate,
          p = t * tau * f;
        put(
          start + j,
          data.readInt16LE(44 + 2 * (start + j)) / 32767 +
            0.084 *
              clamp(t * 700) *
              Math.exp(-t * decay) *
              (hiss * noise() +
                (1 - hiss) * (Math.sin(p) + 0.31 * Math.sin(2.41 * p))),
        );
      }
    }
  } else if (track === "ambience") {
    let wind = 0;
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      wind = 0.981 * wind + 0.019 * noise();
      put(
        i,
        clamp(t * 3) *
          clamp((720 - t) / 4) *
          (wind *
            ((t >= 3 && t < 6) || (t > 68 && t < 72) || (t > 167 && t < 323)
              ? 0.102
              : 0.038 + 0.052 * clamp(t - 18) * clamp(28 - t)) +
            0.0016 * Math.sin(tau * 49 * t) +
            (t < 120 || t > 646 ? 0.002 : 0) *
              Math.sin(tau * 91 * t) *
              (1 + Math.sin(t * 5) * 0.45)),
      );
    }
  } else {
    for (const [a, z] of bed)
      for (let start = a, k = 0; start < z; start += 3, k++) {
        const f = hz[k % 8];
        for (let j = 0; j < rate * Math.min(6, z - start); j++) {
          const i = start * rate + j,
            t = j / rate,
            x = i / rate;
          if ((x >= 100 && x < 109) || (x >= 180 && x < 190)) continue;
          const gain =
            0.021 *
            clamp(Math.abs(x - 100) / 0.5) *
            clamp(Math.abs(x - 109) / 0.5) *
            clamp(Math.abs(x - 180) / 0.5) *
            clamp(Math.abs(x - 190) / 0.5) *
            Math.sin((Math.PI * t) / 6) ** 2 *
            clamp((z - x) / 4) *
            ((x > 121 && x < 142) || (x > 28 && x < 43) ? 0.708 : 1);
          const p = tau * t * f + 0.044 * Math.sin(29 * t);
          put(
            i,
            data.readInt16LE(44 + i * 2) / 32767 +
              gain *
                (Math.sin(p) +
                  0.23 * Math.sin(2 * p) +
                  0.4 * Math.sin(0.5 * p) +
                  0.19 * Math.sin(p * 1.003) +
                  0.105 * Math.sin(3 * p) +
                  0.07 * Math.sin(4 * p) +
                  0.04 * Math.sin(5 * p) +
                  0.14 * Math.sin(p * 1.5)),
          );
        }
      }
  }
  fs.writeFileSync("public/" + track + ".wav", data);
}
if (!process.argv.includes("--check")) {
  fs.mkdirSync("public", { recursive: true });
  for (const track of tracks)
    if (
      !process.argv.includes("--if-missing") ||
      !fs.existsSync("public/" + track + ".wav")
    )
      write(track);
} else if (events.some((e) => !Number.isInteger(e.start) || e.start >= length))
  throw Error("Bad sound cue");
console.log(events.length, "effects", length, "samples per stem");
