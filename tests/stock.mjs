import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
const run = promisify(execFile);
const root = "local-output/stock/";
fs.mkdirSync(root, { recursive: true });
const hd = process.argv.includes("--hd");
const ids = process.argv.slice(2).filter((x) => x !== "--hd");
async function fetchClip(arg) {
  const id = arg.replace("v", ""),
    file = root + id + ".mp4";
  if (!/^\d+$/.test(id)) throw Error(id);
  if (fs.existsSync(file)) return;
  const portrait = arg.includes("v");
  for (const fps of [25, 30, 24, 50, 60]) {
    const size = hd
      ? portrait
        ? "1080_1920"
        : "1920_1080"
      : portrait
        ? "720_1280"
        : "1280_720";
    const url =
      "https://videos.pexels.com/video-files/" +
      id +
      "/" +
      id +
      "-hd_" +
      size +
      "_" +
      fps +
      "fps.mp4";
    try {
      await run("curl.exe", [
        "-sfL",
        "--max-time",
        "90",
        url,
        "-o",
        file + ".part",
      ]);
      const { stdout } = await run(
        "node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe",
        [
          "-v",
          "error",
          "-show_entries",
          "stream=codec_type,width,height,duration",
          "-of",
          "json",
          file + ".part",
        ],
      );
      const track = JSON.parse(stdout).streams.find(
        (s) => s.codec_type === "video",
      );
      if (!track) continue;
      fs.renameSync(file + ".part", file);
      fs.writeFileSync(root + id + ".json", JSON.stringify({ url, ...track }));
      console.log(id, url, track.duration);
      return;
    } catch {}
  }
  console.log(id, "unavailable");
}
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (ids.length) await fetchClip(ids.shift());
  }),
);
