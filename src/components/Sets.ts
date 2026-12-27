import { Color } from "three";
import { Stage, PI } from "./Stage";
import {
  gold,
  brass,
  velvet,
  oak,
  silver,
  ink,
  glass,
  paper,
  blue,
} from "../theme/palette";
export function table(s: Stage, fabric = velvet) {
  s.box([0, -0.25, 0], [23, 0.42, 13], oak);
  s.box([0, -0.022, 0], [9, 0.04, 5.88], fabric, undefined, true);
  for (const z of [-2.84, 2.84]) s.box([0, 0, z], [8.95, 0.01, 0.024], brass);
}
export type SetName = "shop" | "bank" | "home" | "wedding" | "tailor";
export function room(s: Stage, type: SetName, t: number) {
  const bank = type === "bank",
    shop = type === "shop",
    wedding = type === "wedding";
  table(s, bank ? blue : shop ? velvet : wedding ? "#792522" : "#c49a71");
  s.box(
    [0, 2, -7],
    [28, 18, 0.25],
    bank ? "#9daeb1" : wedding ? "#bb663b" : "#c79663",
  );
  s.box([0, -2.03, -3], [27, 0.1, 18], oak);
  for (let i = -2; i <= 2; i++) {
    const x = i * 4.3;
    s.box([x, 3, -6.7], [4, 8, 0.31], bank ? blue : oak);
    s.box(
      [x, 3.1, -6.46],
      [3.61, 7.42, 0.18],
      shop ? "#163530" : bank ? "#768e93" : "#fff4ce",
    );
    for (let k = 0; k < 3; k++) {
      const y = 0.046 + k * 2.42;
      s.box([x, y, -6.12], [4, 0.086, 0.77], brass);
      if (shop) {
        s.ball([x, y + 1, -6.14], [1, 1.03, 0.28], ink);
        for (let j = 0; j < 3; j++)
          s.ring(
            [x, y + 1.27, -5.82],
            0.59 + 0.088 * j,
            0.022,
            gold,
            undefined,
            true,
          );
        s.ball([x, y + 0.51, -5.79], [0.1, 0.156, 0.059], gold);
      } else if (!bank) s.box([x, y + 1, -6.29], [0.085, 2.46, 0.09], oak);
    }
    if (wedding)
      for (let j = 0; j < 21; j++)
        s.ball(
          [
            x - 2.14 + j * 0.215,
            5.92 -
              0.93 * Math.sin((j * PI) / 20) +
              0.095 * Math.sin(t * 2 + j * 0.22),
            -3.71,
          ],
          [0.147, 0.156, 0.126],
          j % 3 ? "#ee7c13" : "#ffcb42",
        );
  }
  if (bank) {
    s.print("APPRAISAL", [0, 5.55, -6.11], 3.51, undefined, paper, false);
    for (const i of [-1, 1]) {
      s.box([i * 4.12, 2.68, -1], [3.95, 5.33, 0.04], glass);
      s.box([i * 2.13, 2.7, -1], [0.12, 5.4, 0.12], silver);
    }
  }
  if (type === "home" || type === "tailor") {
    const fan = s.group([-3.7, 5, -4.88]);
    fan.rotation.z = t * 3;
    for (let i = 0; i < 3; i++) {
      const arm = s.group([0, 0, 0], fan);
      arm.rotation.z = (i * PI * 2) / 3;
      s.box([0, 0.86, 0], [0.32, 1.45, 0.08], oak, arm, true);
    }
    s.disk([0, 0, 0], 0.24, 0.24, brass, fan).rotation.x = PI / 2;
  }
}
export function court(s: Stage, t: number) {
  s.scene.background = new Color("#bcd4dd");
  s.box([0, -0.08, 0], [55, 0.16, 56], "#cca57f");
  for (let j = -10; j <= 10; j++) {
    s.box([j * 1.6, 0.003, 0], [0.013, 0.007, 30], "#a8815d");
    s.box([0, 0.003, j * 1.6], [30, 0.007, 0.014], "#a8815d");
  }
  for (let a = -1; a <= 1; a++) {
    const g = s.group([0, 0, 0]);
    g.rotation.y = (a * PI) / 2;
    s.box([0, 6, -14.5], [31, 12, 2], "#cb8053", g);
    for (let i = -4; i <= 4; i++)
      for (let k = 0; k < 4; k++) {
        const x = i * 3.16,
          y = 1.34 + 3 * k;
        s.box([x, y, -13.43], [1.62, 1.95, 0.21], oak, g);
        s.box(
          [x, y, -13.29],
          [1.38, 1.69, 0.09],
          (k + i) % 3 ? blue : "#ffd781",
          g,
        );
        s.box([x, y, -13.18], [0.056, 1.74, 0.085], oak, g);
        s.box([x, y - 0.96, -13.14], [2.02, 0.16, 0.62], paper, g);
      }
    for (let i = 0; i < 5; i++)
      s.box([0, 3 * i, -13.31], [31, 0.19, 0.51], paper, g);
  }
}
