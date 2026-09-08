// src/components/navigation/MobileNav.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV_FLAT } from "./navData";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setSection(null);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center rounded-full border border-neutral-900 bg-white px-4 py-1.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div className="shv-clear absolute right-0 top-full z-50 mt-4 flex max-h-[75svh] w-[92vw] max-w-[340px] flex-col gap-1 overflow-y-auto rounded-[28px] border border-neutral-200 bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.15)] md:hidden">
          {NAV_FLAT.map((group) => {
            const expanded = section === group.label;
            return (
              <div key={group.label}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setSection(expanded ? null : group.label)}
                  className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-[15px] font-medium transition-colors hover:bg-[#f4f4f8]"
                >
                  {group.label}
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    aria-hidden
                    style={{
                      transform: expanded ? "rotate(90deg)" : "none",
                      transition: "transform 400ms cubic-bezier(.16,1,.3,1)",
                    }}
                  >
                    <path
                      d="m5.5 3 4.5 4.5L5.5 12"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {expanded && (
                  <ul className="shv-clear mb-1 flex flex-col gap-0.5 pb-2 pl-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={close}
                          className="block rounded-xl px-3 py-2 text-[14.5px] text-neutral-600 transition-colors hover:bg-[#f4f4f8] hover:text-neutral-950"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={group.href}
                        onClick={close}
                        className="block rounded-xl px-3 py-2 text-[14.5px] text-neutral-400 transition-colors hover:text-neutral-950"
                      >
                        Everything in {group.label}
                      </Link>
                    </li>
                  </ul>
                )}
              </div>
            );
          })}

          <div className="mt-2 flex flex-col gap-2.5 border-t border-neutral-100 pt-4">
            <Link
              href="/login"
              onClick={close}
              className="text-center text-sm font-medium text-neutral-600 hover:text-neutral-950"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={close}
              className="inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}