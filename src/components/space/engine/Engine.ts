// The Apeiron film. One WebGL canvas, four worlds, driven by scroll.
//
//  ground  a real night sky over a high-desert summit; the dome opens and a
//          1 m telescope slews to Webb's first deep field (SMACS 0723) and
//          tracks it as the sky turns
//  launch  the SHV launcher concept on the pad before dawn, liftoff, staging
//  orbit   the upper stage over Earth, fairing release, satellite deploy
//  (the deep field itself is a DOM layer over the canvas)
//
// All models were built for SHV; textures are NASA public-domain imagery.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { Pass } from "three/examples/jsm/postprocessing/Pass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { atmosphereMaterial, earthMaterial, plumeMaterial, skyMaterial, steamMaterial } from "./materials";
import { createTerrain, fbm, groundDetail, heightAt } from "./terrain";
import { clamp, damp, DEG, easeIn, lerp, smooth, smoother, span } from "./math";
import { CHASE, frameAt, T, type Frame, type SceneId } from "./timeline";

const BASE = "/space";

export type EngineOptions = {
  mobile: boolean;
  reduced: boolean;
  onFrame?: (f: Frame, p: number) => void;
  onReady?: () => void;
};

type Layer = { scene: THREE.Scene; camera: THREE.PerspectiveCamera; clearDepth?: boolean };

/** renders a list of scene/camera layers into the composer's buffer */
class LayersPass extends Pass {
  layers: Layer[] = [];
  constructor() {
    super();
    this.needsSwap = false;
  }
  render(renderer: THREE.WebGLRenderer, _write: THREE.WebGLRenderTarget, read: THREE.WebGLRenderTarget) {
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(this.renderToScreen ? null : read);
    renderer.setClearColor(0x000000, 1);
    renderer.clear(true, true, true);
    for (const l of this.layers) {
      if (l.clearDepth) renderer.clearDepth();
      renderer.render(l.scene, l.camera);
    }
    renderer.autoClear = auto;
  }
}

const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------- astronomy */
// SMACS 0723 (Webb's first deep field)
const TARGET = { ra: (7 + 23 / 60 + 19.5 / 3600) * 15 * DEG, dec: -(73 + 27 / 60 + 15 / 3600) * DEG };
const LAT = -24.6 * DEG; // a dark high-desert site in the southern hemisphere
const ALT_KM = 2200; // camera altitude in the orbit scene
const ORBIT_END_PITCH = 14;
const ORBIT_END_YAW = -36;

/** world direction of an object at (ra, dec) for latitude lat and sidereal time lst.
 *  world: +Y up, -Z south, +Z north, +X west */
function altAzDir(ra: number, dec: number, lst: number, lat: number) {
  const H = lst - ra;
  const E = -Math.cos(dec) * Math.sin(H);
  const N = Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.cos(H) * Math.sin(lat);
  const U = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(H) * Math.cos(lat);
  return v3(-E, U, N).normalize();
}

/* ================================================================ engine */
export class ApeironEngine {
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private layers = new LayersPass();
  private bloom: UnrealBloomPass;
  private clock = new THREE.Clock();
  private raf = 0;
  private opts: EngineOptions;
  private target = 0;
  private p = 0;
  private pointer = new THREE.Vector2();
  private pointerS = new THREE.Vector2();
  private loader: GLTFLoader;
  private tex = new THREE.TextureLoader();
  private pmrem: THREE.PMREMGenerator;
  private ready: Record<SceneId, boolean> = { ground: false, deep: true, launch: false, orbit: false };
  private disposed = false;
  private time = 0;
  // performance
  private maxPR = 1;
  private quality = 1;                       // 0.55..1, scales the pixel ratio to hold the frame rate
  private size = { w: 0, h: 0, pr: 0 };
  private ft = { sum: 0, n: 0, slow: 0, fast: 0 };
  private lastP = -1;
  private idleFrame = 0;
  private shadowClock = 0;
  private scrolling = 0;                     // seconds since the last scroll input

  // ground
  private gScene = new THREE.Scene();
  private gCam = new THREE.PerspectiveCamera(38, 1, 0.1, 40000);
  private gSky!: THREE.ShaderMaterial;
  private n: Record<string, THREE.Object3D> = {};
  private redLight = new THREE.SpotLight(0xff2a12, 0, 14, 80 * DEG, 0.7, 2);
  private scopeAxis = v3(0, 3.87, 0);

  // launch
  private lScene = new THREE.Scene();
  private lCam = new THREE.PerspectiveCamera(36, 1, 0.5, 120000);
  private lSky!: THREE.ShaderMaterial;
  private rocket?: THREE.Object3D;
  private r: Record<string, THREE.Object3D> = {};
  private plume1?: THREE.Mesh;
  private plume1b?: THREE.Mesh;
  private plume2?: THREE.Mesh;
  private plumeLight = new THREE.PointLight(0xff9a50, 0, 90, 2);
  private steam?: { mesh: THREE.Mesh; pos: Float32Array; misc: Float32Array; vel: Float32Array; born: Float32Array; mat: THREE.ShaderMaterial };
  private ground?: THREE.Mesh;

  // orbit
  private oBg = new THREE.Scene();
  private oFg = new THREE.Scene();
  private oCamBg = new THREE.PerspectiveCamera(40, 1, 50, 200000);
  private oCam = new THREE.PerspectiveCamera(40, 1, 0.05, 4000);
  private oSky!: THREE.ShaderMaterial;
  private earth?: THREE.Mesh;
  private atmo?: THREE.Mesh;
  private stage2?: THREE.Object3D;
  private sat?: THREE.Object3D;
  private s: Record<string, THREE.Object3D> = {};
  private sunDir = v3(0.86, 0.5, -0.1).normalize();

  constructor(private canvas: HTMLCanvasElement, opts: EngineOptions) {
    this.opts = opts;
    // the canvas never needs its own antialiasing: the composer's buffer carries MSAA where it is worth it
    const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", alpha: false, stencil: false });
    this.maxPR = Math.min(window.devicePixelRatio || 1, opts.mobile ? 1.25 : 1.75);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.shadowMap.autoUpdate = false;          // re-rendered only when something that casts a shadow moves
    this.renderer = r;
    this.pmrem = new THREE.PMREMGenerator(r);

    // high-density screens hide stair-steps on their own; 1x screens get 4x MSAA
    const samples = opts.mobile ? 0 : (window.devicePixelRatio || 1) >= 1.5 ? 2 : 4;
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(this.layers);
    // one bad pixel (NaN or Inf) would be smeared across the frame by the bloom; drop it here
    this.composer.addPass(
      new ShaderPass({
        uniforms: { tDiffuse: { value: null } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
          void main(){ vec4 c = texture2D(tDiffuse, vUv);
            if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);
            gl_FragColor = min(c, vec4(64.0)); }`,
      }),
    );
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 0.8);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.loader = new GLTFLoader();
    this.loader.setMeshoptDecoder(MeshoptDecoder);

    this.resize();
    this.boot();
  }

  /* ------------------------------------------------------------ public */
  setProgress(p: number) {
    this.target = clamp(p);
    this.scrolling = 0;
  }
  jump(p: number) {
    this.target = this.p = clamp(p);
  }
  setPointer(x: number, y: number) {
    this.pointer.set(x, y);
    // the cursor steers the camera and telescope in the opening scenes, so keep full frame rate while it moves
    if (this.p < T.push[0]) this.scrolling = Math.min(this.scrolling, 0.2);
  }
  resize(force = false) {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    // keep the drawing buffer under a pixel budget: a 5K screen at full density is 15 million pixels a frame
    const budget = this.opts.mobile ? 1.6e6 : 3.6e6;
    const pr = Math.max(0.5, Math.min(this.maxPR, Math.sqrt(budget / (w * h))) * this.quality);
    const s = this.size;
    // mobile browsers fire resize when the address bar slides; ignore changes that do not alter the buffer
    if (!force && s.w === w && Math.abs(s.h - h) < 2 && Math.abs(s.pr - pr) < 0.01) return;
    s.w = w; s.h = h; s.pr = pr;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    for (const c of [this.gCam, this.lCam, this.oCam, this.oCamBg]) {
      c.aspect = w / h;
      c.updateProjectionMatrix();
    }
  }

  /** watch real frame times and trade resolution for smoothness, with hysteresis so it settles */
  private adapt(rawDt: number) {
    const f = this.ft;
    f.sum += rawDt; f.n++;
    if (f.n < 30) return;
    const avg = f.sum / f.n;
    f.sum = 0; f.n = 0;
    if (avg > 1 / 50) { f.slow++; f.fast = 0; } else if (avg < 1 / 58) { f.fast++; f.slow = 0; } else { f.slow = f.fast = 0; }
    if (f.slow >= 2 && this.quality > 0.55) {
      this.quality = Math.max(0.55, this.quality - 0.12);
      f.slow = 0;
      this.resize(true);
    } else if (f.fast >= 8 && this.quality < 1) {
      this.quality = Math.min(1, this.quality + 0.08);
      f.fast = 0;
      this.resize(true);
    }
  }
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.renderer.dispose();
    this.pmrem.dispose();
  }

  /* ----------------------------------------------------------- loading */
  /** decode images off the main thread where the browser allows it, so big textures never freeze scrolling */
  private loadTex(url: string, srgb = true) {
    const finish = (t: THREE.Texture) => {
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    if (typeof createImageBitmap === "function") {
      return new Promise<THREE.Texture>((res, rej) => {
        const l = new THREE.ImageBitmapLoader();
        l.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none" });
        l.load(url, (bmp) => {
          const t = new THREE.Texture(bmp as unknown as HTMLImageElement);
          t.flipY = false;
          t.needsUpdate = true;
          res(finish(t));
        }, undefined, () => this.tex.load(url, (t) => res(finish(t)), undefined, rej));
      });
    }
    return new Promise<THREE.Texture>((res, rej) => this.tex.load(url, (t) => res(finish(t)), undefined, rej));
  }
  private loadGlb(url: string) {
    return new Promise<THREE.Object3D>((res, rej) => this.loader.load(url, (g) => res(g.scene), undefined, rej));
  }
  private skyTex(t: THREE.Texture) {
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 1;
    return t;
  }

  private async boot() {
    const sky = this.skyTex(await this.loadTex(`${BASE}/tex/sky_2k.jpg`));
    this.buildGround(sky);
    const obs = await this.loadGlb(`${BASE}/models/observatory.glb`);
    this.placeObservatory(obs);
    this.ready.ground = true;
    this.loop();
    this.opts.onReady?.();

    // the rest loads behind the first scene
    const [sky4, pad, rocket, sat, day, lights] = await Promise.all([
      this.loadTex(`${BASE}/tex/sky_4k.webp`).then((t) => this.skyTex(t)),
      this.loadGlb(`${BASE}/models/pad.glb`),
      this.loadGlb(`${BASE}/models/rocket.glb`),
      this.loadGlb(`${BASE}/models/satellite.glb`),
      this.loadTex(`${BASE}/tex/earth_day.jpg`),
      this.loadTex(`${BASE}/tex/earth_lights.jpg`, false),
    ]);
    if (this.disposed) return;
    const yieldFrame = () => new Promise<void>((r) => requestAnimationFrame(() => setTimeout(r, 0)));
    await this.whenCalm();
    this.setSky(sky4);
    this.renderer.initTexture(sky4);
    await yieldFrame();
    this.buildLaunch(sky4, pad, rocket);
    await yieldFrame();
    await this.warm(this.lScene, this.lCam);
    this.ready.launch = true;
    await yieldFrame();
    this.buildOrbit(sky4, rocket, sat, day, lights);
    await yieldFrame();
    this.renderer.initTexture(day);
    this.renderer.initTexture(lights);
    await this.warm(this.oBg, this.oCamBg);
    await this.warm(this.oFg, this.oCam);
    this.ready.orbit = true;

    // full-resolution sky on capable desktops, swapped in while nobody is scrolling
    const nav = navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean }; deviceMemory?: number };
    const fast = !nav.connection || (nav.connection.effectiveType === "4g" && !nav.connection.saveData);
    const maxTex = this.renderer.capabilities.maxTextureSize;
    if (!this.opts.mobile && fast && (nav.deviceMemory ?? 8) >= 8 && maxTex >= 8192) {
      const sky8 = this.skyTex(await this.loadTex(`${BASE}/tex/sky_8k.webp`));
      if (this.disposed) return;
      await this.whenCalm();
      this.renderer.initTexture(sky8);
      this.setSky(sky8);
    }
  }

  /** resolves once the page has been still for a moment, so heavy one-off work never lands mid-scroll */
  private whenCalm() {
    return new Promise<void>((res) => {
      const check = () => (this.disposed || this.scrolling > 0.35 ? res() : setTimeout(check, 120));
      check();
    });
  }

  /** compile a scene's shaders ahead of time so the first frame of it does not stall */
  private async warm(scene: THREE.Scene, camera: THREE.Camera) {
    try {
      await this.renderer.compileAsync(scene, camera);
    } catch {
      this.renderer.compile(scene, camera);
    }
  }
  private setSky(t: THREE.Texture) {
    for (const m of [this.gSky, this.lSky, this.oSky]) if (m) m.uniforms.uMap.value = t;
  }

  /* ---------------------------------------------------------- ground */
  private buildGround(sky: THREE.Texture) {
    const s = this.gScene;
    this.gSky = skyMaterial(sky);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), this.gSky);
    dome.renderOrder = -1000;
    dome.frustumCulled = false;
    s.add(dome);
    s.fog = new THREE.FogExp2(0x030407, 0.00011);
    s.add(createTerrain(this.opts.mobile));

    // faint moonlight from the west, low enough to model the ground and cast the dome's shadow
    const moon = new THREE.DirectionalLight(0xd6dcf2, 0.95);
    moon.position.set(70, 55, 20);
    moon.castShadow = true;
    const sc = moon.shadow.camera;
    sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.near = 1; sc.far = 250;
    moon.shadow.mapSize.set(this.opts.mobile ? 1024 : 1536, this.opts.mobile ? 1024 : 1536);
    moon.shadow.bias = -0.0004;
    moon.shadow.normalBias = 0.03;
    s.add(moon, moon.target);
    s.add(new THREE.HemisphereLight(0x31343c, 0x0e0c0a, 0.45));
    // red work light inside the dome, aimed up from the floor; its shadow keeps it inside
    this.redLight.position.set(0, 0.9, 0);
    this.redLight.target.position.set(0, 9, 0);
    this.redLight.castShadow = true;
    this.redLight.shadow.mapSize.set(512, 512);
    this.redLight.shadow.bias = -0.002;
    s.add(this.redLight, this.redLight.target);
    s.environment = this.pmrem.fromEquirectangular(sky).texture;
    s.environmentIntensity = 0.45;
  }

  private placeObservatory(obs: THREE.Object3D) {
    // slit faces south (-Z) when the azimuth nodes are at 0
    obs.rotation.y = Math.PI;
    obs.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const m = mesh.material as THREE.MeshPhysicalMaterial;
        if (m && "clearcoat" in m) m.clearcoat = Math.min(m.clearcoat, 0.08);
        if (m && m.name === "door_lamp") m.emissiveIntensity = 0.12;
        if (m && m.name === "red_work_light") m.emissiveIntensity = 0.5;
      }
    });
    this.gScene.add(obs);
    for (const name of ["Dome_Rotator", "Shutter_L_Pivot", "Shutter_R_Pivot", "Telescope_Az", "Telescope_Alt", "Door_Lamp"]) {
      const o = obs.getObjectByName(name);
      if (o) this.n[name] = o;
    }
    obs.updateMatrixWorld(true);
    const alt = this.n.Telescope_Alt;
    if (alt) alt.getWorldPosition(this.scopeAxis);
    const lamp = this.n.Door_Lamp;
    if (lamp) {
      const L = new THREE.PointLight(0xffb27a, 0.6, 6, 2);
      lamp.getWorldPosition(L.position);
      L.position.multiplyScalar(1.03);
      this.gScene.add(L);
    }
  }

  /* ---------------------------------------------------------- launch */
  private buildLaunch(sky: THREE.Texture, pad: THREE.Object3D, rocket: THREE.Object3D) {
    const s = this.lScene;
    this.lSky = skyMaterial(sky);
    this.lSky.uniforms.uLat.value = 13.7 * DEG;
    this.lSky.uniforms.uLST.value = 2.1;
    this.lSky.uniforms.uDawn.value = 1;
    this.lSky.uniforms.uSun.value = v3(0.18, -0.06, -1).normalize();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), this.lSky);
    dome.renderOrder = -1000;
    dome.frustumCulled = false;
    s.add(dome);
    s.fog = new THREE.FogExp2(0x2a2430, 0.00007);

    // coastal flats with low hills far off
    const g = new THREE.PlaneGeometry(80000, 80000, 200, 200);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
      const hills = Math.min(1, Math.max(0, (r - 4000) / 9000));
      pos.setY(i, -0.05 + hills * Math.max(0, fbm(x, z, 0.00018, 5, true) * 520 - 60));
    }
    g.computeVertexNormals();
    this.ground = new THREE.Mesh(g, groundDetail(new THREE.MeshStandardMaterial({ color: 0x1d1b18, roughness: 1 }), 0.5));
    s.add(this.ground);

    pad.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m && m.name === "flood_lamp") m.emissiveIntensity = 2.5;
      if (m && m.name === "aviation_red") m.emissiveIntensity = 4;
    });
    s.add(pad);
    const hemi = new THREE.HemisphereLight(0x6d7fa6, 0x16120e, 0.55);
    s.add(hemi);
    const skyKey = new THREE.DirectionalLight(0xffb48a, 0.55);
    skyKey.position.set(40, 30, -200);
    s.add(skyKey);
    for (const [x, z] of [[-16, 14], [16, 14], [-16, -16], [16, -16]]) {
      const sp = new THREE.SpotLight(0xffe7c8, 420, 120, 30 * DEG, 0.6, 1.6);
      sp.position.set(x, 16.3, z);
      sp.target.position.set(0, 14, 0);
      s.add(sp, sp.target);
    }

    rocket.position.y = 6;
    s.add(rocket);
    this.rocket = rocket;
    for (const name of ["Stage1", "Stage2", "Arm_Upper_Pivot", "Arm_Lower_Pivot", "GridFin_0_Pivot", "GridFin_1_Pivot", "GridFin_2_Pivot", "GridFin_3_Pivot"]) {
      const o = rocket.getObjectByName(name) ?? pad.getObjectByName(name);
      if (o) this.r[name] = o;
    }

    // aerospike plume: a tight column hugging the plug, two layers
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 40, 60, true).translate(0, -0.5, 0);
    const core = plumeMaterial(new THREE.Color(1.0, 0.92, 0.75).multiplyScalar(3.2), new THREE.Color(1.0, 0.45, 0.12).multiplyScalar(1.6));
    core.uniforms.uR0.value = 0.42; core.uniforms.uR1.value = 0.7; core.uniforms.uLen.value = 24;
    const outer = plumeMaterial(new THREE.Color(1.0, 0.62, 0.25).multiplyScalar(1.4), new THREE.Color(0.9, 0.3, 0.08).multiplyScalar(0.9));
    outer.uniforms.uR0.value = 0.82; outer.uniforms.uR1.value = 1.5; outer.uniforms.uLen.value = 40;
    this.plume1 = new THREE.Mesh(cyl, core);
    this.plume1b = new THREE.Mesh(cyl, outer);
    for (const m of [this.plume1, this.plume1b]) {
      m.position.y = -0.98;
      m.frustumCulled = false;
      m.renderOrder = 10;
      this.r.Stage1?.add(m);
    }
    this.plumeLight.position.y = -6;
    this.r.Stage1?.add(this.plumeLight);
    // vacuum engine: wide, faint, blue-white
    const vac = plumeMaterial(new THREE.Color(0.62, 0.72, 1.0).multiplyScalar(0.22), new THREE.Color(0.45, 0.5, 1.0).multiplyScalar(0.06));
    vac.uniforms.uR0.value = 0.72; vac.uniforms.uR1.value = 6; vac.uniforms.uLen.value = 24;
    this.plume2 = new THREE.Mesh(cyl, vac);
    this.plume2.position.y = -1.7;
    this.plume2.frustumCulled = false;
    this.r.Stage2?.add(this.plume2);

    this.buildSteam();

    // dawn sky as the environment for reflections
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), this.lSky);
    envScene.add(envDome);
    s.environment = this.pmrem.fromScene(envScene, 0, 0.1, 1000).texture;
    s.environmentIntensity = 0.8;
  }

  private buildSteam() {
    const N = this.opts.mobile ? 90 : 180;
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute("position", base.attributes.position);
    geo.setAttribute("uv", base.attributes.uv);
    const pos = new Float32Array(N * 4), misc = new Float32Array(N * 4);
    const vel = new Float32Array(N * 3), born = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      // exhaust leaves through the flame trench toward -Z, plus a ring of steam around the mount
      const trench = i % 3 !== 0;
      const a = Math.random() * Math.PI * 2;
      vel[i * 3] = trench ? (Math.random() - 0.5) * 10 : Math.cos(a) * 14;
      vel[i * 3 + 1] = trench ? 4 + Math.random() * 6 : 2 + Math.random() * 3;
      vel[i * 3 + 2] = trench ? -24 - Math.random() * 18 : Math.sin(a) * 14;
      born[i] = Math.random();
      misc[i * 4 + 1] = Math.random() * 6.28;
      misc[i * 4 + 3] = Math.random();
    }
    geo.setAttribute("iPos", new THREE.InstancedBufferAttribute(pos, 4));
    geo.setAttribute("iMisc", new THREE.InstancedBufferAttribute(misc, 4));
    geo.instanceCount = N;
    const mat = steamMaterial();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 5;
    this.lScene.add(mesh);
    this.steam = { mesh, pos, misc, vel, born, mat };
  }

  /* ----------------------------------------------------------- orbit */
  private buildOrbit(sky: THREE.Texture, rocket: THREE.Object3D, sat: THREE.Object3D, day: THREE.Texture, lights: THREE.Texture) {
    // background: stars and Earth in kilometres
    this.oSky = skyMaterial(sky);
    this.oSky.uniforms.uMode.value = 1;
    // turn the sky so the centre of the Milky Way sits ahead and above when the camera looks away from Earth
    const gc = { ra: 266.4 * DEG, dec: -28.94 * DEG };
    const toCel = (ra: number, dec: number) => v3(Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec));
    const ey = ORBIT_END_YAW * DEG, ep = (ORBIT_END_PITCH + 4) * DEG;
    const fwd = v3(-Math.sin(ey) * Math.cos(ep), Math.sin(ep), -Math.cos(ey) * Math.cos(ep)).normalize();
    const celF = toCel(gc.ra, gc.dec);
    const celN = v3(0, 0, 1).sub(celF.clone().multiplyScalar(celF.z)).normalize();
    const wUp = v3(0, 1, 0).sub(fwd.clone().multiplyScalar(fwd.y)).normalize();
    const Mw = new THREE.Matrix4().makeBasis(fwd, wUp, fwd.clone().cross(wUp));
    const Mc = new THREE.Matrix4().makeBasis(celF, celN, celF.clone().cross(celN));
    const R = new THREE.Matrix4().multiplyMatrices(Mc, Mw.clone().transpose());
    (this.oSky.uniforms.uRot.value as THREE.Matrix3).setFromMatrix4(R);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32), this.oSky);
    dome.renderOrder = -1000;
    dome.frustumCulled = false;
    this.oBg.add(dome);

    day.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    const em = earthMaterial(day, lights);
    em.uniforms.uSun.value = this.sunDir;
    const RE = 6371;
    this.earth = new THREE.Mesh(new THREE.SphereGeometry(RE, 192, 128), em);
    // orient: the point below the camera is over the Arabian Sea, north is ahead (-Z)
    const lat0 = 9 * DEG, lon0 = 68 * DEG;
    const up = v3(Math.cos(lat0) * Math.sin(lon0), Math.sin(lat0), Math.cos(lat0) * Math.cos(lon0));
    const north = v3(-Math.sin(lat0) * Math.sin(lon0), Math.cos(lat0), -Math.sin(lat0) * Math.cos(lon0));
    const Mo = new THREE.Matrix4().makeBasis(north.clone().cross(up), up, north.clone().negate());
    const Mw2 = new THREE.Matrix4().makeBasis(v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1));
    this.earth.quaternion.setFromRotationMatrix(new THREE.Matrix4().multiplyMatrices(Mw2, Mo.clone().transpose()));
    this.oBg.add(this.earth);
    const am = atmosphereMaterial();
    am.uniforms.uSun.value = this.sunDir;
    am.uniforms.uR.value = RE;
    this.atmo = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.025, 128, 64), am);
    this.oBg.add(this.atmo);
    this.oCamBg.position.set(0, RE + ALT_KM, 0);

    // foreground: the upper stage and the satellite, in metres
    const fg = this.oFg;
    const sun = new THREE.DirectionalLight(0xfff6ea, 3.4);
    sun.position.copy(this.sunDir).multiplyScalar(50);
    fg.add(sun);
    fg.add(new THREE.HemisphereLight(0x000000, 0x4f74b8, 1.1));
    fg.environment = this.orbitEnv();
    fg.environmentIntensity = 1;

    const st2 = rocket.getObjectByName("Stage2")!.clone(true);
    const mount = st2.getObjectByName("Payload_Mount");
    st2.position.set(0, -((mount?.position.y ?? 5.46) + 0.6), 0);
    st2.updateMatrixWorld(true);
    fg.add(st2);
    this.stage2 = st2;
    for (const name of ["Fairing_A_Pivot", "Fairing_B_Pivot"]) {
      const o = st2.getObjectByName(name);
      if (o) {
        this.s[name] = o;
        o.userData.rest = o.position.clone();
      }
    }
    fg.add(sat);
    this.sat = sat;
    for (const name of ["Wing_R_Yoke", "Wing_R_P2", "Wing_R_P3", "Wing_L_Yoke", "Wing_L_P2", "Wing_L_P3"]) {
      const o = sat.getObjectByName(name);
      if (o) this.s[name] = o;
    }
  }

  /** a simple environment for space: black above, a bright blue Earth below, and the sun */
  private orbitEnv() {
    const sc = new THREE.Scene();
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uSun: { value: this.sunDir } },
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uSun; varying vec3 vD;
        void main(){
          float below = smoothstep(0.05, -0.35, vD.y);
          vec3 c = vec3(0.16, 0.26, 0.46) * below * 1.3;
          c += vec3(1.0, 0.96, 0.9) * pow(max(dot(vD, uSun), 0.0), 400.0) * 40.0;
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    sc.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), m));
    return this.pmrem.fromScene(sc, 0, 0.1, 100).texture;
  }

  /* -------------------------------------------------------------- loop */
  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const raw = this.clock.getDelta();
    const dt = Math.min(raw, 0.05);
    this.scrolling += raw;
    // when nothing is moving, draw every other frame: the slow sky drift does not need 60 fps
    const settling = Math.abs(this.p - this.target) > 2e-5 || this.scrolling < 0.6;
    const launching = this.p > T.ignite && this.p < T.lift[1] + 0.02;
    if (!settling && !launching && this.time > 1) {
      this.idleFrame ^= 1;
      if (this.idleFrame) { this.time += dt; return; }
    } else {
      this.adapt(raw);
    }
    this.time += dt;
    this.p = this.opts.reduced ? this.target : damp(this.p, this.target, 5.5, dt);
    if (Math.abs(this.p - this.target) < 1e-5) this.p = this.target;
    this.pointerS.x = damp(this.pointerS.x, this.pointer.x, 3, dt);
    this.pointerS.y = damp(this.pointerS.y, this.pointer.y, 3, dt);

    const f = frameAt(this.p);
    let scene = f.scene;
    if (!this.ready[scene]) {
      f.veil = 1;
      scene = "ground";
    }
    this.opts.onFrame?.(f, this.p);

    this.layers.layers = [];
    if (scene === "ground" || scene === "deep") {
      this.updateGround(this.p, dt);
      // shadows follow the dome and telescope, which only move with scroll; refresh slowly otherwise
      this.shadowClock += dt;
      if (this.p !== this.lastP || this.shadowClock > 0.5) {
        this.renderer.shadowMap.needsUpdate = true;
        this.shadowClock = 0;
      }
      this.layers.layers.push({ scene: this.gScene, camera: this.gCam });
      this.bloom.strength = 0.55; this.bloom.threshold = 0.72; this.bloom.radius = 0.45;
    } else if (scene === "launch") {
      this.updateLaunch(this.p, dt);
      this.layers.layers.push({ scene: this.lScene, camera: this.lCam });
      this.bloom.strength = 0.65; this.bloom.threshold = 0.9; this.bloom.radius = 0.55;
    } else {
      this.updateOrbit(this.p);
      this.layers.layers.push({ scene: this.oBg, camera: this.oCamBg }, { scene: this.oFg, camera: this.oCam, clearDepth: true });
      this.bloom.strength = 0.4; this.bloom.threshold = 0.9; this.bloom.radius = 0.5;
    }
    this.lastP = this.p;
    if (scene === "deep" && f.deep >= 1 && f.iris >= 1.99) return; // fully covered by the DOM deep field
    this.composer.render(dt);
  };

  /* ------------------------------------------------------ ground update */
  private updateGround(p: number, dt: number) {
    const motion = this.opts.reduced ? 0 : 1;
    // the sky turns about the south celestial pole (time-lapse rate), and a little with scroll
    const lst = TARGET.ra + 8 * DEG + this.time * 0.0016 * motion + p * 0.05;
    this.gSky.uniforms.uLST.value = lst;

    // dome shutters
    const open = smooth(span(p, T.open[0], T.open[1]));
    this.n.Shutter_L_Pivot && (this.n.Shutter_L_Pivot.rotation.z = 0.64 * open);
    this.n.Shutter_R_Pivot && (this.n.Shutter_R_Pivot.rotation.z = -0.64 * open);
    this.redLight.intensity = 40 * open;

    // telescope: parked level, rising and slewing to the target, then tracking it
    const tgt = altAzDir(TARGET.ra, TARGET.dec, lst, LAT);
    const tAz = Math.atan2(-tgt.x, -tgt.z);           // 0 = south, positive toward +X (west)
    const tZen = Math.acos(clamp(tgt.y, -1, 1));
    const slew = smoother(span(p, T.slew[0], T.slew[1] - 0.02));
    const follow = Math.min(span(p, T.follow[0], T.follow[0] + 0.02), 1 - span(p, T.follow[1] - 0.025, T.follow[1])) * motion;
    const az = lerp(-0.62, tAz, slew) + this.pointerS.x * 0.32 * follow;
    const zen = lerp(86 * DEG, tZen, smooth(span(p, T.slew[0] - 0.01, T.slew[1] - 0.03))) - this.pointerS.y * 0.16 * follow;
    if (this.n.Dome_Rotator) this.n.Dome_Rotator.rotation.y = az;
    if (this.n.Telescope_Az) this.n.Telescope_Az.rotation.y = az;
    if (this.n.Telescope_Alt) this.n.Telescope_Alt.rotation.x = zen;

    // camera: low and to the south-east, round through the east, then craning up behind the dome
    // to look down into the open slit with the southern sky beyond
    const cam = this.gCam;
    const px = this.pointerS.x * motion, py = this.pointerS.y * motion;
    const orbit = smoother(span(p, T.slew[0] - 0.02, T.push[0]));
    const bearing = lerp(160, 22, orbit) * DEG;                // from north toward east
    const dist = lerp(23, 12.5, orbit) - span(p, 0, T.open[1]) * 3 * (1 - orbit);
    const base = v3(-Math.sin(bearing) * dist, 0, Math.cos(bearing) * dist);
    base.y = Math.max(heightAt(base.x, base.z) + 1.6, lerp(-14, 17.5, smooth(orbit)));
    base.x += px * 1.2 * (1 - orbit);
    base.y += py * 0.5 * (1 - orbit);
    const look = v3(0, 5.4, 0).lerp(v3(0, 3.6, -1.8), smooth(orbit));

    // then rise over the slit and turn up along the telescope's line of sight
    const push = easeIn(span(p, T.push[0], T.push[1]), 1.5);
    const perp = v3(0, 1, 0).sub(tgt.clone().multiplyScalar(tgt.y)).normalize();
    const axisStart = this.scopeAxis.clone().add(perp.clone().multiplyScalar(4.8)).add(tgt.clone().multiplyScalar(0.5));
    const axisEnd = this.scopeAxis.clone().add(tgt.clone().multiplyScalar(18)).add(perp.clone().multiplyScalar(1.5));
    const pushPos = axisStart.clone().lerp(axisEnd, push);
    const k = smooth(span(p, T.push[0] - 0.01, T.push[0] + 0.028));
    cam.position.copy(base).lerp(pushPos, k);
    const pushLook = this.scopeAxis.clone().add(tgt.clone().multiplyScalar(500));
    cam.lookAt(look.lerp(pushLook, k));
    cam.fov = lerp(lerp(40, 50, orbit), 24, smooth(k) * 0.4 + push * 0.6);
    cam.updateProjectionMatrix();
    void dt;
  }

  /* ------------------------------------------------------ launch update */
  private updateLaunch(p: number, dt: number) {
    const rk = this.rocket!;
    const t = span(p, T.lift[0], T.lift[1]);
    const lifted = p >= T.lift[0];
    const h = 6 + 26000 * Math.pow(t, 3.1);
    const pitch = 22 * DEG * smooth(span(t, 0.3, 1));
    rk.position.set(0, h, -Math.pow(Math.max(0, h - 400), 1.08) * 0.22 * smooth(span(t, 0.25, 1)));
    rk.rotation.x = -pitch;
    rk.updateMatrixWorld(true);

    // swing arms back before ignition
    const arms = smooth(span(p, T.arms[0], T.arms[1]));
    if (this.r.Arm_Upper_Pivot) this.r.Arm_Upper_Pivot.rotation.y = 1.15 * arms;
    if (this.r.Arm_Lower_Pivot) this.r.Arm_Lower_Pivot.rotation.y = 1.0 * smooth(span(p, T.arms[0] + 0.01, T.ignite));

    // engine
    const ign = span(p, T.ignite, T.ignite + 0.006);
    const on1 = p < T.meco ? ign : Math.max(0, 1 - (p - T.meco) / 0.002);
    const flick = this.opts.reduced ? 1 : 0.92 + 0.08 * Math.sin(this.time * 47) * Math.sin(this.time * 31);
    const alt = smooth(span(h, 2500, 26000));
    for (const m of [this.plume1, this.plume1b]) {
      if (!m) continue;
      const u = (m.material as THREE.ShaderMaterial).uniforms;
      u.uTime.value = this.time;
      u.uI.value = on1 * flick;
      u.uBloom.value = alt * (m === this.plume1b ? 1.6 : 0.7);
    }
    this.plumeLight.intensity = on1 * 9000 * flick * (1 - smooth(span(h, 30, 600)) * 0.9);

    // staging
    const sep = span(p, T.sep, T.sep + 0.03);
    const st1 = this.r.Stage1!, st2 = this.r.Stage2!;
    st1.position.set(0, -55 * sep * sep - 2 * sep, 0);
    st1.rotation.set(sep * 0.25, 0, sep * 0.12);
    for (let i = 0; i < 4; i++) {
      const g = this.r[`GridFin_${i}_Pivot`];
      if (g) g.rotation.x = -Math.PI / 2 * smooth(span(p, T.sep + 0.006, T.sep + 0.02));
    }
    void st2;
    if (this.plume2) {
      const u = (this.plume2.material as THREE.ShaderMaterial).uniforms;
      u.uTime.value = this.time;
      u.uI.value = span(p, T.mvac, T.mvac + 0.004) * flick;
    }

    // dawn darkens to black with altitude; stars come out
    this.lSky.uniforms.uAlt.value = alt;
    this.lSky.uniforms.uStar.value = lerp(0.35, 1.1, alt);
    (this.lScene.fog as THREE.FogExp2).density = lerp(0.00009, 0.00003, alt);
    if (this.ground) this.ground.visible = alt < 0.995;

    this.updateSteam(p, dt, lifted, on1);

    // camera: a ground tracking camera with a long lens, then (behind a quick dip to black) a chase view
    const cam = this.lCam;
    const intro = smooth(span(p, T.launchIn[0], T.arms[1]));
    const groundPos = v3(lerp(-40, -30, intro), lerp(7, 3.2, intro), lerp(92, 70, intro));
    const rkMid = rk.localToWorld(v3(0, 14, 0));
    if (t < CHASE) {
      // the pad camera tilts up as the vehicle clears the tower
      cam.position.copy(groundPos);
      const lookAtPad = v3(0, lerp(17, 16, intro), 0);
      cam.lookAt(lookAtPad.lerp(rkMid, smooth(span(t, 0.0, 0.16))));
      cam.fov = lerp(lerp(40, 34, intro), 44, smooth(span(t, 0.04, 0.17)));
      if (!this.opts.reduced && lifted) {
        const shake = on1 * Math.max(0, 1 - t / 0.17) * 0.004;
        cam.rotation.x += (Math.random() - 0.5) * shake;
        cam.rotation.y += (Math.random() - 0.5) * shake;
      }
    } else {
      const k = span(t, CHASE, 1);
      const chase = rk.localToWorld(v3(lerp(-17, -12, k), lerp(-2, 6, k), lerp(34, 24, k)));
      let focus = rk.localToWorld(v3(0, lerp(8, 13, k), 0));
      if (p > T.sep) {
        const s2k = smooth(span(p, T.sep, T.sep + 0.02));
        chase.lerp(rk.localToWorld(v3(-10, 16, 22)), s2k);
        focus = focus.lerp(rk.localToWorld(v3(0, 21, 0)), s2k);
      }
      cam.position.copy(chase);
      cam.lookAt(focus);
      cam.fov = 38;
    }
    cam.updateProjectionMatrix();
  }

  private updateSteam(p: number, dt: number, lifted: boolean, thrust: number) {
    const st = this.steam;
    if (!st) return;
    const N = st.born.length;
    const age0 = (p - T.ignite) * 1400; // seconds-ish of "story time" since ignition, scroll-driven
    st.mat.uniforms.uTime.value = this.time;
    st.mat.uniforms.uFireI.value = thrust * (lifted ? 1 : 0.6);
    for (let i = 0; i < N; i++) {
      const a = age0 - st.born[i] * 14;          // each puff starts at a different moment
      const visible = a > 0 && p > T.ignite;
      const age = Math.max(0, a);
      const trench = i % 3 !== 0;
      const drag = 1 - Math.exp(-age * 0.35);
      const x = (st.vel[i * 3] / 0.35) * drag;
      const y = (st.vel[i * 3 + 1] / 0.35) * drag + age * 0.9;
      const z = (st.vel[i * 3 + 2] / 0.35) * drag;
      st.pos[i * 4] = x;
      st.pos[i * 4 + 1] = Math.max(trench ? 1.5 : 3, y + (trench ? 0 : 3));
      st.pos[i * 4 + 2] = z + (trench ? -22 : 0);
      st.pos[i * 4 + 3] = 5 + Math.sqrt(age) * 7;
      st.misc[i * 4] = visible ? Math.min(1, age * 1.2) * Math.max(0, 1 - age / 40) * 0.42 : 0;
      st.misc[i * 4 + 2] = Math.max(0, 1 - age / 8);
    }
    (st.mesh.geometry.getAttribute("iPos") as THREE.BufferAttribute).needsUpdate = true;
    (st.mesh.geometry.getAttribute("iMisc") as THREE.BufferAttribute).needsUpdate = true;
    void dt;
  }

  /* ------------------------------------------------------- orbit update */
  private updateOrbit(p: number) {
    const sat = this.sat!, st2 = this.stage2!;
    const fair = span(p, T.fairing[0], T.fairing[1]);
    const open = smooth(span(fair, 0, 0.5));
    const drift = Math.max(0, fair - 0.35) / 0.65;
    const A = this.s.Fairing_A_Pivot, B = this.s.Fairing_B_Pivot;
    if (A && B) {
      A.rotation.x = -0.75 * open - drift * 0.6;
      B.rotation.x = 0.75 * open + drift * 0.6;
      const ra = A.userData.rest as THREE.Vector3, rb = B.userData.rest as THREE.Vector3;
      const far = drift * drift * 26 + Math.max(0, p - T.fairing[1]) * 600;
      A.position.set(ra.x - far * 0.3, ra.y + drift * 4, ra.z - far);
      B.position.set(rb.x + far * 0.3, rb.y + drift * 4, rb.z + far);
      A.visible = B.visible = p < T.release[1] + 0.03;
    }
    // release: springs push the satellite clear, the stage backs away and turns
    const rel = span(p, T.release[0], T.release[1]);
    sat.position.set(0, rel * rel * 1.5 + rel * 0.6, 0);
    sat.rotation.set(rel * 0.12, rel * 0.5, 0);
    const after = Math.max(0, p - T.release[1]);
    st2.position.set(smooth(rel) * 1.5 + after * 260, -6.06 - smooth(rel) * 7 - after * 220, after * 120);
    st2.rotation.z = smooth(rel) * 0.18 + after * 4;
    st2.visible = p < T.away[0] + 0.05;

    // wings: yokes swing out first, then the panels unfold
    const w = span(p, T.wings[0], T.wings[1]);
    const yoke = smooth(span(w, 0, 0.45));
    const unf = smoother(span(w, 0.35, 1));
    const set = (n: string, v: number) => this.s[n] && (this.s[n].rotation.y = v);
    set("Wing_R_Yoke", -Math.PI / 2 * yoke); set("Wing_L_Yoke", Math.PI / 2 * yoke);
    set("Wing_R_P2", Math.PI * unf); set("Wing_L_P2", -Math.PI * unf);
    set("Wing_R_P3", -Math.PI * unf); set("Wing_L_P3", Math.PI * unf);

    // camera, relative to the satellite: Earth below (-Y), flight direction -Z.
    // Attitude is set directly: the camera always looks about 32 degrees down so Earth fills the lower third.
    const cam = this.oCam;
    const intro = smooth(span(p, T.orbitIn[0], T.fairing[0] + 0.01));
    const yaw = lerp(28, -36, smooth(span(p, T.fairing[0], T.away[0]))) * DEG;
    const away = smoother(span(p, T.away[0], T.away[1]));
    const relK = smooth(span(p, T.release[0], T.wings[0]));
    const dist = lerp(lerp(19, 16, intro), 11, relK) + away * 26;
    const elev = 26 * DEG;
    const focus = v3(0, lerp(1.6, sat.position.y, relK), 0);
    cam.position.set(
      focus.x + Math.sin(yaw) * Math.cos(elev) * dist,
      focus.y + Math.sin(elev) * dist,
      focus.z + Math.cos(yaw) * Math.cos(elev) * dist,
    );
    const pitch = lerp(-32, ORBIT_END_PITCH, away) * DEG;
    cam.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, 0, "YXZ"));
    cam.fov = 44 + away * 4;
    cam.updateProjectionMatrix();
    this.oCamBg.quaternion.copy(cam.quaternion);
    this.oCamBg.fov = cam.fov;
    this.oCamBg.updateProjectionMatrix();
    // Earth falls away as the camera pulls back
    this.oCamBg.position.y = 6371 + ALT_KM + away * 7000;
    this.earth!.visible = this.atmo!.visible = true;
  }
}
