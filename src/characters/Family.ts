import { portrait, garment } from "./Portrait";
import { Stage, V, Node, PI } from "../components/Stage";
import {
  gold,
  skin,
  ruby,
  velvet,
  blue,
  ink,
  paper,
  oak,
} from "../theme/palette";
export { hand } from "./Hand";
export type Role = "mother" | "girl" | "daughter" | "bride" | "clerk";
export function person(
  s: Stage,
  pos: V,
  role: Role,
  t: number,
  gaze = 0,
  gesture = 0,
  walk = 0,
) {
  const g = s.group(pos),
    male = role === "clerk",
    child = role === "girl",
    mother = role === "mother";
  const cloth = male
    ? blue
    : mother
      ? velvet
      : child
        ? "#274574"
        : role === "bride"
          ? "#971b2d"
          : "#b45029";
  g.scale.setScalar(child ? 0.72 : 1);
  const body = s.group([0, 0.018 * Math.sin(t * 2.2), 0], g);
  garment(s, body, cloth, role);
  s.rod([0, 2.76, 0], [0, 3.53, 0], 0.245, skin, body);
  for (const i of [-1, 1]) {
    const arm = s.group([i * 0.84, 2.55, 0], body);
    arm.rotation.x = -0.38 - gesture * 0.32 + walk * i * Math.sin(t * 5) * 0.34;
    arm.rotation.z = i * 0.114;
    s.ball([0, -0.493, 0], [0.229, 0.674, 0.254], cloth, arm);
    const elbow = s.group([0, -1.033, 0], arm);
    elbow.rotation.x = -0.66 - gesture * 0.25 + 0.07 * Math.sin(t * 1.9 + i);
    s.ball([0, -0.545, 0], [0.19, 0.702, 0.199], skin, elbow);
    s.ball([0, -1.23, 0], [0.185, 0.29, 0.092], skin, elbow);
    if (!male) s.ring([0, -0.92, 0], 0.198, 0.041, gold, elbow);
    const leg = s.group([i * 0.39, 0.36, 0], g);
    leg.rotation.x = i * walk * 0.37 * Math.sin(t * 5);
    s.ball([0, -0.99, 0], [0.344, 1.34, 0.316], ink, leg);
    s.ball([0, -2.25, 0.16], [0.315, 0.145, 0.46], oak, leg);
  }
  portrait(s, body, role, t, gaze, gesture);
  return g;
}
