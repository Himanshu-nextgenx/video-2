import fs from "node:fs";
import { execFileSync } from "node:child_process";
import clips from "../research/footage.json" with { type: "json" };
const dir = "node_modules/@remotion/compositor-win32-x64-msvc/";
fs.mkdirSync("public/footage", { recursive: true });
const rights = [];
for (const c of clips) {
  const path = "local-output/stock/" + c.id;
  const source = JSON.parse(fs.readFileSync(path + ".json"));
  if (+source.duration < c.start + c.length * c.rate) throw Error(path);
  const out = "public/footage/" + c.id + ".mp4";
  if (!fs.existsSync(out)) {
    execFileSync(dir + "ffmpeg.exe", [
      "-loglevel",
      "error",
      "-ss",
      String(c.start),
      "-itsscale",
      String(1 / c.rate),
      "-i",
      path + ".mp4",
      "-map",
      "0:v:0",
      "-an",
      "-map_metadata",
      "-1",
      "-r",
      "30",
      "-frames:v",
      String(c.length * 30),
      "-c:v",
      "libx264",
      "-threads",
      "3",
      "-crf",
      "16",
      "-preset",
      "veryfast",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      out,
    ]);
  }
  const info = JSON.parse(
    execFileSync(dir + "ffprobe.exe", [
      "-v",
      "error",
      "-show_entries",
      "stream=codec_type,width,height,nb_frames",
      "-of",
      "json",
      out,
    ]),
  );
  if (
    info.streams.length !== 1 ||
    info.streams[0].codec_type !== "video" ||
    +info.streams[0].nb_frames < c.length * 30
  )
    throw Error("Invalid " + out);
  rights.push({
    ...c,
    file: out,
    source: source.url,
    license: "https://www.pexels.com/license/",
    checked: "2026-12-26",
    ...info.streams[0],
  });
  console.log(c.id, c.length);
}
fs.writeFileSync("assets/footage.json", JSON.stringify(rights, null, 2));
