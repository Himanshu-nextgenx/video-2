import { Stage } from "../components/Stage";
import { glass, silver } from "../theme/palette";
export function pane(s: Stage, x: number) {
  const g = s.group([x, 0, 1.92]);
  s.box([0, 2.95, 0], [9, 5.9, 0.038], glass, g);
  for (const i of [-1, 1])
    s.box([i * 4.49, 2.98, 0], [0.066, 6, 0.08], silver, g);
  s.box([-0.34, 2.61, 0.026], [0.81, 0.008, 0.007], silver, g).rotation.z =
    0.18;
  for (let i = 0; i < 3; i++)
    s.box(
      [1.65 + i * 0.33, 3, 0.024],
      [0.13 + i * 0.03, 7, 0.015],
      glass,
      g,
    ).rotation.z = -0.34;
}
