import { Lens } from "./Lens";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  gold,
  silver,
  brass,
  ruby,
  glass,
  oak,
  velvet,
  ink,
  skin,
} from "../theme/palette";
import { clock, Beat } from "../utils/timing";
export type V = [number, number, number];
export type Node = T.Object3D;
export const PI = Math.PI;
export class Stage {
  focus = 1;
  lens?: Lens;
  skeletons: T.Skeleton[] = [];
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(34, 16 / 9, 0.02, 180);
  sun = new T.DirectionalLight(0xffe0b1, 2.35);
  renderer: T.WebGLRenderer;
  geometry = new Map<string, T.BufferGeometry>();
  materials = new Map<string, T.Material>();
  maps = new Map<string, T.Texture>();
  env: T.WebGLRenderTarget;
  constructor(canvas: HTMLCanvasElement) {
    const r = (this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      preserveDrawingBuffer: true,
    }));
    r.setSize(1920, 1080, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFShadowMap;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.08;
    const env = this.map("studio", 1024, 512, (g, w, h) => {
      g.fillStyle = "#30231d";
      g.fillRect(0, 0, w, h);
      for (const [x, y, a, b, color] of [
        [0, 0, 1024, 170, "#a98969"],
        [90, 100, 145, 212, "#fff9ee"],
        [400, 10, 25, 290, "#ffffff"],
        [620, 95, 220, 146, "#f5faff"],
        [900, 120, 41, 230, "#ffdb93"],
        [0, 285, 1024, 64, "#120e10"],
      ] as const) {
        g.fillStyle = color;
        g.fillRect(x, y, a, b);
      }
    });
    env.mapping = T.EquirectangularReflectionMapping;
    const gen = new T.PMREMGenerator(r);
    this.env = gen.fromEquirectangular(env);
    gen.dispose();
    this.scene.environment = this.env.texture;
    this.scene.environmentIntensity = 1.25;
    this.sun.shadow.radius = 3;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
  }
  map(
    key: string,
    w: number,
    h: number,
    paint: (g: CanvasRenderingContext2D, w: number, h: number) => void,
  ) {
    if (!this.maps.has(key)) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      paint(c.getContext("2d")!, w, h);
      const m = new T.CanvasTexture(c);
      m.colorSpace = T.SRGBColorSpace;
      m.anisotropy = 4;
      this.maps.set(key, m);
    }
    return this.maps.get(key)!;
  }
  mat(color: string) {
    if (!this.materials.has(color)) {
      const metal = [gold, silver, brass].includes(color);
      const m = new T.MeshStandardMaterial({
        color,
        metalness: metal ? 1 : color === ruby ? 0.36 : 0,
        roughness: metal ? 0.23 : color === ruby ? 0.08 : 0.69,
        envMapIntensity: metal ? 2.4 : 0.55,
      });
      if (color === glass) {
        m.transparent = true;
        m.opacity = 0.21;
        m.depthWrite = false;
        m.roughness = 0.07;
      }
      if ([velvet, oak, gold, skin, "#913325", "#28445d"].includes(color)) {
        const pattern = this.map(color, 512, 512, (g, w, h) => {
          const data = g.createImageData(w, h);
          let seed = 63;
          for (let i = 0; i < w * h; i++) {
            seed = (seed * 16807) % 2147483647;
            const x = i % w,
              y = Math.floor(i / w),
              n = seed / 2147483647;
            const grain =
              color === oak
                ? Math.sin(
                    0.42 * y +
                      2 * Math.cos(y * 0.092 + 0.013 * x) +
                      Math.sin(0.036 * x + 0.06 * y),
                  ) *
                    15 +
                  10 * Math.cos(y * 0.036 + 0.005 * x)
                : color === velvet
                  ? 7 * Math.sin(x * 2.5) * Math.cos(y * 2.4)
                  : 0;
            const level = Math.min(255, 219 + grain + n * 34);
            data.data.set([level, level, level, 255], 4 * i);
          }
          g.putImageData(data, 0, 0);
        });
        m.bumpMap = pattern;
        m.bumpScale = color === gold ? 0.001 : color === skin ? 0.0017 : 0.006;
        if (color !== gold) {
          m.map = pattern;
          m.roughness = color === skin ? 0.58 : color === oak ? 0.52 : 0.85;
        }
      }
      this.materials.set(color, m);
    }
    return this.materials.get(color)!;
  }
  geo(k: string, create: () => T.BufferGeometry) {
    if (!this.geometry.has(k)) this.geometry.set(k, create());
    return this.geometry.get(k)!;
  }
  group(pos: V = [0, 0, 0], parent: Node = this.scene) {
    const o = new T.Group();
    o.position.set(...pos);
    parent.add(o);
    return o;
  }
  mesh(
    geo: T.BufferGeometry,
    pos: V,
    size: V,
    color: string | T.Material,
    parent: Node = this.scene,
  ) {
    const o = new T.Mesh(
      geo,
      typeof color === "string" ? this.mat(color) : color,
    );
    o.position.set(...pos);
    o.scale.set(...size);
    o.castShadow = color !== glass;
    o.receiveShadow = true;
    parent.add(o);
    return o;
  }
  box(pos: V, size: V, color: string, parent?: Node, round = false) {
    return this.mesh(
      this.geo(round ? "round" : "box", () =>
        round ? new RoundedBoxGeometry(1, 1, 1, 2, 0.085) : new T.BoxGeometry(),
      ),
      pos,
      size,
      color,
      parent,
    );
  }
  ball(pos: V, size: V, color: string, parent?: Node) {
    return this.mesh(
      this.geo("ball", () => new T.SphereGeometry(1, 32, 20)),
      pos,
      size,
      color,
      parent,
    );
  }
  disk(pos: V, r: number, h: number, color: string, parent?: Node) {
    return this.mesh(
      this.geo("disk", () => new T.CylinderGeometry(1, 1, 1, 80)),
      pos,
      [r, h, r],
      color,
      parent,
    );
  }
  ring(
    pos: V,
    r: number,
    t: number,
    color: string,
    parent?: Node,
    vertical = false,
  ) {
    const ratio = +(t / r).toFixed(4);
    const o = this.mesh(
      this.geo("tor" + ratio, () => new T.TorusGeometry(1, ratio, 14, 104)),
      pos,
      [r, r, r],
      color,
      parent,
    );
    if (!vertical) o.rotation.x = -PI / 2;
    return o;
  }
  rod(a: V, b: V, r: number, color: string, parent?: Node) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const o = this.mesh(
      this.geo("rod", () => new T.CylinderGeometry(1, 1, 1, 36)),
      [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2],
      [r, v.length(), r],
      color,
      parent,
    );
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    return o;
  }
  print(
    text: string,
    pos: V,
    width: number,
    parent?: Node,
    color = ink,
    flat = true,
  ) {
    const k = "type" + text + color;
    if (!this.materials.has(k)) {
      const tex = this.map(k, 1024, 160, (g) => {
        g.fillStyle = color;
        g.font = "600 112px Georgia, serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(text, 512, 80, 1000);
      });
      this.materials.set(
        k,
        new T.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
    }
    const o = this.mesh(
      this.geo("flat", () => new T.PlaneGeometry()),
      pos,
      [width, width * 0.15625, 1],
      this.materials.get(k)!,
      parent,
    );
    o.castShadow = false;
    if (flat) o.rotation.x = -PI / 2;
    return o;
  }
  view(eye: V, at: V = [0, 0, 0], fov = 34) {
    this.focus = new T.Vector3(...eye).distanceTo(new T.Vector3(...at));
    this.camera.position.set(...eye);
    this.camera.fov = fov;
    this.camera.lookAt(...at);
    this.camera.updateProjectionMatrix();
  }
  begin(b: Beat, frame: number) {
    this.skeletons.forEach((x) => x.dispose());
    this.skeletons.length = 0;
    const s = this.scene;
    s.clear();
    s.background = new T.Color("#38231e");
    const time = clock(b, frame);
    s.add(
      new T.HemisphereLight(0xffeee0, 0x9f7965, 1.17),
      this.sun,
      this.sun.target,
    );
    const wide = ["3.07", "4.01", "4.02", "4.03", "4.04", "4.05"].includes(
      b.id,
    );
    const scale = wide ? 20 : 7;
    Object.assign(this.sun.shadow.camera, {
      left: -scale,
      right: scale,
      top: scale,
      bottom: -scale,
      far: 90,
    });
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0002;
    this.sun.shadow.normalBias = 0.012;
    this.sun.position.set(-scale * 1.2, scale * 1.7, scale * 0.65);
    this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = 2.35;
    this.scene.environmentRotation.y = 0.2 * Math.sin(time.t * 0.58);
    this.view([0.5, 5, 6], [0, 0.2, 0]);
    return time;
  }
  draw(id: string) {
    if (
      [
        "1.02",
        "1.05",
        "1.06",
        "2.02",
        "3.03",
        "4.07",
        "5.01",
        "5.06",
        "6.02",
        "6.10",
        "8.05",
      ].includes(id)
    ) {
      this.lens ??= new Lens();
      this.lens.draw(this.renderer, this.scene, this.camera, this.focus);
    } else this.renderer.render(this.scene, this.camera);
  }
  dispose() {
    this.lens?.dispose();
    this.skeletons.forEach((x) => x.dispose());
    this.geometry.forEach((m) => m.dispose());
    this.materials.forEach((m) => m.dispose());
    this.maps.forEach((m) => m.dispose());
    this.sun.shadow.dispose();
    this.env.dispose();
    this.renderer.dispose();
  }
}
export type Time = ReturnType<typeof clock>;
export type Chapter = (s: Stage, time: Time) => void;
