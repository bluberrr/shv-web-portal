// Small numeric helpers for the Apeiron film. Everything here is pure.

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0..1 position of x inside [a, b], clamped */
export const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
export const easeIn = (t: number, k = 2) => Math.pow(t, k);
export const easeOut = (t: number, k = 2) => 1 - Math.pow(1 - t, k);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** frame-rate independent exponential approach */
export const damp = (a: number, b: number, lambda: number, dt: number) => lerp(a, b, 1 - Math.exp(-lambda * dt));
/** 1 inside [a+f, b-f], fading to 0 over f at both ends */
export const window = (x: number, a: number, b: number, f: number) =>
  Math.min(span(x, a, a + f), 1 - span(x, b - f, b));
export const DEG = Math.PI / 180;
