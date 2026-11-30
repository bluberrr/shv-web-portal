// src/components/home/ModelsRail.tsx
//
// Reads straight from content/catalog.ts, so the rail can never drift out of
// sync with the real pages.
//
// INFINITE IN BOTH DIRECTIONS: the list is rendered three times and the rail
// starts on the middle copy. Whenever scrolling settles inside the first or
// last copy, the position is moved by exactly one copy's width. Every card
// sits at the same spot in each copy, so the jump is invisible and you can
// keep going left or right for ever. The two outer copies are hidden from
// screen readers and keyboard focus, so assistive tech sees each model once.
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { CX } from "../../lib/shv";
import { Media } from "../media/Media";
import { MODELS, SYSTEMS, hrefFor } from "../../content/catalog";

const RAIL = [...MODELS, ...SYSTEMS];
const COPIES = [0, 1, 2] as const;

export function ModelsRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<number | undefined>(undefined);

  /** width of one full copy of the list, gap included */
  const copyWidth = useCallback(() => {
    const el = railRef.current;
    if (!el) return 0;
    const cards = el.querySelectorAll<HTMLElement>("[data-card]");
    if (cards.length < RAIL.length * 2) return 0;
    return cards[RAIL.length].offsetLeft - cards[0].offsetLeft;
  }, []);

  /** if we have wandered into an outer copy, step back to the middle one */
  const recentre = useCallback(() => {
    const el = railRef.current;
    const w = copyWidth();
    if (!el || !w) return;
    if (el.scrollLeft < w * 0.5) el.scrollLeft += w;
    else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w;
  }, [copyWidth]);

  // start on the middle copy, and keep it there across resizes
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const place = () => {
      const w = copyWidth();
      if (w) el.scrollLeft = w;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [copyWidth]);

  // recentre once scrolling has come to rest: on `scrollend` where the
  // browser has it, and after a short quiet period everywhere else
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onScroll = () => {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(recentre, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", recentre);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", recentre);
      window.clearTimeout(settleTimer.current);
    };
  }, [recentre]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    recentre(); // guarantees there is always room to move either way
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? 240) + 28; // card + gap-7
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="models" className={CX.band}>
      <div className={CX.wrap}>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className={`${CX.h2} max-w-[20ch]`}>The models we build on.</h2>
            <p className="mt-3.5 max-w-[40ch] text-[16px] text-neutral-500">
              One stack, developed in-house, used across research, deployment and
              everything that comes after.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <Link
              href="/models"
              className="pb-1.5 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.14)] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]"
            >
              All models
            </Link>
            <div className="flex gap-2">
              <RailButton onClick={() => step(-1)} label="Previous models" dir="left" />
              <RailButton onClick={() => step(1)} label="More models" dir="right" />
            </div>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="shv-rail flex snap-x snap-mandatory overflow-x-auto px-5 pb-6 pt-1.5 md:px-8 lg:px-[72px]"
        // inline because .shv-rail in globals.css sets its own 20px gap and
        // would otherwise win over a Tailwind class. 28px is about 0.7 cm.
        style={{ gap: 28 }}
      >
        {COPIES.map((copy) =>
          RAIL.map((m) => {
            const clone = copy !== 1;
            return (
              <Link
                key={`${copy}-${m.slug}`}
                href={hrefFor(m)}
                data-card
                aria-hidden={clone || undefined}
                tabIndex={clone ? -1 : undefined}
                // Full-bleed card, laid out in reading order: the picture's
                // focal point in the middle stays clear, the area sits top
                // left where reading starts, the name and two lines of
                // summary sit at the bottom, and the arrow says it opens.
                // Each text zone has its own fade, so the middle stays bright.
                className="group relative block aspect-[4/5] w-[min(78vw,320px)] snap-start sm:w-[clamp(260px,24vw,340px)] overflow-hidden rounded-[26px] bg-[#0b0b12] text-white outline-none focus-visible:ring-2 focus-visible:ring-[#9b8cff] focus-visible:ring-offset-2"
                style={{ flex: "0 0 auto" }}
              >
                <Media
                  id={m.media}
                  sizes="(max-width: 1024px) 70vw, 24vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[26%] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent)]" />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.7)_45%,transparent)]" />

                <p className="absolute left-6 right-6 top-5 text-[13px] font-medium tracking-[0.01em] text-white/75">{m.kicker}</p>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-end justify-between gap-3">
                    <h3 className="text-[24px] font-medium leading-[1.1] tracking-[-0.025em] text-white">{m.name}</h3>
                    <span
                      aria-hidden
                      className="mb-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-[#0b0b12]"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 min-h-[3em] text-[14px] leading-[1.5] text-white/75">{m.lede}</p>
                </div>
              </Link>
            );
          }),
        )}
      </div>
    </section>
  );
}

function RailButton({ onClick, label, dir }: { onClick: () => void; label: string; dir: "left" | "right" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-black/10 transition-colors duration-300 hover:bg-[#f4f4f8]"
    >
      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden>
        <path
          d={dir === "left" ? "M10.5 3.5 5.5 8.5l5 5" : "m6.5 3.5 5 5-5 5"}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}