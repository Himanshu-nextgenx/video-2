import { Chapter, PI } from "../../components/Stage";
import { oak, velvet, ink, silver, ruby, blue } from "../../theme/palette";
import { bangle, pouch, scale, diary, receipt } from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, table } from "../../components/Sets";
import { glint } from "../../animations/motion";
export const chapter6: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "6.02": {
      table(s);
      bangle(s, [0, 0.098, 0]);
      glint(s, p(3));
      if (on(2))
        s.print("22K916", [0, 0.135, -0.902], 0.92, undefined, ink, false);
      s.view(
        [0.86 * (1 - p(1)), 3.66 - 3.04 * p(1), 3.17 - 1.74 * p(1)],
        [0, 0.137, -0.87 * p(1)],
        30,
      );
      break;
    }
    case "6.03":
    case "6.04":
    case "6.05":
    case "6.08":
      break;
    case "6.06": {
      room(s, "tailor", t);
      person(s, [-1, 0, -2.67], "daughter", t, 0.12, p(0));
      const door = s.group([0, 6 * p(0, 68), 2.21]);
      for (let j = 0; j < 22; j++)
        s.box([0, 0.24 * j, 0], [13, 0.237, 0.1], silver, door, true);
      s.box([-0.87, 0.15, 0], [3.22, 0.29, 1.52], ink, undefined, true);
      s.box([0.34, 0.89, 0], [0.66, 1.6, 0.88], ink, undefined, true);
      s.box([-0.73, 1.73, 0], [2.82, 0.67, 0.82], ink, undefined, true);
      s.box([-1.96, 1.42, 0], [0.52, 0.94, 0.69], ink, undefined, true);
      s.disk(
        [-1.97, 0.75 + 0.176 * Math.cos((age(1) * PI) / 3), 0],
        0.021,
        0.55,
        silver,
      );
      s.box([-1.74, 0.302, -0.83 + p(1, 80)], [1.29, 0.032, 1.51], ruby);
      s.box([2.6, 0.183, 0], [2.84, 0.3, 1.96], oak, undefined, true);
      if (on(3)) {
        receipt(
          s,
          [2.62, 0.36, 0],
          ["Pending orders", "Blouse", "Dress", "Alterations"],
        );
        hand(s, [2.88, 0.41, 0.84]);
        bangle(s, [4.41, 0.74, 0.81]).g.rotation.z = PI / 2;
      }
      if (!on(1)) s.view([0, 2.17, 9], [0, 2, -1]);
      else if (!on(2)) s.view([-1.84, 1.44, 2.82], [-1.93, 0.78, 0], 28);
      else s.view([1.75, 4.4, 4.7], [1.57, 0.71, 0]);
      break;
    }
    case "6.07": {
      room(s, "bank", t);
      person(s, [-1, 0, -3], "clerk", t, 0.1, p(2));
      const x = -2.34 + 0.58 * p(0),
        z = 2.31 - 2.39 * p(0);
      scale(s, [1.53, 0, 0.26], on(3) ? "12 g" : on(2) ? "0 g" : "");
      s.box([x, 0.09, z], [2.64, 0.18, 2.42], velvet, undefined, true);
      const band = bangle(s, [
        x + 3.29 * p(3),
        0.28 + 0.2 * p(3) + 0.6 * Math.sin(PI * p(3)),
        z,
      ]);
      hand(s, [x - 1.12 - 4 * p(1), 0.12, z], -1);
      hand(
        s,
        [band.g.position.x + 1.11 + 2.94 * (1 - p(0)), 0.26, z],
        1,
        0.36,
        blue,
      );
      s.view(on(2) ? [1.67, 6.76, 3.35] : [0, 2.69, 7], [
        0.46,
        on(2) ? 0.17 : 1.63,
        0,
      ]);
      break;
    }
    case "6.09":
    case "6.10": {
      table(s, blue);
      if (id === "6.09") {
        pouch(s, [0, 0, 0]);
        s.view([0, 5.92, 2.14]);
        break;
      }
      if (step === 2) {
        diary(s, [0, 0, 0]);
        s.view([0.2, 6.54, 1.8]);
        break;
      }
      receipt(
        s,
        [0.46, 0.028, 0],
        ["Agreement", "Repayment", "Interest", "", "Signature ______"],
      );
      bangle(s, [-1.92, 0.1, 0]);
      const x = 0.71 + 4 * p(4);
      s.rod([x, 0.19, 0.91], [x + 1.2, 1.38, 0.47], 0.064, ink);
      hand(s, [x + 0.18, 0.33, 0.73], 1, 0.62);
      s.view([0.06, 6.69, 2.21], [step === 1 ? -1.64 : 0, 0, 0.14]);
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
