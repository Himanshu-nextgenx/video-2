import { Chapter, PI } from "../../components/Stage";
import { gold, paper, oak, velvet, ruby, skin } from "../../theme/palette";
import { bangle, scale, diary, receipt } from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, court } from "../../components/Sets";
import { follow, glint } from "../../animations/motion";
export const chapter3: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "3.01":
    case "3.02":
    case "3.03":
    case "3.04":
    case "3.05":
    case "3.06": {
      const travel = id === "3.04",
        gift = id === "3.03",
        fold = id === "3.02",
        memory = id === "3.06";
      room(s, travel || (memory && on(1)) ? "home" : "wedding", t);
      person(s, [-1.47, 0, -2.94], "mother", t, 0.44, p(1));
      person(
        s,
        [1.1, 0, -2.1],
        memory && on(1) ? "daughter" : "bride",
        t,
        -0.25,
        p(0),
      );
      if (gift) {
        const x = -1.67 + 1.67 * p(0) + 1.15 * p(1);
        s.box([x, 0.28, 0], [2.7, 0.55, 2.53], ruby, undefined, true);
        const top = s.group([x, 0.62, -1.26]);
        top.rotation.x = -1.76 * p(2);
        s.box([0, 0, 1.26], [2.72, 0.16, 2.57], ruby, top, true);
        s.box([0, 0.09, 1.26], [0.24, 0.03, 2.57], gold, top);
        bangle(s, [x, 0.652, 0]);
        hand(s, [x - 1.3 - 2 * p(2), 0.21, 0], -1);
        hand(s, [x + 1.3 + 1.19 * (1 - p(1)), 0.19, 0], 1, 0.32, ruby);
        s.view(
          on(3) ? [0.74, 3.45, 3.03] : [0, 4.51, 6.31],
          on(3) ? [1, 3.55, -2.1] : [x, 0.32, 0],
        );
        break;
      }
      if (travel) {
        const g = receipt(s, [-1.35, 0.055, 0], ["Itinerary", "", "", ""]);
        g.scale.x = 0.21 + 0.96 * p(0);
        for (let j = 0; j < 21; j++)
          s.disk(
            [-0.74 + j * 0.072, 0.024, 0.15 + 0.36 * Math.sin(j * 0.35)],
            0.026,
            0.013,
            ruby,
            g,
          );
        hand(
          s,
          [-2.22 + 1.73 * p(1), 0.05, 0.19 + 0.36 * Math.sin(7 * p(1))],
          -1,
        );
        const ring = bangle(s, [1.46, 0.09, 0]);
        ring.g.rotation.y = p(2) * 1.66;
        if (on(3)) s.print("Always", [1.46, 0.02, 0], 1.38, undefined, paper);
        s.view([0, 7.3, 1.74]);
        break;
      }
      if (fold) {
        const r = receipt(s, [-1.37, 0.16, 0.16], ["Bangle", "Receipt"]);
        r.rotation.z = p(1) * 0.24;
        r.position.y += p(1);
        hand(s, [-2.11, 0.36 + p(1), 0], -1);
        if (!on(2)) {
          s.view([0.4, 2.47, 7.41], [0, 2.66, -2.4], 35);
          break;
        }
        s.view([-0.83, 4, 4.17], [-1.25, 0.72, 0.15]);
        break;
      }
      const wrist = s.group([0, 1.33, 0]);
      wrist.rotation.z = PI / 2;
      wrist.rotation.y = 0.32 + 0.5 * p(0);
      wrist.rotation.x = 0.43 * p(2);
      s.rod([0, -3.7, 0], [0, 5.96, 0], 0.74, skin, wrist);
      s.disk([0, -2.21, 0], 0.89, 2.5, memory && on(1) ? velvet : ruby, wrist);
      bangle(s, [0, 0, 0], 0, 0.092, wrist);
      if (id === "3.05") {
        s.sun.intensity = 2.41 - 1.78 * p(1);
        if (on(2))
          s.print("Always", [0, 1.27, 1.12], 1.12, undefined, paper, false);
        if (on(3)) {
          s.box([0, 0.24, 1.85 - 1.92 * p(3)], [3.6, 0.42, 3], oak);
          wrist.position.y += 3 * p(3);
        }
      }
      if (memory && on(2)) {
        s.box([13 * p(2, 18) - 6.5, 1.63, 2.34], [5, 6, 0.21], velvet);
        if (on(3)) {
          wrist.position.x = 9;
          diary(s, [0, 0, 0]);
          s.view([0, 5.55, 3.71]);
          break;
        }
      }
      glint(s, p(0) + p(1));
      s.view([1.5, 2.91, 4.67], [0, 1.34, 0]);
      break;
    }
    case "3.07": {
      court(s, t);
      person(
        s,
        [1.5 - 4 * p(3), 0.54, 0],
        "daughter",
        t,
        0,
        0,
        1,
      ).scale.setScalar(0.25);
      s.box([0, 6, 13], [17, 1, 0.5], oak);
      for (const x of [-2, 2]) s.box([x, 8, 13], [0.45, 5, 0.62], oak);
      if (!on(4))
        follow(
          s,
          [0, 8.3, 16],
          [5, 11, 9],
          p(0, 181),
          [0, 5 - 4 * p(2), -3],
          49,
        );
      else s.view([1, 1.58, 7], [0, 1.36, -4], 49);
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
