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
// Original family design preserved for the first three seconds.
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
  s.ball([0, 2.05, 0], [0.912, 1.16, 0.544], cloth, body);
  s.ball([0, 0.92, 0], [0.967, 1.25, 0.611], cloth, body);
  s.rod([0, 2.75, 0], [0, 3.38, 0], 0.26, skin, body);
  for (const i of [-1, 1]) {
    const arm = s.group([i * 0.736, 2.55, 0], body);
    arm.rotation.x = -0.38 - gesture * 0.61 + walk * i * Math.sin(t * 5) * 0.34;
    arm.rotation.z = i * 0.114;
    s.ball([0, -0.493, 0], [0.269, 0.701, 0.29], cloth, arm);
    const elbow = s.group([0, -1.033, 0], arm);
    elbow.rotation.x = -0.83 - gesture * 0.33;
    s.ball([0, -0.545, 0], [0.19, 0.702, 0.199], skin, elbow);
    s.ball([0, -1.23, 0], [0.185, 0.29, 0.092], skin, elbow);
    if (!male) s.ring([0, -0.92, 0], 0.198, 0.041, gold, elbow);
    const leg = s.group([i * 0.39, 0.36, 0], g);
    leg.rotation.x = i * walk * 0.37 * Math.sin(t * 5);
    s.ball([0, -0.99, 0], [0.344, 1.34, 0.316], ink, leg);
    s.ball([0, -2.25, 0.16], [0.315, 0.145, 0.46], oak, leg);
  }
  if (!male) {
    const drape = s.ball(
      [-0.075, 1.905, 0.39],
      [0.437, 1.44, 0.21],
      child ? paper : mother ? "#287367" : "#bc3821",
      body,
    );
    drape.rotation.z = -0.52;
    s.rod([-0.9, 0.77, 0.47], [0.45, 3.055, 0.48], 0.042, gold, body);
    s.ring([0, 2.902, 0.384], 0.415, 0.021, gold, body, true);
    s.ball([0, 2.476, 0.584], [0.078, 0.102, 0.052], gold, body);
  }
  const h = s.group([0, 3.724, 0], body);
  h.rotation.set(
    0.08 + 0.17 * gesture + 0.038 * Math.sin(t * 1.78),
    gaze + 0.038 * Math.cos(t * 1.2),
    0.044 * Math.sin(t),
  );
  s.ball([0, 0.119, -0.112], [0.638, 0.803, 0.597], ink, h);
  if (!male) s.ball([0, 0.124, -0.56], [0.449, 0.485, 0.437], ink, h);
  s.ball([0, 0, 0.074], [0.564, 0.736, 0.522], skin, h);
  s.ball([0, -0.275, 0.205], [0.437, 0.422, 0.384], skin, h);
  for (const i of [-1, 1]) {
    s.ball([i * 0.543, -0.108, 0], [0.104, 0.169, 0.082], skin, h);
    if (!male) {
      s.ring([i * 0.574, -0.353, 0.053], 0.108, 0.019, gold, h, true);
      s.ball([i * 0.574, -0.461, 0.053], [0.027, 0.055, 0.03], ruby, h);
    }
    s.ball(
      [i * 0.266, 0.552, 0.251],
      [0.392, 0.214, 0.319],
      ink,
      h,
    ).rotation.z = -i * 0.45;
    if (child)
      s.ball([i * 0.582, -0.464, -0.162], [0.154, 0.65, 0.163], ink, h);
    const blink = 1 - 0.96 * Math.pow(Math.max(0, Math.sin(t * 1.64)), 110);
    const eye = s.group([i * 0.209, 0.002, 0.549], h);
    eye.rotation.y = i * 0.33;
    eye.scale.y = blink;
    s.ball([0, 0, 0], [0.121, 0.046, 0.028], "#f4dabc", eye);
    s.ball([gaze * 0.036, -0.008, 0.02], [0.049, 0.044, 0.022], ink, eye);
    s.ball([0.012, 0.007, 0.041], [0.011, 0.012, 0.006], paper, eye);
    s.ball(
      [i * 0.213, 0.127, 0.536],
      [0.149, 0.024, 0.024],
      ink,
      h,
    ).rotation.z = -i * 0.13;
  }
  s.ball([0, -0.092, 0.567], [0.077, 0.158, 0.091], skin, h);
  s.ball([0, -0.187, 0.611], [0.095, 0.063, 0.084], skin, h);
  s.ball([0, -0.326, 0.585], [0.127, 0.024, 0.016], "#772f28", h);
  s.ball([0, -0.36, 0.581], [0.109, 0.024, 0.019], "#a04539", h);
  if (male) s.ball([0, -0.277, 0.58], [0.18, 0.042, 0.026], ink, h);
  if (!male && !child)
    s.ball([0, 0.211, 0.567], [0.036, 0.039, 0.017], ruby, h);
  return g;
}
