import {
  staticFile,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { TextureLoader, SRGBColorSpace } from "three";
import { useLayoutEffect, useRef, useReducer } from "react";
import { Stage } from "./Stage";
import { chapters } from "../data/chapters";
import type { Beat } from "../utils/timing";
export function LiveScene({
  beat,
  frame,
  hidden,
}: {
  beat: Beat;
  frame: number;
  hidden: boolean;
}) {
  const [ready, refresh] = useReducer((x) => x + 1, 0);
  const canvas = useRef<HTMLCanvasElement>(null),
    stage = useRef<Stage | null>(null);
  const pending = useRef<number | null>(null);
  const needsArcher = !hidden && ["4.07", "5.01", "5.02"].includes(beat.id);
  useLayoutEffect(() => {
    const s = new Stage(canvas.current!);
    stage.current = s;
    return () => {
      s.dispose();
      stage.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    const s = stage.current!;
    if (!needsArcher || s.maps.has("archer")) return;
    let active = true;
    const handle = delayRender("Museum reference");
    pending.current = handle;
    new TextureLoader().load(
      staticFile("archer.jpg"),
      (texture) => {
        if (!active) {
          texture.dispose();
          return;
        }
        texture.colorSpace = SRGBColorSpace;
        s.maps.set("archer", texture);
        refresh();
      },
      undefined,
      (err) => {
        if (active) cancelRender(new Error("Could not load public/archer.jpg: " + String(err)));
      },
    );
    return () => {
      active = false;
      if (pending.current === handle) {
        pending.current = null;
        continueRender(handle);
      }
    };
  }, [needsArcher]);
  useLayoutEffect(() => {
    if (hidden) return;
    if (needsArcher && !stage.current!.maps.has("archer")) return;
    const s = stage.current!,
      time = s.begin(beat, frame);
    const chapter =
      beat.id === "6.01"
        ? 5
        : ["8.05", "8.06"].includes(beat.id)
          ? 2
          : +beat.id[0];
    chapters[chapter - 1](s, time);
    if (s.scene.children.length > 3) s.draw(beat.id);
    canvas.current!.dataset.draws = String(s.scene.children.length);
    canvas.current!.dataset.frame = String(frame);
    // Release only after the textured coin has been drawn to the canvas.
    if (pending.current !== null) {
      continueRender(pending.current);
      pending.current = null;
    }
  }, [beat, frame, ready, hidden, needsArcher]);
  return (
    <canvas
      hidden={hidden}
      data-shot={beat.id}
      ref={canvas}
      style={{
        width: "100%",
        height: "100%",
        filter:
          beat.id === "1.01" && frame < 60
            ? "blur(" + Math.max(0, 7 - frame * 0.16) + "px)"
            : "none",
      }}
    />
  );
}
