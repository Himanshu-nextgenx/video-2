import { Chapter, PI } from "../../components/Stage";
import { paper, velvet, silver, blue, skin } from "../../theme/palette";
import {
  bangle,
  coin,
  scale,
  diary,
  bag,
  receipt,
  sleeve,
} from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, table } from "../../components/Sets";
import { glint } from "../../animations/motion";
import { pane } from "../../transitions/Glass";
export const chapter5: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "5.01":
    case "5.02": {
      table(s, "#302323");
      const model = coin(s, [0, 0.033, 0], undefined, true);
      model.scale.setScalar(3);
      if (id === "5.01") {
        glint(s, p(0, 220));
        s.view(
          [0.39, 4.88 - 1.43 * p(1), 2.72],
          [0.57 * p(1), 0.13, -0.17],
          34,
        );
        if (on(2) && !on(3))
          s.rod(
            [2, 0.45, -0.9],
            [1.07, 0.38, -0.32 + 0.91 * p(2)],
            0.016,
            paper,
          );
      } else {
        s.view([0, 5.92, 2.47 - 2.39 * p(3)], [0, 0, 0]);
        if (!on(2)) {
          model.position.x = -1.34;
          const card = receipt(
            s,
            [1.45, 0.035, 0],
            [
              "The Met",
              "Gold coin",
              "Archer type",
              "Gupta period",
              "1990.319.2",
            ],
          );
          card.rotation.y = 0.17 * (1 - p(1));
        }
      }
      break;
    }
    case "5.03":
    case "5.04": {
      const adult = id === "5.04";
      room(s, "shop", t);
      person(s, [-1.34, 0, -2.65], "mother", t, 0.36, p(1));
      person(s, [1.28, 0, -2.3], "daughter", t, -0.4, p(2));
      bag(
        s,
        [-1.47, adult ? 0 : 2.47 * (1 - p(3)), -0.18],
        age(adult ? 0 : 3),
        true,
      );
      if (!adult) {
        pane(s, 10 * (1 - p(1) + p(2)));
        s.box([0.37, 0.04, -5 + 5 * p(2)], [3, 0.07, 2], velvet);
        s.ring([0.38, 0.16, 0], 0.94, 0.046, silver);
        s.view(
          on(1) && !on(2) ? [0.1, 2.62, 5.8] : [0, 3.92, 4.1],
          on(1) && !on(2) ? [0, 2.61, -1] : [-0.83 * p(3), 0.51, 0],
        );
        break;
      }
      if (!on(1)) {
        hand(s, [-1.39 + 1.21 * p(0), 0.48, 0.47]);
        s.view([-1.4, 1.33, 3.2], [-1.47, 0.61, 0.33], 26);
      } else if (!on(2)) s.view([-1.05, 3.76, 2.66], [-1.36, 3.63, -2.65]);
      else {
        hand(s, [-0.7 + 1.62 * (1 - p(2)), 0.32, 0.3]);
        s.ring(
          [-0.84 + 1.86 * p(3), 0.67, 0.29],
          0.57,
          0.034,
          silver,
        ).rotation.z = PI / 2;
        s.view([-0.18, 2.45, 3.66], [0.43, 0.61, 0.21]);
      }
      break;
    }
    case "5.05": {
      table(s);
      diary(s, [-2.29, 0.01, 0]);
      for (let i = 0; i < 3; i++) {
        const d = p(0, 55, 14 * i);
        sleeve(s, [
          -2.21 + d * (1.53 + 1.48 * i),
          0.36 + 0.17 * i * (1 - d),
          0.5 - 1.4 * p(1, 39, i * 8),
        ]);
      }
      const r = receipt(
        s,
        [1.41, 0.46, 4.81 - 4.21 * p(2)],
        ["Order", "Exchange credit", "Balance paid"],
      );
      r.rotation.y = 0.8 * (1 - p(3));
      hand(s, [2.36, 0.49, r.position.z]);
      s.view([0.3, 8.48, 2.41]);
      break;
    }
    case "5.06": {
      table(s);
      const r = bangle(s, [0, 0.11, 0], 0.9 * (1 - p(0)));
      for (const side of [-1, 1])
        s.rod(
          [side * (0.24 - 0.077 * p(1)), 0.26 + 3 * p(2), 1],
          [0.67 * side, 3 + 3 * p(2), 0.55],
          0.032,
          silver,
        );
      if (on(3)) {
        s.rod([0, -2.3, 0], [0, 2.3, 0], 0.73, skin, r.g);
        r.g.position.y = 1.47;
        r.g.rotation.z = PI / 2;
        r.g.rotation.x = 0.67 * p(3);
      }
      glint(s, p(3));
      s.view(
        on(3) ? [0, 3.07, 4.02] : [0.31, 2.41, 3.02],
        on(3) ? [0, 1.49, 0] : [0, 0.28, 0.92],
        26,
      );
      break;
    }
    case "5.07":
    case "6.01": {
      table(s, blue);
      const appraisal = id === "5.07",
        d = p(appraisal ? 3 : 1);
      const x = -1.49 * d;
      scale(s, [x, 0, 0.28], appraisal ? "" : p(0, 20) > 0.98 ? "12 g" : "0 g");
      bangle(s, [x, 0.47, 0]);
      if (d > 0) {
        const copy = bangle(s, [1.72, 0.5, 0], appraisal ? 0 : 1.07 * p(2));
        copy.g.scale.setScalar(d);
        if (appraisal) copy.gem.scale.setScalar(1 - d);
        s.print("Analysis", [1.71, 0.041, 1.74], 1.9, undefined, paper);
      }
      if (appraisal && step === 2) s.ring([x, 0.74, 1], 0.26, 0.018, paper);
      glint(s, p(0));
      s.view(
        [0.14, 6.11 + 1.92 * d, appraisal ? 4 - 3.02 * p(1) : 3.85],
        [0, 0.45, 0.21],
      );
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
