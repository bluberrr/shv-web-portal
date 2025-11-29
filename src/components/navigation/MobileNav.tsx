// components/navigation/MobileNav.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { NavLink } from "../../components/navigation/NavLink";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/divisions", label: "Divisions" },
  { href: "/utopian-space", label: "Utopian Space" },
  { href: "/developers", label: "For Developers" },
  { href: "/company", label: "Company" },
  { href: "/resources", label: "Resources" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center rounded-full border border-neutral-900 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em]"
      >
        Menu
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm md:hidden">
          <div className="absolute right-0 top-0 h-full w-[80%] max-w-xs bg-white shadow-xl border-l border-neutral-200">
            <div className="flex items-center justify-between px-4 py-4 border-b border-neutral-200">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
                SHV Groups
              </span>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setOpen(false)}
                className="text-xs text-neutral-600"
              >
                Close
              </button>
            </div>

            <nav className="flex flex-col gap-4 px-4 py-4 text-sm">
              {navItems.map((item) => (
                <div key={item.href} onClick={() => setOpen(false)}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </div>
              ))}
            </nav>

            <div className="mt-2 border-t border-neutral-200 px-4 py-4 flex flex-col gap-2 text-sm">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-neutral-700 hover:text-neutral-950"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-neutral-900 px-4 py-1.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
