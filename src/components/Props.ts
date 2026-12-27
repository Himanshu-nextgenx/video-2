import * as T from "three";
import { Stage, V, Node, PI } from "./Stage";
import {
  gold,
  brass,
  ink,
  oak,
  ruby,
  velvet,
  silver,
  paper,
  blue,
} from "../theme/palette";
export function bangle(
  s: Stage,
  pos: V,
  lift = 0,
  thick = 0.086,
  parent?: Node,
) {
  const g = s.group(pos, parent);
  s.ring([0, 0, 0], 1, thick, gold, g);
  for (const y of [-1, 1]) s.ring([0, thick * 0.77 * y, 0], 1, 0.018, brass, g);
  for (const a of [-0.32, -0.235, 0.235, 0.32])
    s.ball([Math.sin(a), 0.035, Math.cos(a)], [0.077, 0.073, 0.077], gold, g);
  s.disk([0, 0.061, 1], 0.164, 0.074, brass, g);
  s.ring([0, 0.104, 1], 0.147, 0.023, gold, g);
  const gem = s.group([0, 0.146 + lift, 1], g);
  s.disk([0, 0, 0], 0.126, 0.068, ruby, gem);
  s.ball([0, 0.03, 0], [0.13, 0.07, 0.13], ruby, gem);
  s.ball([-0.042, 0.09, 0.02], [0.031, 0.009, 0.012], paper, gem);
  return { g, gem };
}
export function coin(s: Stage, pos: V, parent?: Node, ancient = false) {
  const g = s.group(pos, parent);
  s.disk([0, 0, 0], 0.51, 0.061, gold, g);
  for (const r of [0.49, 0.433]) s.ring([0, 0.032, 0], r, 0.008, brass, g);
  for (let j = 0; j < 44; j++) {
    const a = (j * PI) / 22;
    s.ball(
      [0.461 * Math.cos(a), 0.034, 0.461 * Math.sin(a)],
      [0.012, 0.008, 0.012],
      gold,
      g,
    );
  }
  if (ancient) {
    const photo = s.maps.get("archer");
    if (photo) {
      if (!s.materials.has("relief"))
        s.materials.set(
          "relief",
          new T.MeshStandardMaterial({
            map: photo,
            displacementMap: photo,
            displacementScale: 0.017,
            bumpMap: photo,
            bumpScale: 0.005,
            roughness: 0.53,
            metalness: 0.47,
            envMapIntensity: 1.28,
          }),
        );
      const face = s.geo("archer", () => {
        const geo = new T.RingGeometry(0.0001, 0.502, 160, 94);
        const uv = geo.attributes.uv,
          xyz = geo.attributes.position;
        for (let i = 0; i < xyz.count; i++)
          uv.setXY(
            i,
            (302 + xyz.getX(i) * 466) / 599,
            1 - (276 - xyz.getY(i) * 475) / 558,
          );
        return geo;
      });
      s.mesh(
        face,
        [0, 0.048, 0],
        [1, 1, 1],
        s.materials.get("relief")!,
        g,
      ).rotation.x = -PI / 2;
    }
  } else
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      s.ball(
        [0.213 * Math.sin(a), 0.039, 0.213 * Math.cos(a)],
        [0.05, 0.017, 0.169],
        gold,
        g,
      ).rotation.y = a;
    }
  return g;
}
export function diary(s: Stage, pos: V, open = 1, parent?: Node) {
  const g = s.group(pos, parent);
  s.box([0, 0.075, 0], [2.55, 0.15, 3.1], oak, g, true);
  s.box([0, 0.16, 0], [2.41, 0.115, 2.93], paper, g, true);
  for (let i = 0; i < 20; i++)
    s.box([-1.206, 0.218, -1.37 + i * 0.143], [0.045, 0.014, 0.078], brass, g);
  for (let i = 0; i < 11; i++)
    s.box([0, 0.219, -1.18 + i * 0.224], [2.14, 0.003, 0.008], "#ddbb92", g);
  s.box([0.04, 0.229, 0.72], [2.29, 0.02, 1.34], "#e7c795", g);
  s.ring([0.05, 0.242, 0.68], 0.463, 0.007, "#aa7e4e", g);
  const cover = s.group([-1.23, 0.245, 0], g);
  cover.rotation.z = open * PI * 0.965;
  s.box([1.24, 0, 0], [2.52, 0.075, 3.1], oak, cover, true);
  for (let i = 0; i < 21; i++)
    s.box(
      [2.411, 0.04, -1.42 + i * 0.143],
      [0.027, 0.012, 0.078],
      paper,
      cover,
    );
  s.box([2.34, 0.046, 1.38], [0.26, 0.012, 0.26], brass, cover, true);
  return g;
}
export function bag(s: Stage, pos: V, age: number, adult = false) {
  const g = s.group(pos),
    cloth = adult ? blue : "#913325";
  s.box([0, 1, 0], [2.17, 2, 0.76], cloth, g, true);
  s.ring([0, 1.94, 0], 0.315, 0.054, oak, g, true);
  s.box([0, 0.625, 0.404], [1.88, 1, 0.24], cloth, g, true);
  s.box([0, 1.064, 0.53], [1.82, 0.031, 0.024], brass, g);
  for (let j = 0; j < 25; j++)
    s.box([-0.85 + j * 0.071, 0.208, 0.531], [0.037, 0.012, 0.012], paper, g);
  const charm = s.group([0, 1.07, 0.59], g);
  charm.rotation.z = 0.72 * Math.cos(age * 0.385) * Math.exp(-age * 0.043);
  s.rod([0, 0, 0], [0, -0.382, 0], 0.015, brass, charm);
  s.ring([0, -0.485, 0], 0.125, 0.022, gold, charm, true);
  s.ball([0, -0.487, 0], [0.056, 0.056, 0.028], ruby, charm);
  return g;
}
export function receipt(s: Stage, pos: V, lines: string[], parent?: Node) {
  const g = s.group(pos, parent);
  s.box([0, 0, 0], [2.22, 0.028, 2.88], paper, g);
  s.box([0, 0.016, -0.77], [1.83, 0.003, 0.017], oak, g);
  lines.forEach((line, i) =>
    s.print(line, [0, 0.02, -1.093 + i * 0.46], 1.94, g, i === 0 ? oak : ink),
  );
  return g;
}
export function scale(s: Stage, pos: V, reading: string) {
  const g = s.group(pos);
  s.box([0, 0.13, 0], [3.4, 0.26, 3.65], ink, g, true);
  s.disk([0, 0.31, -0.28], 1.37, 0.12, silver, g);
  s.ring([0, 0.38, -0.28], 1.326, 0.022, ink, g);
  s.box([0, 0.268, 1.444], [1.82, 0.02, 0.51], "#b7d1af", g);
  s.print(reading, [0, 0.287, 1.44], 1.68, g);
  return g;
}
export function sleeve(s: Stage, pos: V, parent?: Node) {
  const g = s.group(pos, parent);
  s.box([0, 0, 0], [1.36, 0.034, 1.6], paper, g, true);
  coin(s, [0, 0.051, -0.11], g);
  s.box([0, 0.02, 0.574], [1.25, 0.005, 0.025], brass, g);
  return g;
}
export function pouch(s: Stage, pos: V) {
  const g = s.group(pos);
  s.box([0, 0.12, 0], [2.1, 0.24, 2.62], oak, g, true);
  s.box([0, 0.26, -0.91], [2.08, 0.08, 0.78], oak, g, true);
  s.disk([0, 0.31, -0.72], 0.097, 0.037, brass, g);
  s.ring([0, 0.244, 0.25], 0.51, 0.012, brass, g);
  return g;
}
