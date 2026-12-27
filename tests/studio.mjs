import { chromium } from "playwright-core";
import beats from "../edit/beats.json" with { type: "json" };
import fs from "node:fs";
fs.mkdirSync("local-output", { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 920 },
  });
  page.on("pageerror", (e) => console.error(e.message.slice(0, 300)));
  page.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 510));
  });
  await page.goto("http://localhost:3137/Gold");
  await page.waitForSelector("[data-film-frame]");
  await page.waitForFunction(
    () =>
      document.querySelectorAll("audio").length === 3 &&
      Array.from(document.querySelectorAll("audio")).every(
        (a) => a.duration === 720,
      ),
  );
  const canvas = page.locator("[data-film-frame]");
  const box = await canvas.boundingBox();
  const report = [];
  const { default: mediaCuts } = await import("../assets/footage.json", {
    with: { type: "json" },
  });
  const waitForFootage = async (f) => {
    const clip = mediaCuts.find(
      (c) => f >= 30 * c.from && f < 30 * (c.from + c.length),
    );
    if (!clip) return;
    await page.waitForFunction(
      ({ id, pos }) => {
        const video = document.querySelector('[data-clip="' + id + '"] video');
        return (
          video &&
          !video.seeking &&
          video.readyState >= 2 &&
          video.muted &&
          !video.error &&
          Math.abs(video.currentTime - pos) < 0.17
        );
      },
      { id: clip.id, pos: f / 30 - clip.from },
      { timeout: 30000 },
    );
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(true)),
          ),
        ),
    );
  };
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const sound = await page
    .locator("audio")
    .evaluateAll((els) => els.map((a) => [a.src, a.duration]));
  console.log("Audio", sound);

  if (process.argv.includes("--clips") || process.argv.includes("--focus")) {
    const { default: clips } = await import("../assets/footage.json", {
      with: { type: "json" },
    });
    for (const clip of process.argv.includes("--focus") ? [] : clips) {
      const pixels = [];
      for (const pos of [0.26, clip.length - 0.36]) {
        const f = Math.round(30 * (clip.from + pos));
        await page.evaluate((f) => window.remotion_setFrame(f, "Gold", 1), f);
        await page.waitForFunction(
          ({ id, pos }) => {
            const el = document.querySelector('[data-clip="' + id + '"] video');
            return (
              el &&
              el.readyState >= 2 &&
              !el.seeking &&
              !el.error &&
              Math.abs(el.currentTime - pos) < 0.17
            );
          },
          { id: clip.id, pos },
          { timeout: 15000 },
        );
        const state = await page.evaluate((id) => {
          const el = document.querySelector('[data-clip="' + id + '"] video');
          const c = document.createElement("canvas");
          c.width = 80;
          c.height = 45;
          const g = c.getContext("2d");
          g.drawImage(el, 0, 0, 80, 45);
          return {
            muted: el.muted,
            time: el.currentTime,
            pixels: Array.from(g.getImageData(0, 0, 80, 45).data),
          };
        }, clip.id);
        if (!state.muted) throw Error("Clip not muted " + clip.id);
        pixels.push(state.pixels);
      }
      const difference =
        pixels[0].reduce((sum, x, i) => sum + Math.abs(x - pixels[1][i]), 0) /
        pixels[0].length;
      if (difference < 0.05) throw Error("No motion " + clip.id);
      console.log("Verified", clip.id, difference.toFixed(2));
      report.push({ id: clip.id, difference });
      await page.screenshot({
        clip: box,
        path: "local-output/clip-" + clip.id + ".jpg",
      });
    }
    for (const f of [1, 86, 10845, 19900, 108, 210, 311, 419]) {
      await page.evaluate((f) => window.remotion_setFrame(f, "Gold", 1), f);
      await page.waitForFunction(
        (f) =>
          document.querySelector("[data-film-frame]")?.dataset.filmFrame ===
          String(f),
        f,
      );
      await waitForFootage(f);
      await page.waitForTimeout(450);
      await page.screenshot({
        clip: box,
        path: "local-output/frame-" + f + ".jpg",
      });
    }
  } else
    for (const b of beats) {
      const frames =
        process.argv.includes("--all") || process.argv.includes("--stock-cues")
          ? b.cueFrames.map((c, i) =>
              Math.min(c + 32, (b.cueFrames[i + 1] ?? b.endFrame) - 1),
            )
          : [b.cueFrames[Math.floor(b.cueFrames.length / 2)] + 25];
      for (const f of frames) {
        if (
          process.argv.includes("--stock-cues") &&
          b.id !== "7.03" &&
          !mediaCuts.some(
            (c) => f >= 30 * c.from && f < (c.from + c.length) * 30,
          )
        )
          continue;
        await page.evaluate((f) => window.remotion_setFrame(f, "Gold", 1), f);
        await page.waitForFunction(
          (f) =>
            document.querySelector("[data-film-frame]")?.dataset.filmFrame ===
            String(f),
          f,
          { timeout: 60000 },
        );
        await waitForFootage(f);
        const check = await canvas.evaluate((el) => [
          el.dataset.scene,
          el.parentElement.querySelector("canvas:not([hidden])")?.dataset
            .draws ?? (el.parentElement.querySelector("video,img") ? 4 : 0),
          el.parentElement.innerText,
        ]);
        if (
          check[0] !== b.id ||
          check[2].includes("Layout only") ||
          (+check[1] <= 3 && !check[2])
        )
          throw Error(JSON.stringify(check));
        report.push({ id: b.id, f, objects: check[1], caption: check[2] });
        if (
          (!process.argv.includes("--all") &&
            !process.argv.includes("--stock-cues")) ||
          f === frames[Math.floor(frames.length / 2)]
        )
          await page.screenshot({
            clip: box,
            path: "local-output/" + b.id + ".jpg",
          });
      }
      console.log(b.id, report.length);
    }
  if (errors.length) throw Error(JSON.stringify(errors));
  if (
    !process.argv.includes("--focus") &&
    !process.argv.includes("--stock-cues")
  )
    await import("node:fs").then((fs) =>
      fs.writeFileSync(
        process.argv.includes("--clips")
          ? "local-output/clip-check.json"
          : "local-output/studio-check.json",
        JSON.stringify(report, null, 2),
      ),
    );
} finally {
  await browser.close();
}
