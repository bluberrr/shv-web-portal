// Shaders for the Apeiron film: the real sky, Earth, its atmosphere, the
// engine plume and the steam cloud at liftoff.
import * as THREE from "three";

/* ------------------------------------------------------------------ sky */
// The background is NASA's Deep Star Maps 2020 (celestial coordinates,
// RA 0h at the centre, RA increasing to the left as seen from inside).
// Ground scenes place it for a real latitude and sidereal time, so the
// stars sit where they would really be and turn about the real pole.
// World axes in ground scenes: +Y up, -Z south, +Z north, +X west.

export function skyMaterial(map: THREE.Texture) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    uniforms: {
      uMap: { value: map },
      uMode: { value: 0 },
      uLat: { value: -24.6 * (Math.PI / 180) },
      uLST: { value: 0 },
      uRot: { value: new THREE.Matrix3() },
      uStar: { value: 1 },
      uAirglow: { value: 1 },
      uDawn: { value: 0 },
      uSun: { value: new THREE.Vector3(0, -0.1, -1).normalize() },
      uAlt: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz);
        vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform int uMode;
      uniform float uLat, uLST, uStar, uAirglow, uDawn, uAlt;
      uniform mat3 uRot;
      uniform vec3 uSun;
      varying vec3 vDir;
      const float PI = 3.141592653589793;
      void main() {
        vec3 d = normalize(vDir);
        float ra, dec;
        if (uMode == 0) {
          float E = -d.x, N = d.z, U = d.y;
          float sl = sin(uLat), cl = cos(uLat);
          dec = asin(clamp(N * cl + U * sl, -1.0, 1.0));
          float H = atan(-E, U * cl - N * sl + 1e-6);
          ra = uLST - H;
        } else {
          vec3 c = uRot * d;
          dec = asin(clamp(c.z, -1.0, 1.0));
          ra = atan(c.y, c.x + 1e-6);
        }
        vec2 uv = vec2(fract(0.5 - ra / (2.0 * PI)), 0.5 + dec / PI);
        vec3 stars = texture2D(uMap, uv).rgb;
        float U = d.y;
        vec3 col;
        if (uMode == 0) {
          // atmospheric extinction near the horizon, and a faint green airglow band
          float ext = smoothstep(-0.03, 0.35, U);
          float horizon = exp(-max(U, 0.0) * 9.0);
          vec3 glow = vec3(0.010, 0.020, 0.017) * horizon * uAirglow;
          // dawn: a real gradient from the sun's side, darkening as the rocket climbs
          float sd = dot(normalize(vec3(d.x, max(d.y, 0.0) + 1e-4, d.z)), uSun);
          vec3 zen = vec3(0.006, 0.014, 0.045);
          vec3 band = mix(vec3(0.05, 0.075, 0.17), vec3(0.95, 0.46, 0.22), pow(clamp(sd * 0.5 + 0.5, 0.0, 1.0), 5.0));
          float t = pow(1.0 - clamp(U, 0.0, 1.0), 5.0);
          vec3 dawn = mix(zen, band, t) + vec3(1.0, 0.55, 0.3) * pow(max(sd, 0.0), 24.0) * 0.35 * t;
          dawn *= (1.0 - uAlt);
          float dawnLum = dot(dawn, vec3(0.3, 0.6, 0.1)) * uDawn;
          float starVis = ext * clamp(1.0 - dawnLum * 9.0, 0.0, 1.0);
          col = stars * uStar * starVis + glow * (1.0 - uDawn) + dawn * uDawn;
          if (U < 0.0) col = mix(col, vec3(0.004, 0.005, 0.008) + dawn * uDawn * 0.25, smoothstep(0.0, -0.04, U));
        } else {
          col = stars * uStar;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

/* ---------------------------------------------------------------- earth */
// Day colour and city lights are latitude-longitude maps reprojected from
// NASA's Blue Marble (centred on India) and Black Marble globe images.
export function earthMaterial(day: THREE.Texture, lights: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDay: { value: day },
      uLights: { value: lights },
      uSun: { value: new THREE.Vector3(1, 0, 0) },
      uLightsGain: { value: 2.2 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vObj; varying vec3 vN; varying vec3 vW;
      void main() {
        vObj = normalize(position);
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uDay, uLights; uniform vec3 uSun; uniform float uLightsGain;
      varying vec3 vObj; varying vec3 vN; varying vec3 vW;
      const float PI = 3.141592653589793;
      void main() {
        float lat = asin(clamp(vObj.y, -1.0, 1.0));
        float lon = atan(vObj.x, vObj.z + 1e-6);
        vec2 uv = vec2(lon / (2.0 * PI) + 0.5, lat / PI + 0.5);
        vec3 day = texture2D(uDay, uv).rgb;
        float lights = texture2D(uLights, uv).r;
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        float ndl = dot(N, uSun);
        float lit = smoothstep(-0.06, 0.16, ndl);
        vec3 col = day * (max(ndl, 0.0) * 1.15 + 0.015) * lit;
        // ocean sun glint: water is the blue-dominant, darker part of the map
        float ocean = smoothstep(0.02, 0.10, day.b - max(day.r, day.g)) * (1.0 - smoothstep(0.35, 0.6, dot(day, vec3(0.33))));
        vec3 H = normalize(uSun + V);
        col += vec3(1.0, 0.92, 0.8) * pow(max(dot(N, H), 0.0), 140.0) * ocean * 0.9 * lit;
        // city lights on the night side, warm sodium colour
        col += vec3(1.0, 0.72, 0.42) * lights * uLightsGain * (1.0 - smoothstep(-0.12, 0.05, ndl));
        // a thin warm band along the terminator
        col += vec3(0.35, 0.12, 0.04) * day * exp(-abs(ndl) * 18.0) * 0.6;
        // haze toward the limb on the sunlit side
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        col = mix(col, vec3(0.32, 0.55, 1.0) * max(ndl + 0.1, 0.0), rim * 0.55);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

export function atmosphereMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.BackSide,
    uniforms: { uSun: { value: new THREE.Vector3(1, 0, 0) }, uCenter: { value: new THREE.Vector3() }, uR: { value: 1 } },
    vertexShader: /* glsl */ `
      varying vec3 vW; varying vec3 vN;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSun; uniform vec3 uCenter; uniform float uR;
      varying vec3 vW; varying vec3 vN;
      void main() {
        vec3 V = normalize(vW - cameraPosition);
        // closest approach of the view ray to the planet centre, relative to the surface
        vec3 oc = uCenter - cameraPosition;
        float tca = dot(oc, V);
        float d = sqrt(max(dot(oc, oc) - tca * tca, 0.0));
        float h = (d - uR) / (uR * 0.025);              // 0 at the surface, 1 at the top of the shell
        if (h < -0.02) discard;
        float dens = exp(-max(h, 0.0) * 4.0) * smoothstep(1.0, 0.6, h);
        vec3 P = cameraPosition + V * tca;
        float sunSide = dot(normalize(P - uCenter), uSun);
        float day = smoothstep(-0.25, 0.25, sunSide);
        vec3 blue = vec3(0.30, 0.55, 1.0);
        vec3 dusk = vec3(1.0, 0.45, 0.18);
        vec3 c = mix(dusk, blue, smoothstep(-0.05, 0.3, sunSide)) * dens * (day + 0.04);
        gl_FragColor = vec4(c * 1.4, 1.0);
      }`,
  });
}

/* ---------------------------------------------------------------- plume */
// An engine exhaust: nested glowing volumes on an open cylinder. The radius
// follows a profile (tight for an aerospike near the ground, opening wide
// in thin air), with brightness that falls along the length and flickers.
export function plumeMaterial(core: THREE.Color, edge: THREE.Color) {
  return new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uI: { value: 0 },
      uCore: { value: core },
      uEdge: { value: edge },
      uR0: { value: 0.8 },
      uR1: { value: 1.3 },
      uLen: { value: 26 },
      uBloom: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uR0, uR1, uLen, uBloom, uTime;
      varying float vS; varying vec3 vN; varying vec3 vW;
      void main() {
        float s = clamp(-position.y, 0.0, 1.0);              // 0 at the nozzle, 1 at the tail
        float r = mix(uR0, uR1, pow(s, 0.7)) + uBloom * s * s * 6.0;
        r *= 1.0 + 0.04 * sin(s * 40.0 - uTime * 30.0);
        vec3 p = vec3(normalize(vec2(position.x, position.z) + 1e-5).x * r, -s * uLen, normalize(vec2(position.x, position.z) + 1e-5).y * r);
        vS = s;
        vN = normalize(mat3(modelMatrix) * vec3(p.x, 0.0, p.z));
        vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uI; uniform vec3 uCore, uEdge;
      varying float vS; varying vec3 vN; varying vec3 vW;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(cameraPosition - vW);
        float facing = abs(dot(normalize(vN), V));
        float body = pow(facing, 1.6);
        float along = pow(1.0 - vS, 1.4) * smoothstep(0.0, 0.03, vS + 0.01);
        float n = noise(vec2(atan(vN.z, vN.x) * 3.0, vS * 14.0 - uTime * 9.0));
        float diamonds = 0.85 + 0.15 * sin(vS * 60.0);
        float a = body * along * (0.65 + 0.5 * n) * diamonds * uI;
        vec3 c = mix(uCore, uEdge, smoothstep(0.0, 0.55, vS) * (1.0 - facing * 0.5));
        gl_FragColor = vec4(c * a, 1.0);
      }`,
  });
}

/* ---------------------------------------------------------------- steam */
// Billboarded puffs for the water-deluge steam at liftoff. Shape comes from
// layered noise so no two puffs look alike; colour mixes the flame light
// with the cold dawn ambient.
/** tileable fractal noise, baked once, for the steam puffs */
function bakedNoise(size = 128) {
  const data = new Uint8Array(size * size * 4);
  const lat = (k: number) => {
    const g = new Float32Array(k * k);
    for (let i = 0; i < g.length; i++) g[i] = Math.random();
    return (x: number, y: number) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const at = (a: number, b: number) => g[((b % k) + k) % k * k + (((a % k) + k) % k)];
      const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * sx;
      const bot = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * sx;
      return top + (bot - top) * sy;
    };
  };
  const oct = [4, 8, 16, 32, 64].map((k) => ({ k, f: lat(k) }));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let v = 0, a = 0.5;
      for (const o of oct) { v += a * o.f((x / size) * o.k, (y / size) * o.k); a *= 0.5; }
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = Math.round(v * 255);
      data[i + 3] = 255;
    }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export function steamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uAmb: { value: new THREE.Color(0.32, 0.36, 0.46) },
      uFire: { value: new THREE.Color(1.6, 0.8, 0.35) },
      uFireI: { value: 0 },
      uTime: { value: 0 },
      uNoise: { value: bakedNoise() },
    },
    vertexShader: /* glsl */ `
      attribute vec4 iPos;     // xyz, size
      attribute vec4 iMisc;    // alpha, rotation, fireTint, seed
      varying vec2 vUv; varying vec4 vMisc; varying float vFade;
      void main() {
        vUv = uv; vMisc = iMisc;
        vFade = smoothstep(4.0, 30.0, distance(cameraPosition, iPos.xyz) - iPos.w * 0.5);
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float c = cos(iMisc.y), s = sin(iMisc.y);
        vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iPos.w;
        vec3 w = iPos.xyz + right * q.x + up * q.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uAmb, uFire; uniform float uFireI, uTime; uniform sampler2D uNoise;
      varying vec2 vUv; varying vec4 vMisc; varying float vFade;
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;
        float n = texture2D(uNoise, p * 0.75 + vMisc.w * 3.7 + uTime * 0.0125).r;
        float shape = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.9);
        float a = shape * vMisc.x * vFade;
        if (a < 0.003) discard;
        float shade = 0.6 + 0.4 * (p.y + 0.5);
        vec3 c = uAmb * (0.55 + 0.5 * n) * shade + uFire * uFireI * vMisc.z * (0.35 + 0.65 * n) * (1.0 - p.y);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
  });
}
