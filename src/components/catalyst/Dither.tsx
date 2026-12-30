"use client";
// src/components/catalyst/Dither.tsx
//
// A photograph printed as an ordered dither: the picture is sampled into a
// coarse grid, and every cell is set to one of a few inks by comparing its
// brightness with a Bayer threshold. The result is drawn at grid size and
// scaled up with hard edges, so it costs almost nothing to render.
//
// When a card first reaches the screen the print "develops": it is drawn at a
// few coarse sizes in turn, then at its final one. Hover (or press, on a
// phone) opens a lens that shows the original photograph underneath.
//
// If the browser will not let us read the image's pixels (a server without
// CORS, an old browser), the photograph is shown graded instead, with the
// same grain on top. Nothing is lost but the effect.
import { useEffect, useRef, useState } from "react";

// 8 x 8 Bayer matrix, values 0..63
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9,
  41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

const INKS = {
  violet: ["#000000", "#1d1852", "#4436e8", "#9b8cff", "#ece9ff"],
  blue: ["#04070b", "#0d2a46", "#1f6fb8", "#6cc3ff", "#e6f5ff"],
  mono: ["#050506", "#2a2a33", "#7a7a88", "#e8e8ee"],
};

const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  /** final cell size in CSS pixels */
  cell?: number;
  /** which set of inks to print with */
  ink?: keyof typeof INKS;
  /** CSS object-position of the subject, e.g. "50% 40%" */
  focus?: string;
  /** brightness levels: black point, white point (0..1), and gamma */
  levels?: [number, number, number];
  /** fit the whole image inside the box instead of covering it */
  contain?: boolean;
  lens?: boolean;
  className?: string;
  eager?: boolean;
};

export function Dither({
  src,
  srcSet,
  sizes,
  alt,
  cell = 3,
  ink = "violet",
  focus = "50% 50%",
  levels = [0.04, 0.92, 1],
  contain = false,
  lens = true,
  className = "",
  eager = false,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const [cors, setCors] = useState(true); // drop crossOrigin if the server refuses it
  const [mode, setMode] = useState<"wait" | "dither" | "plain">("wait");

  useEffect(() => {
    const el = box.current;
    const im = img.current;
    const cv = cvs.current;
    if (!el || !im || !cv) return;
    if (!cors) {
      setMode("plain");
      return;
    }

    const pal = INKS[ink].map(hex);
    const [fx, fy] = focus.split(" ").map((v) => parseFloat(v) / 100);
    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true });
    const ctx = cv.getContext("2d");
    if (!octx || !ctx) return;

    let seen = false;
    let timers: number[] = [];

    function draw(c: number) {
      const w = el!.clientWidth;
      const h = el!.clientHeight;
      if (!w || !h || !im!.naturalWidth) return;
      const cols = Math.max(2, Math.round(w / c));
      const rows = Math.max(2, Math.round(h / c));
      off.width = cols;
      off.height = rows;
      // cover (or contain) the grid with the image, honouring the focus point
      const iw = im!.naturalWidth;
      const ih = im!.naturalHeight;
      const s = contain ? Math.min(cols / iw, rows / ih) : Math.max(cols / iw, rows / ih);
      const dw = iw * s;
      const dh = ih * s;
      octx!.fillStyle = "#000";
      octx!.fillRect(0, 0, cols, rows);
      octx!.imageSmoothingQuality = "high";
      octx!.drawImage(im!, (cols - dw) * (fx || 0.5), (rows - dh) * (fy || 0.5), dw, dh);
      let data: ImageData;
      try {
        data = octx!.getImageData(0, 0, cols, rows);
      } catch {
        setMode("plain"); // tainted canvas: no CORS
        return;
      }
      const p = data.data;
      const n = pal.length - 1;
      const [lo, hi, g] = levels;
      for (let y = 0, i = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++, i += 4) {
          let l = (0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2]) / 255;
          l = Math.min(1, Math.max(0, (l - lo) / (hi - lo)));
          if (g !== 1) l = Math.pow(l, g);
          const v = l * n;
          let k = Math.floor(v);
          if (v - k > (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64) k++;
          const ink = pal[Math.min(n, k)];
          p[i] = ink[0];
          p[i + 1] = ink[1];
          p[i + 2] = ink[2];
          p[i + 3] = 255;
        }
      }
      cv!.width = cols;
      cv!.height = rows;
      ctx!.putImageData(data, 0, 0);
      setMode("dither");
    }

    function develop() {
      timers.forEach(clearTimeout);
      timers = [];
      if (reduced()) return draw(cell);
      const steps = [cell * 9, cell * 6, cell * 4, cell * 2.5, cell * 1.6, cell];
      steps.forEach((c, i) => timers.push(window.setTimeout(() => draw(c), i * 110)));
    }

    function ready() {
      if (seen) develop();
    }
    if (im.complete && im.naturalWidth) ready();
    im.addEventListener("load", ready);

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !seen) {
          seen = true;
          if (im.complete && im.naturalWidth) develop();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);

    let rt = 0;
    const ro = new ResizeObserver(() => {
      if (!seen) return;
      cancelAnimationFrame(rt);
      rt = requestAnimationFrame(() => draw(cell));
    });
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      im.removeEventListener("load", ready);
      timers.forEach(clearTimeout);
      cancelAnimationFrame(rt);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cors, cell, ink, focus, levels.join(","), contain]);

  // the lens follows the pointer; on touch it opens while pressed
  useEffect(() => {
    const el = box.current;
    if (!el || !lens) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${e.clientX - r.left}px`);
      el.style.setProperty("--ly", `${e.clientY - r.top}px`);
    };
    const on = (e: PointerEvent) => {
      move(e);
      el.classList.add("is-lens");
    };
    const off = () => el.classList.remove("is-lens");
    const up = (e: PointerEvent) => e.pointerType !== "mouse" && off();
    el.addEventListener("pointerenter", on);
    el.addEventListener("pointerdown", on);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", off);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", off);
    return () => {
      el.removeEventListener("pointerenter", on);
      el.removeEventListener("pointerdown", on);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", off);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", off);
    };
  }, [lens]);

  return (
    <div ref={box} className={`cx-dither cx-grain ${mode === "plain" ? "is-plain" : ""} ${mode === "dither" ? "is-dithered" : ""} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        crossOrigin={cors ? "anonymous" : undefined}
        onError={() => cors && setCors(false)}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`cx-dither-photo ${contain ? "object-contain" : "object-cover"}`}
        style={{ objectPosition: focus }}
      />
      <canvas ref={cvs} className="cx-dither-print" aria-hidden />
    </div>
  );
}

/** A live film-grain layer for a whole section. */
export function Grain({ className = "" }: { className?: string }) {
  return <div className={`cx-grain-layer pointer-events-none absolute inset-0 ${className}`} aria-hidden />;
}
