// High-desert terrain for the observatory: a broad summit where the dome
// stands, slopes that fall away, and ranges on the horizon. Shaped by
// layered noise; the near patch is fine, the far ring is coarse and lost in
// haze. Coordinates: metres, +Y up, the dome at the origin.
import * as THREE from "three";
import { ImprovedNoise } from "three/examples/jsm/math/ImprovedNoise.js";

const perlin = new ImprovedNoise();
const n2 = (x: number, z: number, s: number) => perlin.noise(x * s, z * s, 0.37);

export function fbm(x: number, z: number, s: number, oct: number, ridged = false) {
  let a = 1, f = s, v = 0, t = 0;
  for (let i = 0; i < oct; i++) {
    let n = n2(x, z, f);
    if (ridged) n = 1 - Math.abs(n) * 1.8;
    v += n * a; t += a; a *= 0.5; f *= 2.07;
  }
  return v / t;
}

/** height of the ground at (x, z) */
export function heightAt(x: number, z: number) {
  const r = Math.hypot(x, z);
  // summit: gentle dome falling away, with a ridge line running east-west
  let h = -Math.pow(Math.min(Math.max(r - 16, 0), 1100), 1.18) * 0.16 - Math.min(Math.abs(z), 600) * 0.05;
  h += fbm(x + 300, z, 0.012, 5) * 9 * Math.min(1, r / 60);
  h += fbm(x, z, 0.06, 3) * 1.4 * Math.min(1, r / 18) + fbm(x + 50, z, 0.22, 2) * 0.25 * Math.min(1, r / 10);
  // distant ranges climb out of the haze
  const far = Math.min(1, Math.max(0, (r - 700) / 2200));
  h += far * (fbm(x * 0.8, z * 0.8 + 900, 0.00042, 6, true) * 1200 + 350);
  // flatten the pad the observatory stands on
  const pad = Math.min(1, Math.max(0, (r - 6) / 7));
  return h * pad - 0.02;
}

function patch(size: number, seg: number, holeR: number, color: THREE.Color) {
  const g = new THREE.PlaneGeometry(size, size, seg, seg);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    let y = heightAt(x, z);
    if (holeR > 0 && Math.hypot(x, z) < holeR) y -= 60;   // far patch tucks under the near one
    pos.setY(i, y);
    const tone = 0.8 + 0.35 * fbm(x, z, 0.02, 3) + 0.15 * fbm(x, z, 0.3, 2);
    col[i * 3] = color.r * tone; col[i * 3 + 1] = color.g * tone; col[i * 3 + 2] = color.b * tone;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** adds fine, world-anchored grain to a ground material so it holds up close */
export function groundDetail(mat: THREE.MeshStandardMaterial, scale = 1) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vGP;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvGP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vGP;
        float gh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float gn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(gh(i),gh(i+vec2(1,0)),f.x), mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x), f.y); }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec2 q = vGP.xz * ${scale.toFixed(2)};
        float g = gn(q * 1.7) * 0.45 + gn(q * 6.3) * 0.3 + gn(q * 23.0) * 0.25;
        float pebbles = smoothstep(0.72, 0.9, gn(q * 3.1 + 7.0));
        diffuseColor.rgb *= 0.72 + 0.5 * g - 0.18 * pebbles;`,
      );
  };
  return mat;
}

function rocks(count: number, mat: THREE.Material) {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    v.multiplyScalar(0.75 + 0.5 * Math.abs(perlin.noise(v.x * 1.7, v.y * 1.7, v.z * 1.7)));
    v.y *= 0.55;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < count; i++) {
    const a = rnd() * Math.PI * 2, r = 13 + Math.pow(rnd(), 0.7) * 70;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const s = 0.08 + Math.pow(rnd(), 4) * 0.9;
    e.set(rnd() * 3, rnd() * 3, rnd() * 3);
    q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, heightAt(x, z) + s * 0.15, z), q, new THREE.Vector3(s * (0.8 + rnd() * 0.6), s, s * (0.8 + rnd() * 0.6)));
    mesh.setMatrixAt(i, m);
  }
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createTerrain(mobile: boolean) {
  const group = new THREE.Group();
  const base = new THREE.Color(0.085, 0.075, 0.066);
  const mat = groundDetail(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
  const near = new THREE.Mesh(patch(1400, mobile ? 150 : 240, 0, base), mat);
  const far = new THREE.Mesh(patch(24000, mobile ? 110 : 180, 650, base), mat);
  far.matrixAutoUpdate = false;
  near.matrixAutoUpdate = false;
  near.receiveShadow = true;
  group.add(near, far);
  group.add(rocks(mobile ? 120 : 260, new THREE.MeshStandardMaterial({ color: 0x15130f, roughness: 0.95 })));
  return group;
}
