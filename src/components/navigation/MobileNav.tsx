// src/components/navigation/MobileNav.tsx
"use client";

import { useState, useEffect, useRef } from "react";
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
  const navRef = useRef<HTMLDivElement>(null);

  // Close the menu if the user clicks outside of it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="relative" ref={navRef}>
      {/* Menu Button */}
      <button
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center rounded-full bg-white border border-neutral-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:bg-neutral-100"
      >
        {open ? "Close" : "Menu"}
      </button>

      {/* Floating Dropdown Menu */}
      {open && (
        <div className="absolute right-0 top-full mt-4 w-[90vw] max-w-[300px] rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.15)] border border-neutral-200 md:hidden flex flex-col gap-6 z-50">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            {navItems.map((item) => (
              <div key={item.href} onClick={() => setOpen(false)}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </div>
            ))}
          </nav>

          <div className="border-t border-neutral-100 pt-6 flex flex-col gap-3 text-sm">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="text-neutral-600 hover:text-neutral-950 text-center font-medium"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full border border-neutral-900 bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}