import { Chapter, PI } from "../../components/Stage";
import { gold, brass, paper, oak, ink, glass } from "../../theme/palette";
import { diary, bag, receipt, sleeve } from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, table } from "../../components/Sets";
import { glint } from "../../animations/motion";
import { pane } from "../../transitions/Glass";
export const chapter2: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "2.01": {
      room(s, "home", t);
      pane(s, -10 * p(1));
      person(
        s,
        [-2.91 + 2.6 * p(1), 0, -2.41],
        "mother",
        t,
        0.2,
        p(2),
        1 - p(1),
      );
      s.box([-2, 1, -1.57], [2.4, 2, 0.2], oak, undefined, true);
      bag(s, [-1.94, 1.39 * (1 - p(2)), -0.87], age(2));
      diary(s, [0.87, 0, 0.16], p(3));
      if (!on(3)) s.view([0, 2.28, 6.97], [-0.81, 2.16, -1.61]);
      else s.view([1, 5, 4.24], [0.54, 0.11, 0.18]);
      break;
    }
    case "2.02":
    case "2.03":
    case "8.05":
    case "8.06": {
      room(s, "home", t);
      const first = id === "2.02",
        last = id === "8.06",
        empty = id === "8.05";
      const leaf = diary(
        s,
        [0, 0, 0],
        empty ? p(2) : first ? 1 - p(3) * 0.98 : 1,
      );
      if (first) {
        s.rod(
          [-0.72 + 1.29 * p(0, 98), 0.236, -0.68],
          [1.22, 1.55, -0.92],
          0.048,
          ink,
        );
        sleeve(s, [-2.9 + 3 * p(2), 0.276, 0.426]);
      }
      if ((first && on(1)) || last)
        s.print("2 g", [0, 0.234, -0.74], 1.4, leaf);
      if (!first && !empty) {
        const corner = s.group([-1.2, 0.263, 0]);
        corner.rotation.z = PI * p(last ? 1 : 2);
        s.box([1.19, 0, 0], [2.37, 0.014, 2.9], paper, corner);
        if (last) s.print("2 g", [1.2, 0.012, -0.73], 1.13, corner);
        if (!last && on(2)) {
          s.print("June", [0, 0.233, -0.94], 1.22, leaf);
          for (let j = 0; j < 36 * p(3); j++)
            s.ball(
              [0.62 * Math.cos(j * 0.09), 0.25, 0.62 * Math.sin(j * 0.09)],
              [0.035, 0.006, 0.035],
              ink,
            );
        }
        if (last && on(2)) {
          const r = receipt(
            s,
            [0.2, 0.398, 0.048],
            ["Receipt", "Bangle", "2 g credit"],
          );
          r.rotation.z = PI * p(3);
          r.position.y += 1.18 * Math.sin(PI * p(3));
        }
      }
      const zip = s.box(
        [-1.22 + 2.4 * p(first ? 3 : empty ? 2 : 1), 0.34, 1.48],
        [0.27, 0.086, 0.12],
        brass,
      );
      if (empty) hand(s, [zip.position.x, 0.29, 1.47]);
      glint(s, empty ? p(4) : p(1));
      s.view(
        [empty ? -1.52 + 1.4 * p(1) : 0.48, 5.37 + 1.37 * p(0), 2.8 - p(0)],
        [-0.32, 0.25, 0.14],
      );
      break;
    }
    case "2.04":
    case "2.05": {
      table(s);
      const terms = id === "2.05";
      for (const i of [-1, 1]) {
        const x = i * 1.73;
        const z = i === 1 ? (terms ? 1.16 * p(1) : -1.42 * (p(2) - p(3))) : 0;
        const g = sleeve(s, [x, 0.042, z - 0.35]);
        s.print(
          i < 0 ? "Purchased" : "Current price",
          [0, 0.046, 0.64],
          1.37,
          g,
        );
        if (!terms && i === 1)
          s.box([x, 0.22, -0.22], [1.99, 0.04, 2.65], glass);
      }
      if (terms) {
        receipt(
          s,
          [0, 0.24, 1.72 - 0.93 * p(2)],
          ["Exchange terms", on(3) ? "Making charges" : ""],
        );
        hand(s, [0.67, 0.32, 0.71 - p(2)]);
      } else {
        diary(s, [-3.89, 0.02, -0.39], 0);
        s.ring([-3.65, 0.36, 0], 0.69, 0.024, gold);
      }
      s.view([0, 9.65, 0.12]);
      break;
    }
    case "2.06": {
      if (!on(1)) {
        table(s);
        diary(s, [0, 0, 0]);
        s.view([0, 2.69, 1.13], [0, 0.25, 0.61]);
      } else {
        room(s, "home", t);
        s.view([-2 + 4 * p(1, 70), 3.21, 3], [0, 3, -6]);
      }
      break;
    }
    case "2.07":
      break;
    case "2.08":
    case "2.09": {
      const wedding = on(3) && id === "2.09";
      room(s, wedding ? "wedding" : "shop", t);
      person(s, [0, 0, -2.2], "mother", t, -0.48 + p(0), p(1));
      if (id === "2.08") pane(s, 0.63 * drift);
      if (id === "2.09" && on(1)) {
        const card = receipt(s, [0, 0.2, 0.39], ["Invitation", "", "Wedding"]);
        card.rotation.y = 0.25 * (1 - p(2));
        s.ring([0, 0.024, 0.58], 0.355, 0.027, gold, card);
        hand(s, [0.97, 0.21, 0.44]);
      }
      if (wedding) s.view([1, 5.11, 1], [0, 5.34, -3.71], 24);
      else if (id === "2.09" && on(1))
        s.view([0.41, 5.75, 2.14], [0, 0.32, 0.27]);
      else s.view([0.8, 3.21, 3.6], [0, 3.1, -2]);
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
