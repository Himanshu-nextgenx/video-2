import { Chapter, PI } from "../../components/Stage";
import { paper, oak, ruby, skin } from "../../theme/palette";
import { bangle, scale, diary, receipt } from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, table } from "../../components/Sets";
import { follow, glint } from "../../animations/motion";
import { pane } from "../../transitions/Glass";
export const chapter8: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "8.01":
      break;
    case "8.02":
    case "8.03":
    case "8.04": {
      room(s, "shop", t);
      const board = id === "8.03",
        budget = id === "8.04";
      person(s, [-1.41, 0, -2.81], "mother", t, 0.24 + 0.36 * p(1), p(1));
      person(s, [1.34, 0, -2.8], "daughter", t, -0.33 - 0.25 * p(3), p(3));
      const a = bangle(s, [-1.36, 0.076, 0], 0, 0.06),
        b = bangle(s, [1.43 - 0.8 * (budget ? p(0) : 0), 0.139, 0], 0, 0.13);
      if (board) {
        pane(s, -0.52 + 1.36 * p(1));
        s.box([-4 + 8 * p(2), 2.77, 2.57], [1.13, 6.1, 0.61], oak);
        s.print("Gold price", [0, 1.46, -1.8], 2.6, undefined, paper, false);
        s.view([-1.55 + 3.1 * p(2), 2.91, 5.8], [0, 2.23, -1]);
        break;
      }
      if (budget) receipt(s, [-2.97, 0.04, 0.08], ["Budget", "Making charges"]);
      if (!budget && !on(1)) {
        s.view([0, 3.61, 5.51], [-0.12, 2.92, -2]);
        break;
      }
      if (!budget && step === 2) {
        s.view([0, 0.79, 6.61], [0, 0.1, 0], 29);
        break;
      }
      if ((!budget && on(3)) || (budget && step === 1)) {
        b.g.position.y = 1.22;
        b.g.rotation.z = PI / 2;
        b.g.rotation.x = 0.82 * p(budget ? 1 : 3);
        s.rod([0, -4, 0], [0, 4, 0], 0.71, skin, b.g);
      }
      if (budget && step === 2) s.view([1.32, 3.52, 2.3], [1.21, 3.53, -2.6]);
      else s.view([0.3, 4.15, 5.18], [0, 0.44, 0]);
      glint(s, p(2));
      break;
    }
    case "8.07": {
      table(s, oak);
      s.box([0, 0.061, 0], [6.9, 0.09, 3.36], paper, undefined, true);
      hand(s, [1.53 + 3 * p(0, 30), 0.13, 0.23]);
      s.view([0, 7.61, 0.04]);
      break;
    }
    case "8.08":
    case "8.09": {
      const exit = id === "8.09";
      room(s, "shop", t);
      person(
        s,
        [-1.42 - 8 * p(0) * Number(exit), 0, -2.75],
        "mother",
        t,
        -0.2,
        p(2),
        exit ? 1 : 0,
      );
      person(
        s,
        [1.47 - 9 * p(0, 70) * Number(exit), 0, -2.75],
        "daughter",
        t,
        -0.36,
        p(2),
        exit ? 1 : 0,
      );
      if (exit) {
        diary(s, [-1.47, 0.04, 0], 0);
        pane(s, -1.74 + 3 * p(1));
        glint(s, p(2));
        s.view([0.96, 3.62, 7.7], [0, 0.7, 0]);
        break;
      }
      if (!on(1)) {
        scale(s, [0, 0, 0], "");
        s.ball([0.41, 0.401, 0.51], [0.126, 0.012, 0.059], ruby);
        s.view([0, 4.3, 2.64]);
        break;
      }
      if (!on(2)) {
        hand(s, [-1.58, 0.27, 0]);
        bangle(s, [0.1, 0.6, 0]).g.rotation.z = PI / 2;
        s.view([1.79, 2.2, 3.11], [0, 0.7, 0]);
        break;
      }
      diary(s, [0, 0, 0], 1 - p(3));
      receipt(s, [0, 0.268, 0], ["Receipt", "Bangle"]);
      for (const side of [-1, 1])
        hand(s, [side * (0.76 + 2.64 * p(4)), 0.32, 0.47], side);
      follow(s, [0, 6.4, 2.35], [0, 3.73, 9.14], p(4), [0, 1.2 * p(4), 0]);
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
