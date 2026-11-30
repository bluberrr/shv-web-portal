// src/components/home/Hero.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CX, prefersReducedMotion } from "../../lib/shv";

type Particle = {
  x: number;
  y: number;
  px: number;
  py: number;
  life: number;
  age: number;
  wd: number;
  sp: number;
  c: string;
};

const COLORS = ["#4436e8", "#7b5cff", "#2aa7ff", "#1b1a5e", "#b9a6ff"];

/** true when the site is in its dark theme (<html data-theme="dark">) */
const DARK = () => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let parts: Particle[] = [];
    let raf = 0;
    let t = 0;
    let resizeTimer: number | undefined;

    // where the mouse is, and where the field has caught up to
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: 0, tActive: 0 };

    function seed(): Particle {
      // composition weighted right so the headline column stays clear
      const cx = w * (0.52 + Math.random() * 0.42);
      const cy = h * (0.5 + (Math.random() - 0.5) * 0.85);
      const r = Math.pow(Math.random(), 0.6) * Math.min(w, h) * 0.34;
      const a = Math.random() * Math.PI * 2;
      return {
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        px: 0,
        py: 0,
        life: 60 + Math.random() * 420,
        age: 0,
        wd: 0.35 + Math.random() * 1.5,
        sp: 0.5 + Math.random() * 1.1,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    function size() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = DARK() ? "#000" : "#fff";
      ctx.fillRect(0, 0, w, h);
      const count = Math.round(Math.min(1000, (w * h) / 1700));
      parts = Array.from({ length: count }, () => {
        const p = seed();
        p.px = p.x;
        p.py = p.y;
        p.age = Math.random() * p.life;
        return p;
      });
    }

    // layered trig instead of a noise library — smooth and cheap
    function angleAt(x: number, y: number, time: number) {
      const s = 0.0015;
      let a =
        Math.sin(x * s + time * 0.11) *
        Math.cos(y * s * 1.25 - time * 0.085) *
        Math.PI;
      a += Math.sin((x * 0.6 + y) * s * 0.75 - time * 0.05) * 0.9;
      a += Math.cos(y * s * 2.1 + time * 0.04) * 0.35;
      return a;
    }

    function step(drawOnly = false) {
      if (!ctx) return;
      t += 0.016;

      // breathing: one cycle every ~5s, the pace of a resting body
      const breath = 0.5 + 0.5 * Math.sin(t * ((Math.PI * 2) / 5));
      const gain = 0.78 + breath * 0.34;

      // viscous lean — attention, not tracking
      pointer.x += (pointer.tx - pointer.x) * 0.022;
      pointer.y += (pointer.ty - pointer.y) * 0.022;
      pointer.active += (pointer.tActive - pointer.active) * 0.02;

      ctx.globalCompositeOperation = "source-over";
      // light theme: ink settles on paper (multiply). Dark theme: light
      // accumulates on black (lighter). Same field, same motion.
      const dark = DARK();
      ctx.fillStyle = dark ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.026)";
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = dark ? "lighter" : "multiply";
      ctx.lineCap = "round";

      const R = Math.min(w, h) * 0.42;

      for (const p of parts) {
        p.px = p.x;
        p.py = p.y;
        let a = angleAt(p.x, p.y, t);

        if (!drawOnly && pointer.active > 0.01) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            const fall = 1 - d / R;
            const toward = Math.atan2(-dy, -dx);
            a += Math.sin(toward - a) * fall * 1.5 * pointer.active;
          }
        }

        p.x += Math.cos(a) * p.sp * gain;
        p.y += Math.sin(a) * p.sp * gain;
        p.age++;

        const fade =
          Math.min(1, p.age / 40) * Math.min(1, (p.life - p.age) / 60);
        ctx.strokeStyle = p.c;
        // light accumulating on black needs more presence than ink on paper
        ctx.globalAlpha = (dark ? 0.12 : 0.05) * fade * (0.7 + breath * 0.5);
        ctx.lineWidth = p.wd;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        if (p.age > p.life || p.x < -80 || p.x > w + 80 || p.y < -80 || p.y > h + 80) {
          Object.assign(p, seed());
          p.px = p.x;
          p.py = p.y;
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      step();
      raf = requestAnimationFrame(loop);
    }

    function start() {
      size();
      cancelAnimationFrame(raf);
      if (reduced) {
        // settle one still frame instead of animating
        for (let i = 0; i < 320; i++) step(true);
        return;
      }
      loop();
    }

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(start, 180);
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      pointer.tActive = 1;
    };
    const onLeave = () => {
      pointer.tActive = 0;
    };

    // pause when the hero is off screen — it is the only always-on cost here
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          if (!raf) loop();
        } else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 }
    );

    start();
    io.observe(section);
    window.addEventListener("resize", onResize);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    const id = window.requestAnimationFrame(() => setLoaded(true));

    return () => {
      cancelAnimationFrame(raf);
      window.cancelAnimationFrame(id);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // the one entrance sequence on the page
  const rise = (delay: string) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "none" : "translateY(18px)",
    filter: loaded ? "blur(0px)" : "blur(8px)",
    transition:
      "opacity 1.2s cubic-bezier(.16,1,.3,1), transform 1.2s cubic-bezier(.16,1,.3,1), filter 1.2s cubic-bezier(.16,1,.3,1)",
    transitionDelay: delay,
  });

  return (
    <section
      ref={sectionRef}
      className="relative -mt-[60px] flex min-h-[100svh] items-center overflow-hidden md:-mt-[64px]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 block h-full w-full"
      />
      {/* keeps the headline legible over the field */}
      <div
        aria-hidden
        // colours live in globals.css (.hero-veil) so the dark theme can swap them
        className="hero-veil pointer-events-none absolute inset-0"
      />

      <div className={`relative z-10 w-full pt-16 ${CX.wrap}`}>
        <h1 className={`${CX.h1} max-w-[14ch]`} style={rise("0s")}>
          Building intelligence that feels present.
        </h1>
        <p className={`mt-7 max-w-[46ch] ${CX.lede}`} style={rise("0.1s")}>
          SHV Groups is a research lab working on general intelligence, emotional
          systems, and the models that will carry them into the physical world.
        </p>
        <div className="mt-10 flex flex-wrap gap-3" style={rise("0.22s")}>
          <Link href="/models" className={CX.pill}>
            Explore the stack
          </Link>
          <Link href="/research" className={CX.pillGhost}>
            Read the research
          </Link>
        </div>
      </div>
    </section>
  );
}