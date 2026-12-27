import { Chapter, PI } from "../../components/Stage";
import { paper, ink, silver } from "../../theme/palette";
import { bangle, coin, scale, receipt } from "../../components/Props";
import { person, hand } from "../../characters/Family";
import { room, table } from "../../components/Sets";
import { pane } from "../../transitions/Glass";
export const chapter7: Chapter = (s, { id, p, t, f, age, on, step }) => {
  const drift = Math.sin(t * 0.56);
  switch (id) {
    case "7.01":
    case "7.09": {
      room(s, "shop", t);
      person(s, [0, 0, -2.64], "clerk", t, 0.11, p(2));
      if (id === "7.01" && !on(2)) {
        pane(s, 0.59 * drift);
        const x = -8 + 16 * p(1, 79);
        for (const dx of [-1, 1]) {
          s.ring([x + dx, 1, 3.3], 0.89, 0.089, ink, undefined, true);
          s.rod([x + dx, 1, 3.3], [x, 2.18, 3.3], 0.041, silver);
        }
        s.rod([x - 1, 1, 3.3], [x + 1, 1, 3.3], 0.054, ink);
        s.view([-2.71 + 4 * p(0, 86), 2.13, 10], [0, 2, -1]);
        break;
      }
      if (id === "7.09") {
        for (let i = 0; i < 4; i++)
          coin(s, [-2.44 + 1.14 * (i % 2), 0.045, Math.floor(i / 2) - 0.69]);
        receipt(
          s,
          [5.62 - 4.1 * p(1), 0.068, 0],
          [
            "Fund statement",
            "ETF demand",
            on(2) ? "19.7 t" : "",
            on(3) ? "28.8 t" : "",
          ],
        );
        if (on(2))
          s.print("184.4 t", [-1.9, 0.04, 1.35], 2.1, undefined, paper);
        if (on(4)) {
          pane(s, drift);
          s.view([-0.45, 2.61, 8], [0, 2.12, -2]);
          break;
        }
      } else {
        bangle(s, [0, 0.11, 0], 0, on(3) ? 0.054 : 0.11);
        hand(s, [1.12, 0.11, 0]);
        s.print(
          on(3) ? "Less weight" : "Same price",
          [0, 0.01, 1.46],
          2.34,
          undefined,
          paper,
        );
      }
      s.view([0, 7.05, 2.83]);
      break;
    }
    case "7.02":
    case "7.03":
    case "7.07":
    case "7.08":
      break;
    case "7.04":
    case "7.05":
    case "7.06": {
      table(s);
      const second = id !== "7.04";
      s.view([0, 11.5, 0.001], [0, 0, 0], 31);
      for (let i = 0; i < 10; i++) {
        const row = Math.floor(i / 5),
          col = i % 5;
        const d = second ? 1 : p(row, 12, col * 6),
          out = second && col === 4 ? p(0, 44, 15) : 0;
        const x = -4.06 + col * 1.12;
        s.disk(
          [x, 0.09, -0.76 + row * 1.45 - 5 * (1 - d) - 5 * out],
          0.437,
          0.18,
          paper,
        );
        if (!second && on(2))
          s.print(String(i + 1), [x, 0.19, -0.76 + row * 1.45], 1.34);
      }
      if (second && age(0) < 60) {
        const z = 1.18 - 5 * p(0, 44, 15);
        hand(s, [0.41, 0.058, z], 1, 0.27).rotation.y = -PI / 2;
      }
      for (let j = 0; j < (second ? 2 : 1); j++) {
        const d = second && !j ? 1 : p(3);
        if (!d) continue;
        const r = receipt(
          s,
          [1.89 + j * 2.01, 0.07, -1.51 + d * (j ? 1.77 : 1.22)],
          [
            "Example",
            j ? "8 pieces" : "10 pieces",
            j ? "INR 150" : "INR 100",
            "",
            j ? "INR 1,200" : "INR 1,000",
          ],
        );
        r.scale.set(0.816, 1, d * (j ? 1.234 : 0.85));
      }
      if (id === "7.05" && on(1))
        s.print("INR 150 each", [-2.27, 0.028, 1.61], 2.44, undefined, paper);
      break;
    }
    default:
      throw Error("Unmapped scene " + id);
  }
};
