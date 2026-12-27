import beats from "../../edit/beats.json";
export type Beat = (typeof beats)[number];
export function clock(b: Beat, frame: number) {
  const c = b.cueFrames,
    step = c.filter((t) => t <= frame).length - 1;
  const p = (i: number, length = 42, delay = 0) => {
    const u = Math.min(1, Math.max(0, (frame - c[i] - delay) / length));
    return u * u * (3 - 2 * u);
  };
  return {
    id: b.id,
    step,
    p,
    t: (frame - b.startFrame) / 30,
    f: frame - b.startFrame,
    age: (i: number) => Math.max(0, frame - c[i]),
    on: (i: number) => step >= i,
  };
}
