import { Footage, clipAt } from "../components/Footage";
import { Archive, archiveAt } from "../charts/Archive";
import { Catalogue } from "../charts/Details";
import { clock } from "../utils/timing";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  getStaticFiles,
} from "remotion";
import beats from "../../edit/beats.json";
import { Evidence } from "../charts/Evidence";
import { LiveScene } from "../components/LiveScene";
import { tracks } from "../audio/tracks";
const media = new Set(getStaticFiles().map((file) => file.name));

export const defaults = {
  chapter: 0,
  music: true,
  ambience: true,
  foley: true,
  plates: true,
  strict: false,
};
export function Film(props: typeof defaults) {
  const rows = beats.filter(
    (b) => !props.chapter || Number(b.id[0]) === props.chapter,
  );
  const offset = rows[0].startFrame;
  const frame = useCurrentFrame() + offset;
  const b = rows.find((s) => s.startFrame <= frame && frame < s.endFrame)!;
  const step = b.cueFrames.filter((x) => x <= frame).length - 1;
  const text = b.label.replace(/ \[.*?\]/g, "");
  const label: Record<string, [number, string]> = {
    "1.01": [0, "Dramatisation"],
    "1.02": [0, "Dramatisation"],
    "2.02": [1, "2 g   /   Example"],
    "2.05": [
      2,
      step === 2 ? "Exchange terms" : "Exchange terms   /   Making charges",
    ],
    "3.06": [1, "When?     →     Why?"],
    "4.04": [0, "Pure gold   /   Scale model"],
    "4.05": [0, step ? "10.6–10.9 m per side" : "10.6 m per side"],
    "4.06": [3, "1 litre ≈ 19.3 kg    /    Pure gold · RSC"],
    "4.07": [0, "Reconstruction"],
    "5.01": [0, "Reconstruction"],
    "5.02": [2, "Relief reconstruction   /   The Met · 1990.319.2"],
    "5.04": [0, text],
    "5.05": [
      2,
      step === 2
        ? "Exchange credit   /   Example"
        : "Exchange credit + balance payment   /   Example",
    ],
    "5.07": [2, "Stone value excluded   /   RBI §18"],
    "6.01": [
      0,
      step < 3
        ? "12 g total   /   Example"
        : "12 g total    −    2 g stone   /   Example",
    ],
    "6.02": [
      0,
      step < 2 ? "10 g net metal" : "10 g net metal    /    22K916 · BIS",
    ],
    "6.06": [0, text],
    "7.04": [3, text],
    "7.05": [1, step < 3 ? "8 pieces   /   ₹150 each" : text],
    "8.02": [0, text + "   /   WGC"],
    "8.06": [0, "2 g"],
    "8.07": [0, text],
    "8.09": [2, text],
  };
  const caption = label[b.id];
  const stock = clipAt(frame),
    archive = archiveAt(frame);
  const note = b.id === "8.07";
  const plate =
    "plates/" +
    b.id +
    "/" +
    String(frame - b.startFrame + 1).padStart(4, "0") +
    ".png";
  if (
    props.strict &&
    ["music", "ambience", "foley"].some((track) => !media.has(track + ".wav"))
  )
    throw Error("Missing stem at " + plate);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#181914",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: 500,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <div
        data-film-frame={frame}
        data-scene={b.id}
        style={{ position: "absolute", inset: 0 }}
      />
      <LiveScene
        beat={b}
        frame={frame}
        hidden={!!stock || archive || (props.plates && media.has(plate))}
      />
      {!stock && !archive && props.plates && media.has(plate) && (
        <Img style={{ width: "100%" }} src={staticFile(plate)} />
      )}
      {!stock && !archive && caption && step >= caption[0] && (
        <div
          style={{
            position: "absolute",
            opacity:
              b.id === "1.02"
                ? Math.max(0, Math.min(1, (490 - frame) / 18))
                : 1,
            left: note ? "50%" : "8%",
            bottom: note ? "43%" : "10%",
            backgroundColor: note ? "transparent" : "#131413e8",
            color: note ? "#171717" : "#f6eedc",
            padding: "18px 32px",
            fontSize: note ? 56 : 40,
            whiteSpace: "nowrap",
            fontFamily: note ? "Georgia,serif" : undefined,
            fontStyle: note ? "italic" : undefined,
            transform: note ? "translateX(-50%) rotate(-3deg)" : "none",
          }}
        >
          {caption[1]}
        </div>
      )}
      {!stock && !archive && <Catalogue time={clock(b, frame)} />}
      {!stock && !archive && <Evidence key={b.id} beat={b} frame={frame} />}
      {archive && <Archive frame={frame} />}
      <Footage offset={offset} />
      {tracks.map(
        (key) =>
          props[key] &&
          media.has(key + ".wav") && (
            <Sequence key={key} name={key}>
              <Audio src={staticFile(key + ".wav")} startFrom={offset} />
            </Sequence>
          ),
      )}
    </AbsoluteFill>
  );
}
