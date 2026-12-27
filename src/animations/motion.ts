import { Stage, V, Time } from "../components/Stage";
export function follow(
  s: Stage,
  a: V,
  b: V,
  d: number,
  target: V = [0, 0, 0],
  fov = 34,
) {
  s.view(
    [
      a[0] + (b[0] - a[0]) * d,
      a[1] + (b[1] - a[1]) * d,
      a[2] + (b[2] - a[2]) * d,
    ],
    target,
    fov,
  );
}
export function glint(s: Stage, phase: number) {
  s.sun.position.set(-8 + phase * 16, 5, 2.5);
  s.scene.environmentRotation.y = phase * 1.92;
}
