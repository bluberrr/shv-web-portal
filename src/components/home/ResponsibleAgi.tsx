// src/components/home/ResponsibleAgi.tsx
//
// A black panel rises to cover the whole page, the tagline resolves, and it
// lifts away to reveal the footer.
//
// NOTE ON THE TRANSFORM: the panel's position is written directly to
// element.style.transform from a plain proxy object that GSAP tweens. GSAP
// never parses or owns the transform here. That is deliberate — mixing a CSS
// percentage transform with GSAP's own transform handling is what broke the
// first version of this section: GSAP reads the computed matrix back as pixels
// and a `yPercent` tween then stacks on top of a pixel offset it cannot see.
// Writing the string ourselves removes the entire class of problem.
"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PALETTE, prefersReducedMotion, setNavTheme } from "../../lib/shv";

type Streak = {
  x: number;
  y: number;
  px: number;
  py: number;
  dir: 1 | -1;
  sp: number;
  wd: number;
  ph: number;
  amp: number;
  a: number;
  c: string;
};

const COLORS = ["#b9a6ff", "#7b5cff", "#6fd3ff", "#ffffff"];

/**
 * `children` render at the BOTTOM of the scroll spacer. The trigger ends when
 * the spacer's bottom meets the viewport bottom — which is the moment the
 * panel finishes lifting — so whatever is passed here is what the curtain
 * lifts away to reveal. Leave it empty and you get one blank screen instead.
 */
export function ResponsibleAgi({ children }: { children?: ReactNode }) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const spacer = spacerRef.current;
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    if (!spacer || !panel || !canvas) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const reduced = prefersReducedMotion();

    /* ---------- the convergence field ---------- */
    let w = 0;
    let h = 0;
    let parts: Streak[] = [];
    let raf = 0;
    let running = false;
    let t = 0;

    function spawn(dir: 1 | -1): Streak {
      return {
        x: dir > 0 ? -40 - Math.random() * w * 0.5 : w + 40 + Math.random() * w * 0.5,
        y: h * 0.66 + (Math.random() - 0.5) * h * 0.78,
        px: 0,
        py: 0,
        dir,
        sp: 1.15 + Math.random() * 2.1,
        wd: 0.3 + Math.random() * 1.1,
        ph: Math.random() * Math.PI * 2,
        amp: 0.3 + Math.random() * 0.9,
        a: 0.05 + Math.random() * 0.1,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    function size() {
      if (!canvas || !ctx2d) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.fillStyle = PALETTE.ink;
      ctx2d.fillRect(0, 0, w, h);
      const n = Math.round(Math.min(1500, (w * h) / 1450));
      parts = Array.from({ length: n }, (_, i) => spawn(i % 2 ? 1 : -1));
    }

    function frame() {
      if (!ctx2d) return;
      t += 0.016;
      const cx = w * 0.5;
      const cy = h * 0.66;

      ctx2d.globalCompositeOperation = "source-over";
      ctx2d.fillStyle = "rgba(6,6,10,0.07)";
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.globalCompositeOperation = "lighter";
      ctx2d.lineCap = "round";

      // How far a streak keeps travelling after it crosses the centre. The two
      // streams overlap across this band instead of stopping at a seam, so
      // they read as one light meeting itself.
      const reach = w * 0.16;

      for (const p of parts) {
        p.px = p.x;
        p.py = p.y;
        const d = Math.abs(p.x - cx) / (w * 0.5); // 1 at the edge, 0 where they meet
        const past = (p.x - cx) * p.dir; // < 0 still arriving, > 0 crossed over
        const ease = Math.max(0.26, d * d); // slow as they arrive, but never stall
        p.x += p.dir * p.sp * ease * 2.3;
        p.y += Math.sin(t * 0.5 + p.ph) * p.amp * ease;
        p.y += (cy - p.y) * 0.0055; // the horizon gathers them

        // brightest where the streams meet; once across, fade into the other side
        const glow = 1 - Math.min(1, d);
        const fade = past > 0 ? Math.max(0, 1 - past / reach) : 1;
        ctx2d.strokeStyle = p.c;
        ctx2d.globalAlpha = p.a * (0.25 + glow * glow * 1.5) * fade;
        ctx2d.lineWidth = p.wd * (1 + glow * 1.6);
        ctx2d.beginPath();
        ctx2d.moveTo(p.px, p.py);
        ctx2d.lineTo(p.x, p.y);
        ctx2d.stroke();

        if (past > reach) Object.assign(p, spawn(p.dir));
      }
      ctx2d.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    function play(on: boolean) {
      if (on && !running) {
        running = true;
        size();
        frame();
      } else if (!on && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }

    const onResize = () => {
      if (running) size();
    };
    window.addEventListener("resize", onResize);

    if (reduced) {
      panel.style.transform = "none";
      panel.style.position = "relative";
      panel.style.height = "100svh";
      spacer.style.display = "none";
      size();
      return () => window.removeEventListener("resize", onResize);
    }

    /* ---------- the curtain ---------- */
    gsap.registerPlugin(ScrollTrigger);

    // we own this string; GSAP only ever sees a plain number
    const slide = { y: 101 };
    const apply = () => {
      panel.style.transform = `translate3d(0, ${slide.y}%, 0)`;
    };
    apply();

    const gctx = gsap.context(() => {
      // Query the PANEL, not the context scope. The context is scoped to the
      // spacer, which is a sibling of the panel and contains nothing — a
      // scoped selector string here silently returns [] and the tween does
      // nothing. This is why the copy never appeared.
      const items = Array.from(panel.querySelectorAll<HTMLElement>("[data-c-item]"));

      // Hidden state set here, not in the class list, so a future selector
      // failure leaves the text visible rather than invisible.
      gsap.set(items, { opacity: 0, filter: "blur(14px)", y: 14 });

      gsap.timeline({
        scrollTrigger: {
          trigger: spacer,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            play(self.progress > 0.001 && self.progress < 0.999);
            setNavTheme(self.progress > 0.16 && self.progress < 0.9);
          },
          onLeave: () => {
            play(false);
            setNavTheme(false);
          },
          onLeaveBack: () => {
            play(false);
            setNavTheme(false);
          },
        },
      })
        // the black rises
        .to(slide, { y: 0, duration: 1.6, ease: "none", onUpdate: apply }, 0)
        // the words resolve, one at a time
        .to(items, { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.1, stagger: 0.28 }, 1.9)
        // hold — nothing moves but the light
        .to({}, { duration: 2.4 }, 3.4)
        // and it lifts away
        .to(items, { opacity: 0, filter: "blur(10px)", duration: 0.7 }, 6.0)
        .to(slide, { y: -101, duration: 1.5, ease: "none", onUpdate: apply }, 6.4);
    }, spacer);

    return () => {
      gctx.revert();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      setNavTheme(false);
    };
  }, []);

  return (
    <>
      {/* scroll distance for the sequence; children sit at its foot */}
      <div ref={spacerRef} className="relative h-[420svh]">
        <div className="absolute inset-x-0 bottom-0">{children}</div>
      </div>

      <div
        ref={panelRef}
        className="pointer-events-none fixed inset-0 z-[45] grid place-items-center overflow-hidden bg-[#06060a] will-change-transform"
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(76% 52% at 50% 33%, rgba(6,6,10,.95) 0%, rgba(6,6,10,.68) 44%, rgba(6,6,10,0) 78%)",
          }}
        />

        <div className="relative z-10 max-w-[840px] -translate-y-[9vh] px-5 text-center text-white">
          <h2
            data-c-item
            className="text-[clamp(38px,6.4vw,86px)] font-medium leading-[1.02] tracking-[-0.042em]"
          >
            Responsible AGI
          </h2>
          <p
            data-c-item
            className="mt-5 text-[clamp(17px,2.1vw,26px)] tracking-[-0.015em] text-white/60"
          >
            Where intelligence meets presence.
          </p>
          <p
            data-c-item
            className="mx-auto mt-7 max-w-[50ch] text-[16.5px] leading-[1.6] text-white/45"
          >
            Capability arrives whether or not anyone is ready for it. Every model
            we release ships behind tiered access, human oversight, and a safety
            framework we publish in full.
          </p>
          <Link
            data-c-item
            href="/tulips"
            className="pointer-events-auto mt-9 inline-block pb-1.5 text-[15px] text-white/80 shadow-[inset_0_-1px_0_rgba(255,255,255,.28)] transition-colors duration-300 hover:text-white"
          >
            Learn About Project Tulips, AGI Safety and Alignment Committee
          </Link>
        </div>
      </div>
    </>
  );
}