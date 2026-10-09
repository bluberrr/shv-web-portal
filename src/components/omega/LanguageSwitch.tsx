// src/components/omega/LanguageSwitch.tsx
//
// A globe and a short language code. Nothing louder than that until it is
// clicked. The menu lists each language in its own script, with the English
// name underneath for anyone who cannot read that script.
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LANGS, type LangCode } from "../../content/omega/i18n";

export function LanguageSwitch({
  lang,
  label,
  onChange,
  direction = "down",
}: {
  lang: LangCode;
  label: string;
  onChange: (l: LangCode) => void;
  /** Which way the menu opens. Use "up" near the bottom of the screen. */
  direction?: "up" | "down";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${label}: ${current.native}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px] text-white/55 transition-colors duration-300 hover:bg-white/[0.06] hover:text-white"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
          <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.1" />
          <path d="M1.8 8h12.4M8 1.6c1.8 1.9 2.7 4 2.7 6.4S9.8 12.5 8 14.4M8 1.6C6.2 3.5 5.3 5.6 5.3 8s.9 4.5 2.7 6.4" stroke="currentColor" strokeWidth="1.1" />
        </svg>
        <span>{current.short}</span>
      </button>

      {open && (
        <ul
          id={menuId}
          role="listbox"
          aria-label={label}
          className={`omega-fade absolute right-0 z-50 w-[220px] overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0f1c]/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl ${
            direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {LANGS.map((l) => {
            const on = l.code === lang;
            return (
              <li key={l.code} role="option" aria-selected={on}>
                <button
                  type="button"
                  lang={l.code}
                  onClick={() => {
                    onChange(l.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[12px] px-3 py-2 text-left transition-colors duration-200 ${
                    on ? "bg-white/[0.08] text-white" : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span className="flex flex-col">
                    <span className="text-[14px] leading-[1.3]">{l.native}</span>
                    {l.code !== "en" && <span className="text-[11.5px] leading-[1.3] text-white/35">{l.english}</span>}
                  </span>
                  {on && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M3 7.4l2.6 2.6L11 4.6" stroke="#9b8cff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}