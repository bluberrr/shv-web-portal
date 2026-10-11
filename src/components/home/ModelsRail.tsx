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
                className={`${CX.card} group w-[clamp(200px,17vw,250px)] snap-start rounded-[22px]`}
                style={{ flex: "0 0 auto" }}
              >
                <div className="relative aspect-[3/3] overflow-hidden">
                  <Media
                    id={m.media}
                    sizes="(max-width: 1024px) 60vw, 18vw"
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                  />
                </div>
                <div className="p-4 pb-5">
                  <span className={CX.chip}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
                    {m.kicker}
                  </span>
                  <h3 className="mt-3 text-[17px] font-medium leading-[1.25] tracking-[-0.015em]">{m.name}</h3>
                  <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-[1.5] text-neutral-600">{m.lede}</p>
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