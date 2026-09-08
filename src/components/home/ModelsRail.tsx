// src/components/home/ModelsRail.tsx
//
// Reads straight from content/catalog.ts. It used to keep its own copy of the
// model list, which meant every model was defined twice: the rail drifted out
// of sync with the real pages, its links still pointed at routes that no
// longer exist, and an image set in the registry appeared on /models but not
// here. One list now, one set of links, one place to change a picture.
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CX } from "../../lib/shv";
import { Media } from "../media/Media";
import { MODELS, SYSTEMS, hrefFor } from "../../content/catalog";

const RAIL = [...MODELS, ...SYSTEMS];

export function ModelsRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? 340) + 20;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="models" className={CX.band}>
      <div className={CX.wrap}>
        <div className="mb-[52px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className={`${CX.h2} max-w-[20ch]`}>The models we build on.</h2>
            <p className="mt-3.5 max-w-[40ch] text-[16px] text-neutral-500">
              One stack, developed in-house, used across research, deployment and
              everything that comes after.
            </p>
          </div>
          <Link
            href="/models"
            className="shrink-0 pb-1.5 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.14)] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]"
          >
            All models
          </Link>
        </div>

        <div className="mb-5 flex justify-end gap-2">
          <RailButton onClick={() => step(-1)} disabled={atStart} label="Previous models" dir="left" />
          <RailButton onClick={() => step(1)} disabled={atEnd} label="More models" dir="right" />
        </div>
      </div>

      <div
        ref={railRef}
        onScroll={sync}
        className="shv-rail flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 pt-1.5 md:px-8 lg:px-[72px]"
      >
        {RAIL.map((m) => (
          <Link
            key={m.slug}
            href={hrefFor(m)}
            data-card
            className={`${CX.card} group w-[clamp(276px,30vw,392px)] shrink-0 snap-start`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Media
                id={m.media}
                sizes="(max-width: 1024px) 80vw, 30vw"
                className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
              />
            </div>
            <div className="p-6 pb-7">
              <span className={CX.chip}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
                {m.kicker}
              </span>
              <h3 className={`mt-4 ${CX.h3}`}>{m.name}</h3>
              <p className={`mt-2.5 ${CX.body}`}>{m.lede}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function RailButton({
  onClick,
  disabled,
  label,
  dir,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  dir: "left" | "right";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-black/10 transition-colors duration-300 hover:bg-[#f4f4f8] disabled:cursor-default disabled:opacity-30"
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