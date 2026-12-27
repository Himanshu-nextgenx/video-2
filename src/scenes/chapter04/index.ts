import { Chapter, PI } from "../../components/Stage";
import { gold, paper, oak, ink, glass } from "../../theme/palette";
import { coin, scale } from "../../components/Props";
import { person } from "../../characters/Family";
import { table, court } from "../../components/Sets";
import { follow, glint } from "../../animations/motion";
export const chapter4: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "4.01":
    case "4.02":
    case "4.03":
    case "4.04":
    case "4.05": {
      court(s, t);
      const grow = id === "4.04",
        final = id === "4.05",
        walk = id === "4.01",
        tape = id === "4.03";
      const figure = person(
        s,
        [-6.31, 0.52, walk ? 9 - 3 * p(1) : tape ? 4.81 + p(3) : 6],
        "daughter",
        t,
        0.5,
        0,
        walk ? 1 - p(3) : 0,
      );
      figure.scale.setScalar(0.255);
      if (walk) {
        for (const x of [-2, 2]) s.box([x, 1.83, 12], [2.48, 3.9, 0.4], oak);
        follow(s, [0, 1.55, 13.5], [-1, 2.41, 9.73], p(0), [-3, 1.37, 0], 57);
        if (on(2)) s.view([6, 7, 11.3], [-1, 1, 0], 53);
        break;
      }
      if (tape)
        for (let j = 0; j <= 10; j++) {
          const z = 5.25 - j;
          if (j < 11 * p(0, 120)) {
            s.box([-5.51, 0.033, z], [0.38, 0.045, 0.98], gold);
            s.box([-5.51, 0.06, z + 0.46], [0.32, 0.019, 0.038], ink);
            s.print(String(j), [-5.51, 0.065, z], 0.55);
          }
        }
      for (let i = 0; i < 4; i++) {
        const g = s.group();
        g.rotation.y = (i * PI) / 2;
        const d = id === "4.02" ? p(i ? 3 : 2, 36, (i - 1) * 6) : 1;
        if (d)
          s.box([-5.3 + 5.3 * d, 0.016, -5.3], [10.6 * d, 0.03, 0.085], ink, g);
      }
      if (grow || final) {
        const height = final ? 10.6 : 0.05 + 10.55 * p(1, 215);
        s.box([0, height / 2, 0], [10.6, height, 10.6], gold);
        if (grow) {
          s.sun.position.x = -17 + 6 * p(2);
          s.scene.environmentRotation.y = 0.94 * p(3);
        }
        if (final && on(1)) {
          s.box([0, 5.45, 0], [10.9, 10.9, 10.9], glass);
          for (const x of [-5.45, 5.45])
            for (const z of [-5.45, 5.45]) {
              s.box([x, 5.45, z], [0.038, 10.9, 0.038], paper);
              s.box([0, 10.9, z], [10.9, 0.041, 0.041], paper);
              s.box([x, 10.9, 0], [0.041, 0.041, 10.9], paper);
            }
          for (let i = 0; i <= 10; i++)
            s.box([-5.52, i + 0.1, 5.54], [0.38, 0.055, 0.05], ink);
        }
        follow(
          s,
          [10.9, 15, 25],
          [0.01, 32, 3.76],
          final ? p(2, 66) : 0,
          [0, 5, 0],
          42,
        );
      } else if (tape)
        s.view(
          on(2) ? [-5.28, 0.73, 7.62] : [-6.23, 3.3, 7.17],
          [-5.3, 0.02, on(2) ? -3 : 4],
          48,
        );
      else s.view([11, 14, 16], [0, 0, 0], 47);
      break;
    }
    case "4.06": {
      table(s);
      scale(
        s,
        [0, 0, 0.28],
        on(3) && p(3) > 0.93 ? "19.3 kg" : on(2) ? "0.0 kg" : "",
      );
      s.box([0, 1.748 - 0.88 * p(3), 0], [1, 1, 1], gold);
      const x = 6 - 3.58 * p(1);
      s.disk([x, 0.77, 0], 0.54, 1.54, glass);
      s.print("1 L", [x, 0.84, 0.56], 0.9, undefined, paper, false);
      s.view([1.6, 4.5, 6.31], [0.42, 0.75, 0]);
      break;
    }
    case "4.07": {
      table(s);
      const c = coin(s, [0, 0.033, 0], undefined, true);
      c.scale.setScalar(3);
      s.view([0.34, 5.8 - 4 * p(1), 3.81], [0, 0.07, 0], 35);
      glint(s, p(2, 123));
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
