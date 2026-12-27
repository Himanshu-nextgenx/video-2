# Why Are Indians So Obsessed With Gold?

A 12-minute Hindi documentary edit for the creator's own narration. The preview runs at 1920 x 1080 and 30 fps. All authored graphics are English.

## Cloud rendering with GitHub Actions

1. Use this folder (`gold-doc`) as the root of a private GitHub repository. Push the workflows to its default branch. Include the lockfile, source, script, edit, tests, Blender scripts, research, assets, both public JPGs and all 24 MP4s under `public/footage/`. Keep the existing ignore rules for generated files. No cloud keys are needed.
2. Pushes and pull requests run **Check edit**. For a video, open **Actions → Render Gold → Run workflow**. Start with **preview** for the first 30 seconds. Check your Actions minutes and spending limits before selecting **full**. Both options use hosted Linux runners.
3. Download **Gold-preview** or **Gold-full** from the run's **Artifacts** section within seven days. Extract the ZIP for a 1080p30 H.264 MP4 with AAC sound. The workflow does not publish externally.

The full job renders 12 silent 1,800-frame segments, up to twelve at once. Each worker uses two browser tabs and the live Three.js scenes. Local Blender plates are ignored. Assembly regenerates music, ambience and foley from `sound.mjs` and mixes them once across the timeline. Narration is excluded. FFprobe checks video dimensions, rate, frame count and audio duration before upload.

If a worker fails, use **Re-run failed jobs** within two days while successful segment artifacts are available. After that, rerun the entire workflow. A changed timeline length requires updating the chunk ranges and duration in `.github/workflows/render.yml` and the timeline assertions in `tests/check.mjs`.

## Watch in Studio

Open [Gold](http://localhost:3137/Gold) while the local server is running. To restart from this directory with Node 24, use the commands below. Run npm.cmd ci first on a fresh checkout.

```powershell
npm.cmd test
npm.cmd start -- --port=3137 --no-open
```

Choose Gold, Opening-30s or Chapter-1 through Chapter-8. Enable WebGL 2 and hardware acceleration for the live scenes. The video tracks need an H.264-capable browser. On less powerful hardware, review one chapter at a time. No narration input is required.

The three background WAV files are local media. Studio creates any missing stems on startup. Run npm.cmd run stems after sound edits. The music, ambience and foley composition props can each be turned off. The stock clips have no audio streams.

## Edit map

- script.md remains the source of the chapter and cue timings. Run npm.cmd run sync after revising the scene rows. Then check the absolute footage cuts, evidence inserts and sound cues.
- src/Root.tsx registers the compositions. src/compositions/Film.tsx resolves the active scene, optional Blender frame, research insert and media tracks.
- src/scenes/chapter01 through chapter08 contain the frame-driven action. The diary returns to chapter 2 for its closing shots. The bank cutaway is shared across chapters 5 and 6.
- src/components, src/characters, src/animations, src/theme and src/transitions contain the shared 3D sets, rig, lighting, materials, lens and props. The procedural characters remain stylized. Review the wrist and fingertip contacts before publication.
- src/charts holds the newspaper, catalogue, report quotation and data visualizations. The 1869 newspaper is a historical observation. It supplies no current statistics. The Met relief is an approximate luminance reconstruction.
- assets/footage.json records the source, licence, original offset, shot length and local file for each MP4. research/footage.json contains the edit decisions used by tests/prepare-footage.mjs. Deliver the finished edit without distributing standalone stock files.
- The newer footage direction takes precedence where it overlaps the script. The first three seconds preserve the original 3D mother and daughter. The opening then goes from the Indian street market to bangles, a shopper, the fictional purchase, wedding footage and a typeset World Gold Council quotation. The original scene intervals and all 266 markers are preserved. Cutaways cover some of those actions. The schoolbag charm appears at 00:43.
- Real footage covers 109 seconds across 24 unique clips. The opening street is an Indian market, with no confirmed jewellery-district identification. Gold purity tests, actual bullion weighing, vaults, bars and coins lack verified commercial-use footage. The bank, coin and comparison scale remain animated demonstrations.

## Manual checks

With the server at port 3137, run npm.cmd run verify:studio in a second terminal. This opens headless Chrome, seeks to two positions per MP4, checks muted playback and changed pixels, and samples the scene at each cue. Local screenshots and JSON results go to local-output. These checks do not export a movie. They do not establish anatomical realism or approve sources for publication.

## Blender and export

Studio works with no PNG frames. Blender provides an alternative physical pass, with different staging and some simpler sets. Build and compare selected shots before using them. The plates prop controls whether matching public/plates/SCENE/0001.png files override the live scene. Footage and editorial inserts retain priority. The strict prop requires all three sound stems.

The following command checks Blender scene generation in memory without writing animation frames.

```powershell
$blender = ".\local-output\blender-4.5.3-windows-x64\blender.exe"
& $blender -b --factory-startup --python-exit-code 1 -P blender/build.py -- all
```

When ready, select an individual shot such as 1.02 in place of all and append --frames to create its optional PNGs. Restart Studio to refresh the asset index. For manual chapter delivery, keep the same codec, 1080p, 30 fps and Rec.709 settings across all chapters. Align the original 48 kHz stems at zero across all chapter joins before adding narration. Check licence notes, source qualifications and synthetic-content disclosures before publishing.
