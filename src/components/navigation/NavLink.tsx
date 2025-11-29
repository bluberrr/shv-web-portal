// components/navigation/NavLink.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={[
        "text-sm font-medium transition-colors",
        isActive ? "text-neutral-950" : "text-neutral-700 hover:text-neutral-950",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Link>
  );
}
