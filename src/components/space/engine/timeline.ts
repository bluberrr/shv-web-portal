// The film's timeline. One number, the scroll progress p in [0, 1], decides
// everything on screen. Keeping it in one place makes the pacing easy to
// tune and keeps the DOM chapters and the 3D in step.
import { span, smooth } from "./math";

export const T = {
  open: [0.055, 0.12],
  slew: [0.12, 0.245],
  follow: [0.13, 0.225],
  push: [0.245, 0.3],
  iris: [0.262, 0.286],
  deepFade: [0.284, 0.296],
  irisOpen: [0.296, 0.318],
  deepOut: [0.415, 0.438],
  launchIn: [0.438, 0.458],
  arms: [0.478, 0.498],
  ignite: 0.5,
  lift: [0.508, 0.605],
  meco: 0.582,
  sep: 0.586,
  mvac: 0.598,
  launchOut: [0.618, 0.634],
  orbitIn: [0.634, 0.652],
  fairing: [0.66, 0.69],
  release: [0.69, 0.722],
  wings: [0.722, 0.765],
  away: [0.875, 1.0],
} as const;

/** fraction of the climb where the film cuts from the pad camera to the chase view */
export const CHASE = 0.17;

export type SceneId = "ground" | "deep" | "launch" | "orbit";

export type Frame = {
  scene: SceneId;
  veil: number;       // black over everything, 0..1
  iris: number;       // radius of the eyepiece circle as a fraction of the screen diagonal; >= 1 is fully open
  deep: number;       // opacity of the deep-field layer
  deepZoom: number;   // 0..1 slow push into the deep field
};

export function frameAt(p: number): Frame {
  let scene: SceneId = "ground";
  if (p >= T.deepFade[0] && p < T.launchIn[0]) scene = "deep";
  else if (p >= T.launchIn[0] && p < T.orbitIn[0]) scene = "launch";
  else if (p >= T.orbitIn[0]) scene = "orbit";

  let veil = 0;
  veil = Math.max(veil, span(p, T.deepOut[0], T.deepOut[1]) * (p < T.launchIn[0] ? 1 : 0));
  if (p >= T.launchIn[0] && p < T.launchIn[1]) veil = 1 - smooth(span(p, T.launchIn[0], T.launchIn[1]));
  if (p >= T.launchOut[0] && p < T.orbitIn[0]) veil = smooth(span(p, T.launchOut[0], T.launchOut[1]));
  if (p >= T.orbitIn[0] && p < T.orbitIn[1]) veil = 1 - smooth(span(p, T.orbitIn[0], T.orbitIn[1]));
  // a quick dip to black where the film cuts from the ground camera to the chase view
  const cut = T.lift[0] + CHASE * (T.lift[1] - T.lift[0]);
  veil = Math.max(veil, 0.95 * (1 - Math.min(1, Math.abs(p - cut) / 0.0035)));

  // eyepiece: close to a small circle, swap what is inside it, open again
  let iris = 2;
  if (p >= T.iris[0] && p < T.irisOpen[1]) {
    const close = smooth(span(p, T.iris[0], T.iris[1]));
    const open = smooth(span(p, T.irisOpen[0], T.irisOpen[1]));
    iris = 2 - close * (2 - 0.2) + open * (2 - 0.2);
  }
  const deep = p >= T.deepFade[0] && p < T.launchIn[0] ? smooth(span(p, T.deepFade[0], T.deepFade[1])) : 0;
  const deepZoom = span(p, T.deepFade[0], T.deepOut[1]);
  return { scene, veil, iris, deep, deepZoom };
}

/** chapters for the progress rail and for reduced-motion snapping */
export const CHAPTERS = [
  { id: "sky", label: "The sky", at: 0.0, hold: 0.02 },
  { id: "observatory", label: "Observatory", at: 0.1, hold: 0.2 },
  { id: "deep", label: "Deep field", at: 0.3, hold: 0.36 },
  { id: "launch", label: "Launch", at: 0.46, hold: 0.47 },
  { id: "orbit", label: "Orbit", at: 0.655, hold: 0.8 },
  { id: "ahead", label: "Ahead", at: 0.9, hold: 0.97 },
] as const;
