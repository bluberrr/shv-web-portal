// src/components/company/CompanyKit.tsx
//
// Small pieces shared by the Company pages (About, Vision, Founder, Careers,
// Contact, Support, the safety framework). Everything else comes from
// PageKit, so these pages read like the rest of the site: plain headings,
// filled panels, facts between hairlines.
import Link from "next/link";
import type { ReactNode } from "react";

/** Rows of links set between hairlines, each with a short note. */
export function LinkRows({
  items,
}: {
  items: { title: string; note: string; href: string; meta?: string }[];
}) {
  return (
    <ul className="mt-10 border-t border-black/[0.09]">
      {items.map((it) => {
        const external = it.href.startsWith("http");
        const inner = (
          <>
            <span className="text-[19px] font-medium tracking-[-0.02em]">{it.title}</span>
            <span className="text-[16px] leading-[1.55] text-neutral-600">{it.note}</span>
            <span className="flex items-center justify-between gap-4 text-[14px] text-neutral-400 sm:justify-end">
              {it.meta}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </>
        );
        const cls =
          "group grid gap-2 border-b border-black/[0.09] py-6 transition-colors duration-300 hover:bg-black/[0.02] sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_minmax(0,0.5fr)] sm:items-baseline sm:gap-8";
        return (
          <li key={it.href + it.title}>
            {external ? (
              <a href={it.href} className={cls} target="_blank" rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <Link href={it.href} className={cls}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Dated events on one line each. Only events with a known date go here. */
export function Timeline({ items }: { items: { when: string; what: string; href?: string }[] }) {
  return (
    <ol className="mt-10 border-t border-black/[0.09]">
      {items.map((it) => (
        <li
          key={it.when + it.what}
          className="grid gap-1 border-b border-black/[0.09] py-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8"
        >
          <span className="text-[14.5px] tabular-nums text-neutral-400">{it.when}</span>
          {it.href ? (
            <Link href={it.href} className="text-[17px] leading-[1.5] text-neutral-800 underline-offset-4 hover:underline">
              {it.what}
            </Link>
          ) : (
            <span className="text-[17px] leading-[1.5] text-neutral-800">{it.what}</span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Filled cards that route someone to the right place. */
export function RouteCards({
  items,
}: {
  items: { title: string; body: string; href: string; cta: string }[];
}) {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((r) => {
        const external = r.href.startsWith("http");
        const cls =
          "group flex flex-col justify-between rounded-[26px] bg-[#f4f4f8] p-7 transition-colors duration-500 hover:bg-[#ececf4] sm:p-8";
        const inner = (
          <>
            <div>
              <h3 className="text-[20px] font-medium tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.55] text-neutral-600">{r.body}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-[14.5px] font-medium">
              {r.cta}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </>
        );
        return external ? (
          <a key={r.title} href={r.href} className={cls} target="_blank" rel="noopener noreferrer">
            {inner}
          </a>
        ) : (
          <Link key={r.title} href={r.href} className={cls}>
            {inner}
          </Link>
        );
      })}
    </div>
  );
}

/** Label and value pairs between hairlines, for contact details and the like. */
export function Details({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="border-t border-black/[0.09]">
      {items.map((d) => (
        <div key={d.label} className="border-b border-black/[0.09] py-5">
          <dt className="text-[13.5px] text-neutral-400">{d.label}</dt>
          <dd className="mt-1.5 text-[16px] leading-[1.55] text-neutral-800">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two short columns side by side, for "what we publish / what we keep". Use on a mist band. */
export function Pair({
  left,
  right,
}: {
  left: { title: string; items: string[] };
  right: { title: string; items: string[] };
}) {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-2">
      {[left, right].map((c) => (
        <div key={c.title} className="rounded-[22px] bg-white p-8">
          <h3 className="text-[17px] font-medium tracking-[-0.02em]">{c.title}</h3>
          <ul className="mt-5 space-y-3">
            {c.items.map((t) => (
              <li key={t} className="text-[16px] leading-[1.55] text-neutral-600">
                {t}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
