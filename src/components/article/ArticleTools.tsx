// src/components/article/ArticleTools.tsx
//
// The small pieces every article page shares: a reading progress line at
// the top of the window, and a row of share buttons. Both are client
// components; the article text itself stays server-rendered.
"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------ reading progress */

/** A hairline across the top of the window that fills as you read. */
export function ReadingProgress({ target = "article" }: { target?: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(target);
    if (!el || !bar.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [target]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-[#4436e8]" />
    </div>
  );
}

/* --------------------------------------------------------------- sharing */

const ICON = {
  link: "M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  share: "M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6",
};

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const btn =
  "inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-full px-3 text-[13.5px] text-neutral-600 ring-1 ring-inset ring-neutral-200 transition-colors hover:bg-neutral-100 hover:text-neutral-950";

/**
 * Copy link, X, LinkedIn, WhatsApp, and the phone's own share sheet where
 * there is one. `url` must be absolute.
 */
export function ShareBar({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  useEffect(() => setNative(typeof navigator !== "undefined" && "share" in navigator), []);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "X", href: `https://x.com/intent/post?text=${t}&url=${u}&via=GroupsShv` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the address bar still works */
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="mr-1 hidden text-[13px] text-neutral-500 sm:inline">Share</span>
      <button type="button" onClick={copy} className={btn} aria-label="Copy link">
        <Glyph d={copied ? ICON.check : ICON.link} />
        <span aria-live="polite" className="hidden sm:inline">
          {copied ? "Copied" : "Copy link"}
        </span>
      </button>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={btn}>
          {l.label}
        </a>
      ))}
      {native && (
        <button
          type="button"
          className={`${btn} sm:hidden`}
          aria-label="More sharing options"
          onClick={() => navigator.share({ title, url }).catch(() => {})}
        >
          <Glyph d={ICON.share} />
        </button>
      )}
    </div>
  );
}
