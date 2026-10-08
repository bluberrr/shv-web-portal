// src/components/legal/TocSpy.tsx
// Desktop contents list that marks the section you are reading.
"use client";

import { useEffect, useState } from "react";

export function TocSpy({ items }: { items: { id: string; n: number; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-legal-section]"));
    if (!sections.length) return;

    // The active section is the last one whose top has passed a line a third
    // of the way down the screen. Cheap, and correct for very short sections.
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.33;
      let current = sections[0].id;
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <ol className="space-y-1 border-l border-black/[0.08]">
      {items.map((t) => {
        const on = t.id === active;
        return (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              aria-current={on ? "location" : undefined}
              className={`-ml-px flex gap-3 border-l py-1.5 pl-4 text-[13.5px] leading-[1.4] transition-colors duration-300 ${
                on
                  ? "border-neutral-950 text-neutral-950"
                  : "border-transparent text-neutral-500 hover:text-neutral-950"
              }`}
            >
              <span className="w-4 shrink-0 tabular-nums text-neutral-400">{t.n}</span>
              {t.title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}