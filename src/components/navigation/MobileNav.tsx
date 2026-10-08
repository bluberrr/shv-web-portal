// src/components/navigation/MobileNav.tsx
//
// Full-screen sheet for phones and small tablets.
//
// WHY A PORTAL: the old dropdown was rendered inside the header pill, and that
// pill has `contain: paint` (for scroll performance) and the header itself
// carries a transform. Both clip descendants to the pill's own box, so the
// menu opened but was cut away to nothing. Rendering into document.body puts
// the sheet outside both, which is why it now shows.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NAV_FLAT } from "./navData";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  // close whenever the route changes
  useEffect(() => {
    setOpen(false);
    setSection(null);
  }, [pathname]);

  // lock page scroll behind the sheet, close on Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // never leave a phone sheet open after rotating to a desktop-width layout
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => {
    setOpen(false);
    setSection(null);
  };

  const sheet = (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="shv-clear fixed inset-0 z-[100] flex flex-col bg-white md:hidden"
    >
      <div className="flex items-center justify-between px-6 pb-2 pt-[max(18px,env(safe-area-inset-top))]">
        <Link href="/" onClick={close} className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shv-logo.svg" alt="" className="h-6 w-auto" />
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em]">SHV Groups</span>
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Close navigation"
          className="grid h-10 w-10 place-items-center rounded-full bg-black/[0.055]"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6 pt-4" aria-label="Mobile">
        {NAV_FLAT.map((group) => {
          const expanded = section === group.label;
          return (
            <div key={group.label} className="border-b border-black/[0.07]">
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setSection(expanded ? null : group.label)}
                className="flex w-full items-center justify-between py-[18px] text-left text-[22px] font-medium tracking-[-0.02em]"
              >
                {group.label}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                  className="text-neutral-400"
                  style={{
                    transform: expanded ? "rotate(45deg)" : "none",
                    transition: "transform 400ms cubic-bezier(.16,1,.3,1)",
                  }}
                >
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              {expanded && (
                <ul className="shv-clear flex flex-col pb-5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-[16.5px] text-neutral-600 active:text-neutral-950"
                      >
                        {link.label}
                        {link.tag && <span className="shrink-0 text-[12.5px] text-neutral-400">{link.tag}</span>}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={group.href}
                      onClick={close}
                      className="block py-2.5 text-[16.5px] text-[#4436e8]"
                    >
                      All of {group.label}
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="flex gap-3 border-t border-black/[0.07] px-6 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
        <Link
          href="/login"
          onClick={close}
          className="inline-flex flex-1 items-center justify-center rounded-full px-5 py-3.5 text-[15px] font-medium ring-1 ring-black/10"
        >
          Log in
        </Link>
        <Link
          href="/signup"
          onClick={close}
          className="inline-flex flex-1 items-center justify-center rounded-full bg-neutral-950 px-5 py-3.5 text-[15px] font-medium text-white"
        >
          Get started
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-full border border-neutral-900 bg-white px-4 py-1.5 text-xs font-medium text-neutral-900"
      >
        Menu
      </button>
      {mounted && open && createPortal(sheet, document.body)}
    </>
  );
}