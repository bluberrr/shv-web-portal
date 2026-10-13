// src/app/not-found.tsx
//
// Shown for any address that does not exist. Next sends it with a 404
// status, so search engines drop the dead URL instead of indexing this page.
import Link from "next/link";
import type { Metadata } from "next";
import { CX } from "../lib/shv";

export const metadata: Metadata = {
  title: { absolute: "Page not found · SHV Groups" },
  robots: { index: false, follow: true },
};

const PLACES = [
  { label: "Models", href: "/models", note: "Eunoia Omega, Zeta and Sigma" },
  { label: "Research", href: "/research", note: "What we publish, and when" },
  { label: "Notebook", href: "/resources/blog", note: "Essays and notes from the lab" },
  { label: "Press", href: "/resources/press", note: "Announcements and statements" },
];

export default function NotFound() {
  return (
    <section className={`${CX.wrap} pb-[clamp(96px,12vw,160px)] pt-[clamp(140px,16vw,220px)]`}>
      <p className="text-[14px] text-neutral-500">Error 404</p>
      <h1 className="mt-6 max-w-[16ch] text-[clamp(40px,6vw,84px)] font-medium leading-[1.02] tracking-[-0.042em]">
        This page does not exist.
      </h1>
      <p className="mt-7 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-[1.5] text-neutral-600">
        It may have moved, or the link may be mistyped. These are good places to pick up from.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className={CX.pill}>
          Back to home
        </Link>
        <a href="mailto:contact@shvgroups.com" className={CX.pillGhost}>
          Tell us what broke
        </a>
      </div>
      <ul className="mt-[clamp(64px,8vw,104px)] grid gap-px overflow-hidden rounded-[22px] bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
        {PLACES.map((p) => (
          <li key={p.href} className="bg-white">
            <Link href={p.href} className="group block p-7 transition-colors hover:bg-[#f4f4f8]">
              <p className="text-[19px] font-medium tracking-[-0.02em]">{p.label}</p>
              <p className="mt-1.5 text-[14.5px] text-neutral-500">{p.note}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
