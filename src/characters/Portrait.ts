import * as T from "three";
import head from "./head.json";
import type { Role } from "./Family";
import { Stage, Node, V, PI } from "../components/Stage";
import { gold, ruby, skin } from "../theme/palette";
const { sin, cos, abs, exp } = Math;
const black = "#211617";
function surface(
  rows: number,
  cols: number,
  point: (u: number, v: number) => V,
) {
  const g = new T.BufferGeometry(),
    p: number[] = [],
    uv: number[] = [],
    tri: number[] = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= cols; j++) {
      const a = p.length / 3;
      p.push(...point(j / cols, i / rows));
      uv.push(j / cols, i / rows);
      if (i && j)
        tri.push(a - cols - 2, a - cols - 1, a, a - cols - 2, a, a - 1);
    }
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(tri);
  g.computeVertexNormals();
  return g;
}
function stroke(
  s: Stage,
  g: Node,
  k: string,
  points: V[],
  r: number,
  color: string,
) {
  s.mesh(
    s.geo(
      k,
      () =>
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
          30,
          r,
          7,
          false,
        ),
    ),
    [0, 0, 0],
    [1, 1, 1],
    color,
    g,
  );
}
export function garment(s: Stage, g: Node, color: string, role: Role) {
  const male = role === "clerk";
  const cloth = s.mat(color);
  cloth.side = T.DoubleSide;
  const widths = [
    0.98, 0.93, 0.87, 0.78, 0.74, 0.81, 0.93, 0.968, 0.96, 0.88, 0.27,
  ];
  const depths = [
    0.64, 0.61, 0.54, 0.47, 0.44, 0.469, 0.53, 0.57, 0.48, 0.38, 0.28,
  ];
  const sample = (x: number[], v: number) =>
    T.MathUtils.lerp(
      x[Math.floor(v * 10)],
      x[Math.min(10, Math.floor(v * 10) + 1)],
      (v * 10) % 1,
    );
  const body = s.geo("woven" + male, () =>
    surface(80, 90, (u, v) => {
      const a = u * 2 * PI,
        fold = 0.022 * sin(23 * a + v * 5) + 0.009 * sin(35 * a - v * 3);
      return [
        (sample(widths, v) + fold) * sin(a),
        -0.29 + v * 3.32 - 0.21 * v ** 13 * Math.max(0, cos(a)) ** 3,
        (sample(depths, v) + fold) * cos(a),
      ];
    }),
  );
  s.mesh(body, [0, 0, 0], [1, 1, 1], cloth, g);
  if (male) {
    for (let j = 0; j < 7; j++)
      s.ball([0, 0.65 + 0.34 * j, 0.55], [0.03, 0.03, 0.022], "#dacaae", g);
    return;
  }
  const sari = s.mat(
    role === "mother" ? "#20634f" : role === "bride" ? "#ad1936" : "#bb572c",
  );
  sari.side = T.DoubleSide;
  const point = (u: number, v: number): V => {
    const a = (v - 0.51) * 1.91 + (u - 0.5) * 1.15;
    return [
      sin(a) * (0.99 - 0.1 * v),
      0.15 + 2.87 * v + 0.12 * (u - 0.5) - (0.16 + 0.35 * u) * v ** 9,
      0.12 +
        cos(a) * (0.52 + 0.04 * sin(v * 10)) -
        0.43 * v ** 12 +
        0.028 * sin(26 * u + v * 2),
    ];
  };
  s.mesh(
    s.geo("sari", () => surface(48, 72, point)),
    [0, 0, 0],
    [1, 1, 1],
    sari,
    g,
  );
  for (const u of [0.02, 0.08, 0.94, 0.98])
    stroke(
      s,
      g,
      "hem" + u,
      Array.from({ length: 31 }, (_, i) => point(u, i / 30)),
      0.014,
      gold,
    );
  for (let i = 0; i < 17; i++) {
    const p = point(0.13, i / 18);
    s.ball([p[0], p[1], p[2] + 0.019], [0.02, 0.032, 0.009], gold, g);
  }
  for (const i of [-1, 1])
    stroke(
      s,
      g,
      "chain" + i,
      [
        [0.237 * i, 3.05, 0.025],
        [0.27 * i, 2.84, 0.37],
        [0.24 * i, 2.71, 0.58],
        [0, 2.48, 0.722],
      ],
      0.016,
      gold,
    );
  s.ball([0, 2.458, 0.723], [0.078, 0.104, 0.038], gold, g);
  s.ball([0, 2.458, 0.761], [0.038, 0.057, 0.013], ruby, g);
}
export function portrait(
  s: Stage,
  body: Node,
  role: Role,
  t: number,
  gaze: number,
  gesture: number,
) {
  const mother = role === "mother",
    male = role === "clerk",
    child = role === "girl";
  const h = s.group([0, 3.66, 0], body);
  h.scale.set(mother ? 0.514 : 0.479, 0.488, 0.488);
  h.rotation.set(
    0.077 + 0.185 * gesture + 0.024 * sin(t * 1.69),
    gaze + 0.029 * cos(t * 1.4),
    0.023 * sin(t + 0.3),
  );
  const geom = s.geo("head-" + role, () => {
    const g = new T.BufferGeometry(),
      p: number[] = [],
      colors: number[] = [],
      blink: number[] = [];
    for (const [x, Y, Z] of head.verts) {
      const y = Y - 7.284,
        z = Z - 0.622;
      const cheek = exp(
        -(((abs(x) - 0.39) / 0.23) ** 2 + ((y + 0.31) / 0.25) ** 2),
      );
      const px = x * (1 + (mother ? 0.092 : male ? 0.04 : -0.017) * cheek);

      const eye =
        Math.max(0, 1 - ((abs(x) - 0.308) / 0.207) ** 4) *
        Math.max(0, 1 - (y / 0.16) ** 2) *
        (z > 0.68 ? 1 : 0);
      p.push(px, y - 0.28 * y * eye, z + 0.036 * cheek);
      blink.push(px, y - 0.98 * y * eye, z + 0.036 * cheek + 0.009 * eye);
      const c = new T.Color(mother ? "#ad6848" : male ? "#935334" : "#bf7956");
      if (z > 0.63) {
        c.lerp(new T.Color("#aa4438"), cheek * 0.22);
        if ((x / 0.254) ** 2 + ((y + 0.676) / 0.106) ** 2 < 1 && z > 0.855)
          c.lerp(new T.Color(male ? "#86433c" : "#90312f"), 0.87);
        if (y < -0.635 && y > -0.689 && z < 0.918 && abs(x) < 0.22)
          c.multiplyScalar(0.33);
        if (abs(x) > 0.13 && abs(x) < 0.51 && abs(y) < 0.15)
          c.multiplyScalar(0.82);
      }
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setIndex(head.tri);
    g.computeVertexNormals();
    g.morphAttributes.position = [new T.Float32BufferAttribute(blink, 3)];
    return g;
  });
  if (!s.materials.has("complexion"))
    s.materials.set(
      "complexion",
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.63,
        envMapIntensity: 0.38,
      }),
    );
  const face = s.mesh(
    geom,
    [0, 0, 0],
    [1, 1, 1],
    s.materials.get("complexion")!,
    h,
  );
  const blink = Math.pow(Math.max(0, cos(t * 1.63 + (mother ? 2 : 0.64))), 210);
  face.morphTargetInfluences![0] = blink;
  const hair = s.mat(black);
  hair.side = T.DoubleSide;
  const scalp = (u: number, v: number): V => {
    const a = 2 * PI * u,
      limit = 1.69 - 0.72 * cos(a) + 0.095 * cos(4 * a);
    const b = v * limit,
      r = 1 + 0.068 * (1 - v) + 0.016 * cos(76 * a + 3 * v);
    return [
      0.857 * r * sin(b) * sin(a),
      0.07 + 1.29 * cos(b),
      -0.05 + 1.154 * r * sin(b) * cos(a),
    ];
  };
  s.mesh(
    s.geo("hair", () => surface(52, 192, scalp)),
    [0, 0, 0],
    [1, 1, 1],
    hair,
    h,
  );
  if (!male) {
    for (const side of [-1, 1]) {
      s.ball([side * 0.68, -0.54, -0.45], [0.226, 0.71, 0.405], black, h);
      if (!mother)
        s.ball([side * 0.67, -1.16, -0.525], [0.22, 0.87, 0.414], black, h);
    }
  }
  if (!male) s.ball([0, -0.18, -1.036], [0.536, 0.511, 0.466], black, h);
  for (const i of [-1, 1]) {
    const eye = s.group([i * 0.308, 0, 0.623], h);
    s.ball([0, 0, 0], [0.17, 0.156, 0.17], "#e3cbb7", eye);
    eye.rotation.y = 0.12 * gaze + 0.036 * sin(3 * t);
    eye.rotation.x = 0.013 + 0.044 * gesture;
    eye.scale.z = 0.973 - 0.09 * blink;
    s.ball([0, 0, 0.162], [0.063, 0.063, 0.013], "#392321", eye);
    s.ball([0, 0, 0.174], [0.035, 0.035, 0.006], "#100c0a", eye);
    s.ball([-0.019, 0.014, 0.179], [0.012, 0.011, 0.004], "#fff8da", eye);
    stroke(
      s,
      h,
      "brow" + i,
      [
        [0.129 * i, 0.162, 0.897],
        [0.243 * i, 0.191, 0.877],
        [0.388 * i, 0.199, 0.832],
        [0.493 * i, 0.17, 0.75],
        [0.549 * i, 0.126, 0.684],
      ],
      0.018,
      black,
    );
    if (!male) {
      const jewel = s.group([i * 0.775, -0.297, 0.216], h);
      jewel.rotation.z = 0.046 * sin(2.2 * t + i);
      s.ball([0, 0, 0], [0.061, 0.07, 0.035], gold, jewel);
      s.ring([0, -0.146, 0], 0.11, 0.017, gold, jewel, true);
      s.ball([0, -0.276, 0], [0.041, 0.066, 0.041], ruby, jewel);
    } else
      stroke(
        s,
        h,
        "mustache" + i,
        [
          [0, -0.541, 0.964],
          [0.115 * i, -0.554, 0.957],
          [0.225 * i, -0.603, 0.875],
        ],
        0.045,
        black,
      );
  }
  if (!male && !child)
    s.ball([0, 0.302, 0.923], [0.041, 0.044, 0.016], ruby, h);
}
