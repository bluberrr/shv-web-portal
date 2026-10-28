// src/components/layout/Header.tsx
// Hides on scroll down, returns on scroll up, and holds the mega menu.
//
// PERFORMANCE NOTE — why the scroll handling is imperative:
//
// The obvious version keeps `hidden` in useState and re-renders on every
// direction change, which re-renders the nav list and the mega menu during a
// scroll. On top of that this bar has backdrop-filter and sits over a canvas
// that repaints every frame, so the browser is already re-blurring its
// backdrop 60 times a second. Adding React reconciliation and a transform
// transition to the same element is what makes it feel like mud.
//
// So the visibility transform is written straight to the DOM node inside a
// rAF callback and never touches React state. React re-renders only when the
// MENU opens or closes — a rare, deliberate event.
//
// Rules the hide logic follows: never hide while a menu is open, never hide
// near the top of the page, and require a few pixels of travel before
// reacting so trackpad jitter doesn't flicker the bar.
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { MegaMenu } from "../navigation/MegaMenu";
import { MobileNav } from "../navigation/MobileNav";
import { NAV } from "../navigation/navData";
import { Logo } from "../brand/Logo";

const HIDE_AFTER = 120; // px from top before hiding is allowed
const THRESHOLD = 6; // px of travel before we believe a direction change

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const shellRef = useRef<HTMLElement>(null);
  const openRef = useRef<string | null>(null);
  const hiddenRef = useRef(false);
  const hoverTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);

  openRef.current = open;

  /* ---------- hide on scroll down, show on scroll up ---------- */
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    let lastY = window.scrollY;
    let ticking = false;

    const setHidden = (next: boolean) => {
      if (next === hiddenRef.current) return; // never touch the DOM needlessly
      hiddenRef.current = next;
      el.style.transform = next
        ? "translate3d(0,calc(-100% - 24px),0)"
        : "translate3d(0,0,0)";
    };

    const read = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) <= THRESHOLD) return;

      // a menu is open, or we are near the top — always visible
      if (openRef.current || y < HIDE_AFTER) setHidden(false);
      else setHidden(delta > 0);

      lastY = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------- opening a menu must reveal the bar ---------- */
  useEffect(() => {
    const el = shellRef.current;
    if (!el || !open) return;
    hiddenRef.current = false;
    el.style.transform = "translate3d(0,0,0)";
  }, [open]);

  /* ---------- close on Escape and on outside click ---------- */
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const onDown = (e: MouseEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) {
        setOpen(null);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const clearTimers = useCallback(() => {
    window.clearTimeout(hoverTimer.current);
    window.clearTimeout(closeTimer.current);
  }, []);

  // hover intent: a short delay in, a longer one out, so dragging the pointer
  // diagonally toward the panel does not slam it shut
  const enter = useCallback(
    (label: string) => {
      clearTimers();
      hoverTimer.current = window.setTimeout(() => setOpen(label), 70);
    },
    [clearTimers]
  );

  const leave = useCallback(() => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(null), 180);
  }, [clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  return (
    <header
      ref={shellRef}
      onMouseLeave={leave}
      className="sticky top-3 z-50 px-3 md:px-4"
      style={{
        transform: "translate3d(0,0,0)",
        transition: "transform 450ms cubic-bezier(.16,1,.3,1)",
        willChange: "transform",
      }}
    >
      <div className="relative mx-auto w-full max-w-[1320px]">
        <div
          className="site-nav flex w-full items-center gap-3 rounded-full border border-neutral-200 py-2 pl-4 pr-2 md:gap-6 md:px-6 md:py-2.5"
          style={{
            // Blur dropped from 22px to 10px. Its cost scales with radius, and
            // this sits over an animating canvas, so it is re-blurred every
            // frame. At this size the visual difference is nil; the cost isn't.
            backgroundColor: "rgba(255,255,255,0.86)",
            backdropFilter: "blur(10px) saturate(1.4)",
            WebkitBackdropFilter: "blur(10px) saturate(1.4)",
            boxShadow: "0 18px 40px -22px rgba(15,23,42,0.28)",
            contain: "paint",
          }}
        >
          {/* The small horizontal lockup: the guidelines' file for 110 to 219 px
              wide. 40 px tall is about 139 px wide on phones, 52 px about 181 px.
              The negative margins let the file's built-in clear space overlap
              the pill's padding instead of making the pill taller. */}
          <Link href="/" aria-label="SHV Groups, home" className="-my-2.5 -ml-2 flex shrink-0 items-center md:-my-3 md:-ml-3">
            <Logo kind="lockup-small" height={40} label="" className="md:hidden" />
            <Logo kind="lockup-small" height={52} label="" className="hidden md:inline-block" />
          </Link>

          <nav className="hidden flex-1 justify-center md:flex" aria-label="Main">
            <ul className="flex items-center gap-1">
              {NAV.map((group) => {
                const isOpen = open === group.label;
                return (
                  <li key={group.label} onMouseEnter={() => enter(group.label)}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpen(isOpen ? null : group.label)}
                      className={[
                        "rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium",
                        "transition-colors duration-200",
                        isOpen
                          ? "bg-black/[0.06] text-neutral-950"
                          : "text-neutral-700 hover:text-neutral-950",
                      ].join(" ")}
                    >
                      {group.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              href="/login"
              className="whitespace-nowrap text-[0.78rem] font-medium text-neutral-700 hover:text-neutral-950"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-neutral-900 px-4 py-1.5 text-[0.78rem] font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white"
            >
              Get started
            </Link>
          </div>

          <div className="ml-auto md:hidden">
            <MobileNav />
          </div>
        </div>

        <MegaMenu groups={NAV} active={open} onClose={() => setOpen(null)} onKeepOpen={clearTimers} />
      </div>
    </header>
  );
}