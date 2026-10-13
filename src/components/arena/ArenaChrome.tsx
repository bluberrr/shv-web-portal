// src/components/arena/ArenaChrome.tsx
//
// The moving parts of the Arena page: the sticky section bar (which section
// you are reading) and the reveal-on-scroll. Everything else on the page is
// rendered on the server.
"use client";

import { useEffect, useRef, useState } from "react";

/** Adds .is-in to every [data-reveal] inside .arena-root as it scrolls in. */
export function ArenaReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".arena-root [data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export function ArenaSectionBar({
  sections,
  cta,
}: {
  sections: { id: string; label: string }[];
  cta: { href: string; label: string };
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const ul = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  // keep the active item in view on phones, where the bar scrolls sideways
  useEffect(() => {
    const list = ul.current;
    const el = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Arena" className="sticky top-0 z-40 border-y border-black/[0.09] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-[1320px] items-center gap-6 px-5 md:px-8 lg:px-[72px]">
        <span className="hidden shrink-0 text-[14px] font-medium tracking-[-0.01em] text-neutral-950 lg:block">Arena</span>
        <ul ref={ul} className="arena-noscroll flex flex-1 items-center gap-1 overflow-x-auto lg:justify-center">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`block rounded-full px-3 py-1.5 text-[13px] transition-colors duration-300 ${
                  active === s.id ? "bg-black/[0.055] text-neutral-950" : "text-neutral-500 hover:text-neutral-950"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 sm:block"
        >
          {cta.label} ↗
        </a>
      </div>
    </nav>
  );
}
