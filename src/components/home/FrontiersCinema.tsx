// src/components/home/FrontiersCinema.tsx
// Replaces ShvInOneLook + DivisionsSection.
// One core splits into five frontiers, holds, and recombines. Pinned and
// scrubbed, so scrolling back plays it in reverse exactly.
//
// Requires: npm i gsap
// Requires: remove `scroll-behavior: smooth` from globals.css — it fights scrub.
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, setNavTheme } from "../../lib/shv";

type Frontier = { name: string; status: string };

const FRONTIERS: Frontier[] = [
  { name: "AI", status: "Active today" },
  { name: "Robotics", status: "In research" },
  { name: "BioEngineering", status: "In research" },
  { name: "Defense", status: "Planned" },
  { name: "Space", status: "Planned" },
];

export function FrontiersCinema() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    if (prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-node]");
      const labels = nodes.map((n) => n.querySelector("[data-node-label]"));

      gsap.set(nodes, {
        position: "absolute",
        left: "50%",
        top: "50%",
        xPercent: -50,
        yPercent: -50,
      });

      const positions = () => {
        const narrow = stage.clientWidth < 700;
        const r = Math.min(stage.clientWidth, stage.clientHeight) * (narrow ? 0.34 : 0.31);
        return nodes.map((_, i) => {
          const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
          return { x: Math.cos(a) * r * (narrow ? 1 : 1.5), y: Math.sin(a) * r };
        });
      };

      let pos = positions();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=340%",
          pin: stage,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setNavTheme(self.progress > 0.12 && self.progress < 0.92);
          },
          onLeave: () => setNavTheme(false),
          onLeaveBack: () => setNavTheme(false),
          onRefresh: () => {
            pos = positions();
          },
        },
      });

      tl.to("[data-open]", { opacity: 0, filter: "blur(14px)", y: -24, duration: 0.7 }, 0)
        .to("[data-scrollnote]", { opacity: 0, duration: 0.4 }, 0)
        .to("[data-bg]", { backgroundColor: "#06060a", duration: 1 }, 0)
        .to("[data-core]", { opacity: 1, scale: 1.05, duration: 1 }, 0.2)

        // the split
        .to("[data-core]", { scale: 0.42, filter: "blur(16px)", duration: 1 }, 1.1)
        .to(
          nodes,
          {
            opacity: 1,
            x: (i: number) => pos[i].x,
            y: (i: number) => pos[i].y,
            duration: 1.6,
            stagger: 0.07,
          },
          1.15
        )
        .from(labels, { opacity: 0, filter: "blur(12px)", y: 10, duration: 1, stagger: 0.07 }, 1.6)

        // recombine
        .to(nodes, { x: 0, y: 0, opacity: 0, filter: "blur(10px)", duration: 1.2, stagger: 0.05 }, 3.6)
        .to("[data-core]", { scale: 1.15, opacity: 0.9, duration: 1.2 }, 3.6)
        .to("[data-close]", { opacity: 1, duration: 0.9 }, 4.1)

        // lights up
        .to(["[data-core]", "[data-close]"], { opacity: 0, filter: "blur(18px)", duration: 0.8 }, 5.2)
        .to("[data-bg]", { backgroundColor: "#ffffff", duration: 0.9 }, 5.3);
    }, root);

    return () => {
      ctx.revert();
      setNavTheme(false);
    };
  }, []);

  return (
    <section ref={rootRef} id="frontiers" className="relative bg-white">
      <div
        ref={stageRef}
        className="relative grid h-[100svh] place-items-center overflow-hidden"
      >
        <div data-bg className="absolute inset-0 bg-white" />

        <h2
          data-open
          className="absolute px-5 text-center text-[clamp(30px,5vw,68px)] font-medium leading-[1.05] tracking-[-0.04em]"
        >
          One intelligence,
          <br />
          built to travel.
        </h2>

        <div
          data-core
          aria-hidden
          className="absolute aspect-square w-[min(46vmin,420px)] rounded-full opacity-0 blur-[28px]"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #fff 0%, #9b8cff 26%, #4436e8 52%, rgba(27,26,94,0) 72%)",
          }}
        />

        {FRONTIERS.map((f) => (
          <div
            key={f.name}
            data-node
            className="flex flex-col items-center gap-3.5 opacity-0 will-change-transform"
          >
            <span
              aria-hidden
              className="h-[76px] w-[76px] rounded-full blur-[11px] sm:h-28 sm:w-28"
              style={{
                background:
                  "radial-gradient(circle at 42% 38%, #fff 0%, #9b8cff 34%, #4436e8 66%, rgba(68,54,232,0) 82%)",
              }}
            />
            <div data-node-label className="text-center text-white">
              <h3 className="text-[clamp(17px,1.7vw,23px)] font-medium tracking-[-0.02em]">
                {f.name}
              </h3>
              <span className="mt-1 block text-[13px] text-white/50">{f.status}</span>
            </div>
          </div>
        ))}

        <h2
          data-close
          className="absolute px-5 text-center text-[clamp(30px,5vw,68px)] font-medium leading-[1.05] tracking-[-0.04em] text-white opacity-0"
        >
          Every frontier,
          <br />
          from the same mind.
        </h2>

        <span
          data-scrollnote
          className="absolute bottom-10 text-[13px] tracking-[0.04em] text-neutral-400"
        >
          Scroll
        </span>
      </div>
    </section>
  );
}