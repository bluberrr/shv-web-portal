// src/components/account/AccountShell.tsx
//
// The frame around every account page: who is signed in and the list of
// pages on the left, the page itself on the right. On phones the list
// becomes a row you can scroll sideways.
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOut } from "firebase/auth";
import { ACCOUNT_NAV } from "../../content/account";
import { CX } from "../../lib/shv";
import { displayName, initials, useAccountUser } from "../../lib/account";
import { getFirebaseAuth } from "../../lib/firebase/client";

export function AccountShell({ children }: { children: ReactNode }) {
  const user = useAccountUser();
  const path = usePathname();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  async function leave() {
    setLeaving(true);
    try {
      await signOut(getFirebaseAuth());
      router.push("/");
    } finally {
      setLeaving(false);
    }
  }

  const isActive = (href: string) => (href === "/dashboard" ? path === href : path?.startsWith(href));

  return (
    <div className={`${CX.wrap} pb-[clamp(80px,10vw,140px)] pt-[clamp(112px,12vw,168px)]`}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-20">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          {/* who is signed in */}
          <div className="flex items-center gap-3.5">
            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4436e8] text-[13.5px] font-medium text-white">
              {initials(user)}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[15px] font-medium text-neutral-950">{displayName(user)}</p>
              <p className="mt-1 truncate text-[13px] text-neutral-500">{user?.email}</p>
            </div>
          </div>

          <nav aria-label="Account" className="mt-8">
            <ul className="shv-rail-x -mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
              {ACCOUNT_NAV.map((item) => {
                const on = isActive(item.href);
                return (
                  <li key={item.href} className="shrink-0">
                    <Link
                      href={item.href}
                      aria-current={on ? "page" : undefined}
                      className={`block rounded-full px-3.5 py-2 text-[14.5px] transition-colors duration-300 lg:rounded-[12px] ${
                        on ? "bg-black/[0.055] text-neutral-950" : "text-neutral-500 hover:text-neutral-950"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 hidden border-t border-black/[0.09] pt-6 lg:block">
            <button type="button" onClick={leave} disabled={leaving} className="text-[14.5px] text-neutral-500 transition-colors hover:text-neutral-950 disabled:opacity-50">
              {leaving ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
