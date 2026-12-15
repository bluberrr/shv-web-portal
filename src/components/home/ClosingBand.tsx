// src/components/home/ClosingBand.tsx
// Sits inside the ResponsibleAgi spacer, so the curtain lifts away to reveal
// it. This is where the "For builders / partners / researchers" switcher went
// after it was cut from the hero — it was clutter at the top of the page and
// it is the right question at the bottom of it.
"use client";

import Link from "next/link";
import { useState } from "react";
import { CX } from "../../lib/shv";

type Audience = {
  id: string;
  label: string;
  body: string;
  cta: { label: string; href: string };
};

const AUDIENCES: Audience[] = [
  {
    id: "builders",
    label: "Builders",
    body:
      "Put your agent in Arena, guard what it does with Veto, and keep long generations on task with Eunoia-4B-mini. Docs, quickstarts and an open match dataset.",
    cta: { label: "Read the docs", href: "https://developers.shvgroups.com/docs" },
  },
  {
    id: "partners",
    label: "Partners",
    body:
      "Work with us on long-horizon problems where the model is the hard part: defense, biology, and systems that have to hold up for decades.",
    cta: { label: "Talk to the team", href: "/company/contact" },
  },
  {
    id: "researchers",
    label: "Researchers",
    body:
      "Eunoia-4b-mini is open. Read what we publish, reproduce it on your own hardware, and tell us where we got it wrong.",
    cta: { label: "Browse research", href: "/research" },
  },
];

export function ClosingBand() {
  const [active, setActive] = useState(AUDIENCES[0].id);
  const current = AUDIENCES.find((a) => a.id === active) ?? AUDIENCES[0];

  return (
    <section className="bg-white pb-[clamp(72px,9vw,128px)] pt-[clamp(64px,8vw,112px)]">
      <div className={CX.wrap}>
        <h2 className={`${CX.h2} max-w-[16ch]`}>Where do you come in?</h2>

        <div
          role="tablist"
          aria-label="Choose how you work with SHV"
          className="mt-9 flex w-full max-w-full rounded-full bg-[#f4f4f8] p-1.5 sm:inline-flex sm:w-auto"
        >
          {AUDIENCES.map((a) => {
            const on = a.id === active;
            return (
              <button
                key={a.id}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setActive(a.id)}
                className={[
                  "flex-1 rounded-full px-3 py-2.5 text-[14px] font-medium sm:flex-none sm:px-6 sm:text-[15px]",
                  "transition-colors duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)]",
                  on
                    ? "bg-neutral-950 text-white"
                    : "text-neutral-600 hover:text-neutral-950",
                ].join(" ")}
              >
                {a.label}
              </button>
            );
          })}
        </div>

        {/* keyed so the copy re-mounts and clears from blur on every change —
            the same motion idea as everything else on the page */}
        <div key={current.id} className="mt-10 max-w-[58ch] shv-clear">
          <p className={CX.lede}>{current.body}</p>
          <Link href={current.cta.href} className={`${CX.pill} mt-8`}>
            {current.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
