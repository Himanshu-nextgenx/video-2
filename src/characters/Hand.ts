import * as T from "three";
import { Stage, Node, V, PI } from "../components/Stage";
import { gold, skin, velvet } from "../theme/palette";

// Elliptical loft through the thenar pad, metacarpals and wrist.
// Sections give axial position, centre height, depth and half-width.
type Section = [number, number, number, number];
function loft(sections: Section[], finger = false) {
  const vertices: number[] = [],
    triangles: number[] = [],
    uv: number[] = [],
    count = 24;
  sections.forEach(([x, cy, h, w], i) => {
    for (let j = 0; j <= count; j++) {
      const a = (2 * PI * j) / count,
        idx = i * (count + 1) + j;
      const top = Math.cos(a),
        lateral = Math.sin(a);
      const tendon = finger
        ? 0
        : Math.cos(12 * lateral) * 0.006 * Math.max(0, top);
      vertices.push(x, cy + h * top + tendon, w * lateral);
      uv.push(i / (sections.length - 1), j / count);
      if (i && j) {
        const k = idx - count - 1;
        triangles.push(k - 1, k, idx, k - 1, idx, idx - 1);
      }
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(triangles);
  geo.computeVertexNormals();
  return geo;
}
function digitSkin() {
  const geo = loft(
    [
      [0, 0, 0.087, 0.092],
      [0.12, 0.005, 0.084, 0.09],
      [0.28, 0, 0.073, 0.082],
      [0.34, 0.002, 0.077, 0.083],
      [0.37, 0.003, 0.075, 0.08],
      [0.389, 0, 0.071, 0.079],
      [0.45, 0.001, 0.07, 0.078],
      [0.54, 0, 0.064, 0.072],
      [0.588, 0, 0.067, 0.073],
      [0.603, 0, 0.064, 0.072],
      [0.65, -0.004, 0.064, 0.073],
      [0.715, -0.006, 0.057, 0.068],
      [0.75, -0.01, 0.047, 0.058],
      [0.774, -0.011, 0.032, 0.039],
      [0.785, -0.012, 0.002, 0.003],
    ],
    true,
  );
  const indices: number[] = [],
    weights: number[] = [];
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      joint = x < 0.49 ? 0 : 1;
    const mix = T.MathUtils.smoothstep(
      x,
      joint ? 0.51 : 0.28,
      joint ? 0.68 : 0.46,
    );
    indices.push(joint, joint + 1, 0, 0);
    weights.push(1 - mix, mix, 0, 0);
  }
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(indices, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  return geo;
}
export function hand(
  s: Stage,
  pos: V,
  side = 1,
  curl = 0.2,
  sleeve = velvet,
  parent?: Node,
  pinch = 0,
) {
  const g = s.group(pos, parent);
  g.scale.x = side;
  const palm = s.geo("palm", () =>
    loft([
      [0.635, 0.132, 0.071, 0.256],
      [0.676, 0.148, 0.102, 0.31],
      [0.735, 0.156, 0.128, 0.348],
      [0.817, 0.17, 0.143, 0.361],
      [0.939, 0.18, 0.15, 0.358],
      [1.08, 0.184, 0.163, 0.341],
      [1.22, 0.191, 0.157, 0.298],
      [1.35, 0.196, 0.149, 0.26],
      [1.54, 0.201, 0.158, 0.251],
      [1.88, 0.221, 0.18, 0.272],
      [2.51, 0.249, 0.224, 0.302],
    ]),
  );
  s.mesh(palm, [0, 0, 0], [1, 1, 1], skin, g);
  s.rod([1.96, 0.223, 0], [5.07, 0.37, 0], 0.306, sleeve, g);
  for (let j = 0; j < 3; j++) {
    const band = s.ring([1.68 + j * 0.077, 0.213, 0], 0.278, 0.018, gold, g);
    band.rotation.z = PI / 2;
    band.scale.x *= 0.78;
  }
  const geo = s.geo("flexor-skin", digitSkin);
  for (let i = 0; i < 5; i++) {
    const thumb = i === 4;
    const mount = s.group(
      thumb
        ? [1.141, 0.16 - 0.104 * pinch, 0.201]
        : [0.747, 0.145, (i - 1.5) * 0.165],
      g,
    );
    mount.rotation.y = thumb
      ? -PI + 0.71 - 0.38 * curl - 0.468 * pinch
      : PI + (i - 1.48) * 0.068;
    mount.scale.set(
      [0.754, 0.936, 1, 0.921, 1.085 + 0.21 * pinch][i],
      thumb ? 1.39 : i === 0 ? 0.85 : 1,
      thumb ? 1.29 : i === 0 ? 0.86 : 1,
    );
    const mesh = new T.SkinnedMesh(geo, s.mat(skin));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const root = new T.Bone(),
      pip = new T.Bone(),
      dip = new T.Bone();
    root.add(pip);
    pip.add(dip);
    pip.position.x = 0.362;
    dip.position.x = 0.227;
    mesh.add(root);
    mesh.bind(new T.Skeleton([root, pip, dip]));
    mount.add(mesh);
    s.skeletons.push(mesh.skeleton);
    const closed = curl * [0.78, 0.66, 0.58, 0.48, 0.68][i];
    root.rotation.z = 0.04 + closed * 0.32;
    pip.rotation.z = -closed * 0.68 - 0.07;
    dip.rotation.z = -closed * 0.37 - 0.062;
    if (thumb && pinch) {
      root.rotation.z = -0.12 * pinch;
      pip.rotation.z = -0.078 * pinch;
      dip.rotation.z = 0.24 * pinch;
      mount.rotation.x = -pinch * 1.72;
    }
    const nail = s.ball(
      [0.11, 0.051, 0],
      [0.073, 0.012, 0.049],
      "#d79c81",
      dip,
    );
    nail.rotation.z = -0.12;
    s.ball([0.164, 0.043, 0], [0.014, 0.007, 0.04], "#e7b79a", dip);
  }
  return g;
}
