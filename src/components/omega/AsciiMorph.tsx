// src/components/omega/AsciiMorph.tsx
//
// The model card's ASCII film, rebuilt live in a canvas: a field of
// characters that forms the SHV mark, dissolves, and re-forms as Omega, on a
// loop. Strokes are binary, the halo around them is running text, and the
// rest of the field is near-empty so the shape reads at a glance.
//
// The halo text is deliberately neutral. The original video's text described
// a training mechanism; nothing here says how any model works.
//
// Cost: one canvas, roughly 3,000 glyphs, redrawn 20 times a second, and only
// while it is on screen. Reduced motion gets a single still frame of Omega.
"use client";

import { useEffect, useRef } from "react";

const PHRASE =
  "infer the rule from a few examples · test it against the evidence · commit only to what holds · adapt to the new · eunoia omega · ";
const SCRAMBLE = "01<>/\\|=+*#%";
const HOLD = 3800; // ms a shape stays formed
const MORPH = 1800; // ms to dissolve into the next

/** per-cell coverage of a shape, its surrounding halo, and the cut-off */
type Shape = { core: Float32Array; halo: Float32Array; th: number };

export function AsciiMorph({
  className = "",
  fill = false,
  logoSrc = "/media/shv-mark-white.png",
  fallbackSrc = "/shv-logo.svg",
}: {
  className?: string;
  /**
   * Fill the nearest positioned parent, whatever its shape (cards, banners).
   * Without it the animation is a square as wide as its container.
   */
  fill?: boolean;
  /** Any transparent image of the mark. Only its alpha is used. */
  logoSrc?: string;
  fallbackSrc?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, cw = 0, ch = 0, W = 0, H = 0;
    let shapes: Shape[] = [];
    let rnd = new Float32Array(0);
    let delay = new Float32Array(0);
    let bits = new Uint8Array(0);
    let logo: HTMLImageElement | null = null;
    let raf = 0, last = 0, visible = true, start = performance.now();
    let disposed = false;
    let booted = false; // the logo has loaded (or failed) and we may draw
    let ready = false; // the canvas has a real size and the grid is built

    /* ---------- rasterise a shape into per-cell coverage ---------- */
    // The drawing surface has the same proportions as the canvas (longest
    // side 480), so any container shape works: square, tall card, wide hero.
    // Each shape is drawn inside the largest centred square, so it is never
    // stretched.
    const S = 480;
    let OW = S, OH = S; // drawing surface size
    let B = S; // side of the centred square the shapes are drawn in
    const off = document.createElement("canvas");
    const octx = off.getContext("2d")!;
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d", { willReadFrequently: true })!;

    function rasterise(
      draw: (c: CanvasRenderingContext2D) => void,
      { halo: withHalo = true, th = 0.3 }: { halo?: boolean; th?: number } = {},
    ): Shape {
      octx.clearRect(0, 0, OW, OH);
      octx.fillStyle = "#fff";
      draw(octx);
      small.width = cols;
      small.height = rows;
      sctx.clearRect(0, 0, cols, rows);
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = "high";
      sctx.drawImage(off, 0, 0, cols, rows);
      const px = sctx.getImageData(0, 0, cols, rows).data;
      const core = new Float32Array(cols * rows);
      for (let i = 0; i < core.length; i++) core[i] = px[i * 4 + 3] / 255;
      // halo: the shape grown by a cell or two, minus the shape itself.
      // Skipped for the logo, where it would fill the gaps between spokes.
      const halo = new Float32Array(cols * rows);
      if (withHalo) for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          let m = 0;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -2; dx <= 2; dx++) {
              const yy = y + dy, xx = x + dx;
              if (yy < 0 || xx < 0 || yy >= rows || xx >= cols) continue;
              const v = core[yy * cols + xx];
              if (v > m) m = v;
            }
          halo[y * cols + x] = m;
        }
      return { core, halo, th };
    }

    function buildShapes() {
      const list: Shape[] = [];
      if (logo) {
        list.push(
          rasterise(
            (c) => {
              const r = Math.min((B * 0.9) / logo!.naturalWidth, (B * 0.9) / logo!.naturalHeight);
              const w = logo!.naturalWidth * r, h = logo!.naturalHeight * r;
              // thicken the mark's fine lines by about a third of a cell so
              // they survive being sampled into characters, without filling
              // the gaps that make it recognisable
              const k = (OW / cols) * 0.35;
              for (const [dx, dy] of [[0, 0], [k, 0], [-k, 0], [0, k], [0, -k]])
                c.drawImage(logo!, (OW - w) / 2 + dx, (OH - h) / 2 + dy, w, h);
            },
            { halo: false, th: 0.22 },
          ),
        );
      }
      list.push(
        rasterise((c) => {
          c.font = `700 ${B * 0.86}px Georgia, "Times New Roman", serif`;
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText("Ω", OW / 2, OH / 2 + B * 0.03);
        }),
      );
      shapes = list;
    }

    /* ---------- layout ---------- */
    function layout() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      // A canvas with no size yet (still laying out, hidden, or in a
      // collapsed container) would give a zero or NaN grid, and
      // getImageData throws on that. Wait for the ResizeObserver instead.
      if (W < 8 || H < 8) {
        ready = false;
        return;
      }
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Character size follows the container: about 60 to 90 characters
      // across the shape whatever its size, so a small card gets fine
      // characters (the logo's spokes survive) and a big hero gets larger
      // ones (still readable as text). No breakpoints, it scales smoothly.
      const side = Math.min(W, H);
      const across = Math.max(60, Math.min(90, Math.round(side / 5)));
      cw = side / across;
      cols = Math.max(10, Math.round(W / cw));
      cw = W / cols;
      ch = cw * 1.72;
      rows = Math.max(10, Math.floor(H / ch));
      ch = H / rows;
      OW = W >= H ? S : Math.round((S * W) / H);
      OH = H >= W ? S : Math.round((S * H) / W);
      off.width = OW;
      off.height = OH;
      B = Math.min(OW, OH);
      const n = cols * rows;
      rnd = new Float32Array(n);
      delay = new Float32Array(n);
      bits = new Uint8Array(n);
      const cx = cols / 2, cy = rows / 2, maxD = Math.hypot(cx, cy * 1.7);
      for (let i = 0; i < n; i++) {
        const x = i % cols, y = (i / cols) | 0;
        rnd[i] = Math.random();
        bits[i] = Math.random() > 0.5 ? 1 : 0;
        // dissolve outward from the centre, with grain
        delay[i] = 0.6 * Math.random() + 0.22 * (Math.hypot(x - cx, (y - cy) * 1.7) / maxD);
      }
      buildShapes();
      ctx.font = `500 ${cw * 1.5}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ready = true;
    }

    /* ---------- one frame ---------- */
    function kind(s: Shape, i: number) {
      if (s.core[i] > s.th) return 2;
      if (s.halo[i] > 0.45) return 1;
      return 0;
    }

    function frame(now: number) {
      if (!ctx || !ready || !shapes.length) return;
      const n = shapes.length;
      const cycle = HOLD + MORPH;
      const elapsed = reduced ? 0 : now - start;
      const k = Math.floor(elapsed / cycle);
      const inCycle = elapsed - k * cycle;
      const from = shapes[k % n];
      const to = shapes[(k + 1) % n];
      const p = inCycle < HOLD || n === 1 ? -1 : (inCycle - HOLD) / MORPH;
      const textShift = Math.floor(elapsed / 110);

      ctx.clearRect(0, 0, W, H);

      for (let y = 0; y < rows; y++) {
        const ty = y / rows;
        // strokes fade from white at the top to soft violet at the bottom
        const core = `rgba(${235 - ty * 60},${240 - ty * 70},255,0.95)`;
        const py = y * ch + ch / 2;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let s = from;
          let scramble = false;
          if (p >= 0) {
            if (p >= delay[i] + 0.16) s = to;
            // only cells that belong to either shape flicker; empty space stays calm
            else if (p >= delay[i] && (kind(from, i) || kind(to, i))) scramble = true;
          }
          const px = x * cw + cw / 2;

          if (scramble) {
            const c = SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
            ctx.fillStyle = "rgba(120,190,255,0.75)";
            ctx.fillText(c, px, py);
            continue;
          }
          const kd = kind(s, i);
          if (kd === 2) {
            if (!reduced && Math.random() < 0.012) bits[i] ^= 1;
            ctx.fillStyle = core;
            ctx.fillText(bits[i] ? "1" : "0", px, py);
          } else if (kd === 1) {
            ctx.fillStyle = "rgba(160,180,255,0.3)";
            ctx.fillText(PHRASE[(i + textShift) % PHRASE.length], px, py);
          } else if (rnd[i] < 0.03) {
            ctx.fillStyle = `rgba(255,255,255,${0.06 + 0.1 * Math.abs(Math.sin(now / 900 + rnd[i] * 40))})`;
            ctx.fillText("·", px, py);
          }
        }
      }
    }

    function loop(now: number) {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 50) return;
      last = now;
      frame(now);
    }

    /* ---------- boot ---------- */
    function boot() {
      if (disposed || booted) return;
      booted = true;
      layout();
      if (reduced) {
        // a still frame of Omega
        start = performance.now() - (shapes.length > 1 ? HOLD + MORPH : 0);
        frame(performance.now());
        return;
      }
      raf = requestAnimationFrame(loop);
    }

    function loadLogo(src: string, onFail?: () => void) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        logo = img;
        boot();
      };
      img.onerror = () => (onFail ? onFail() : boot());
      img.src = src;
    }
    loadLogo(logoSrc, () => loadLogo(fallbackSrc));

    // re-fit whenever the container changes size (once per frame at most)
    let fitRaf = 0;
    const ro = new ResizeObserver(() => {
      if (!booted) return;
      cancelAnimationFrame(fitRaf);
      fitRaf = requestAnimationFrame(() => {
        layout();
        if (reduced) frame(performance.now());
      });
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const onVis = () => (visible = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(fitRaf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [logoSrc, fallbackSrc]);

  const size = fill ? "absolute inset-0 h-full w-full" : "aspect-square w-full";
  return <canvas ref={ref} aria-hidden className={`block ${size} ${className}`} />;
}