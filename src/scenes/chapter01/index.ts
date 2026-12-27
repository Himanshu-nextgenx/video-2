import { Chapter, PI } from "../../components/Stage";
import {
  gold,
  paper,
  oak,
  velvet,
  ink,
  silver,
  blue,
  skin,
} from "../../theme/palette";
import {
  bangle,
  coin,
  pouch,
  scale,
  bag,
  sleeve,
} from "../../components/Props";
import { person } from "../../characters/OpeningFamily";
import { hand } from "../../characters/Hand";
import { room, table } from "../../components/Sets";
import { follow, glint } from "../../animations/motion";
import { pane } from "../../transitions/Glass";
export const chapter1: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "1.01": {
      room(s, "shop", t);
      person(s, [0.49, 0, -2.8], "mother", t, -0.27, p(1));
      person(s, [-1.98, 0, -2.65], "girl", t, 0.27, p(3));
      pane(s, 10 * p(1));
      const z = -1.49 + 1.8 * p(1),
        x = 0.77 - 0.98 * p(2) + 0.98 * p(3);
      s.box([0.42, 0.084, z], [3, 0.16, 1.99], oak, undefined, true);
      s.box([0.42, 0.174, z], [2.88, 0.04, 1.87], "#10312e");
      for (let i = 0; i < 3; i++)
        s.ring(
          [x + 0.137 * i, 0.239 + i * 0.084, z],
          0.686 + i * 0.069,
          0.041,
          silver,
        );
      hand(s, [x + 0.81 + 3 * (1 - p(2) + p(3)), 0.16, z], 1, p(2), blue);
      hand(s, [x - 0.71 - 3 * (1 - p(3)), 0.17, z], -1, p(3));
      bag(s, [-2.08, 0.42 * (1 - p(4, 24, -24)), -0.51], age(4));
      if (f < 90) s.view([-0.09, 2.85, 5.92], [0.08, 3.02, -2.4], 29);
      else if (!on(4))
        follow(s, [0.42, 4.8, 5.5], [-0.25, 3.24, 4.64], p(2), [0.06, 0.31, z]);
      else s.view([-1.67, 1.07, 2.96], [-2.08, 0.63, 0.09], 27);
      break;
    }
    case "1.02": {
      table(s);
      const y = 0.045 + 0.92 * p(2);
      const c = coin(s, [0, y, 0]);
      c.rotation.x = 0.5 * p(2);
      const pinch = p(1, 37),
        lift = p(2, 24);
      const fingers = hand(
        s,
        [0.295 + 0.58 * (1 - pinch), y - 0.037 + 0.17 * (1 - pinch), 0.012],
        1,
        0.28 * pinch,
        velvet,
        undefined,
        pinch * 0.43 + lift * 0.57,
      );
      fingers.rotation.x = 0.5 * p(2);
      s.disk([0.81, 0.004, 0], 0.093 * p(1), 0.009, "#0f3931");
      const lid = s.group([0, 0, -1.65]);
      lid.rotation.x = -1.7 + 1.36 * p(3);
      s.box([0, 0, 2.2], [7, 0.09, 4.4], oak, lid, true);
      s.view([0.48, 3.64, 3.02], [0, y, 0], 29);
      glint(s, p(2));
      break;
    }
    case "1.03": {
      room(s, "shop", t);
      if (step === 2) {
        const g = s.group([0, 1, 0]);
        g.rotation.z = PI / 2;
        g.rotation.x = -0.7 + p(2, 74);
        s.rod([0, -3, 0], [0, 3, 0], 0.78, skin, g);
        bangle(s, [0, 0, 0], 0, 0.085, g);
        s.view([0.3, 3.82, 4.65], [0, 1, 0], 29);
        glint(s, p(2));
      } else {
        const x = on(3) ? 0 : -1.6 + 1.6 * p(0, 76);
        const g = pouch(s, [x, 0.29 + 0.037 * drift, 0]);
        if (on(3)) coin(s, [0, 0.29, 0.25], g);
        hand(s, [x + 0.67, 0.61, -0.85]);
        s.box([-3.5 + 1.2 * p(0), 2, 1.4], [0.57, 7, 0.35], oak);
        s.view(
          [x + 0.2, 5.65 - 2.55 * p(1), 2.3 - 1.97 * p(1)],
          [x, 0.58, 0.25],
          31,
        );
      }
      break;
    }
    case "1.04":
      break;
    case "1.05": {
      table(s);
      if (!on(1)) {
        bag(s, [-2.37, 0.33 * (1 - p(0, 15)), 0], Math.max(0, f - 15));
        s.view([-1.51, 1.37, 3.58], [-2.28, 0.72, 0.56]);
        break;
      }
      for (let i = 0; i < 3; i++)
        sleeve(s, [-2.85 + i * 1.48, 0.03, i === 1 ? 1.64 * p(1) : -0.42]);
      hand(s, [-1.23 - 3 * p(2), 0.16, 1.64 * p(1)], -1, p(1));
      const g = s.group([5.76 - 4.16 * p(2), 0.074, 0]);
      s.box([0, 0, 0], [3.2, 0.023, 3.54], paper, g);
      const a = PI * p(3, 68);
      for (let i = 0; i < 64 * p(3, 68); i++)
        s.rod(
          [Math.sin((i * PI) / 64), 0.025, Math.cos((i * PI) / 64)],
          [Math.sin(((i + 1) * PI) / 64), 0.025, Math.cos(((i + 1) * PI) / 64)],
          0.012,
          ink,
          g,
        );
      s.rod(
        [Math.sin(a), 0.025, Math.cos(a)],
        [1.77, 2.41, -0.61],
        0.052,
        oak,
        g,
      );
      s.view([0, 8.68, 2.05], [0, 0, 0]);
      break;
    }
    case "1.06": {
      room(s, on(2) ? "bank" : "shop", t);
      if (on(2)) scale(s, [0, 0, 0.28], "");
      bangle(s, [0, on(2) ? 0.47 : 0.104, 0]);
      if (!on(2))
        for (const side of [-1, 1])
          s.rod(
            [side * (0.105 + p(0) * 0.15), 0.21 + 3 * p(0), 1],
            [0, 2.96 + 3 * p(0), 0.73],
            0.027,
            silver,
          );
      s.box(
        [0.22 * (1 - p(1)), 0.105, -1],
        [0.29, 0.18, 0.19],
        gold,
        undefined,
        true,
      );
      s.view(
        on(2) ? [0.02, 5.9, 1.26] : [1.58, 2.63, 3.67],
        [0, 0.24, 0.31],
        32,
      );
      glint(s, p(3));
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
