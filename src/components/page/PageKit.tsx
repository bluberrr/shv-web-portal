// src/components/page/PageKit.tsx
//
// The section grammar every inner page is built from. Same components in the
// same order on every page, so someone comparing two models finds the same
// thing in the same place. That consistency is what card grids cannot do.
//
// Every MediaFrame is a slot: replace the inner div with next/image or a
// <video> and the frame, radius and caption behaviour stay identical.
import type { ReactNode } from "react";
import Link from "next/link";
import { Media } from "../media/Media";
import type { MediaKey } from "../../content/media";

export type Status = "Open" | "Restricted" | "In research" | "Planned" | "Goal";

const STATUS_TONE: Record<Status, string> = {
  Open: "bg-[#4436e8]",
  Restricted: "bg-neutral-400",
  "In research": "bg-[#2aa7ff]",
  Planned: "bg-neutral-300",
  Goal: "bg-[#9b8cff]",
};

const WRAP = "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]";
const MEASURE = "max-w-[62ch]";

/* ---------------------------------------------------------------- hero */

export function PageHero({
  kicker,
  title,
  lede,
  status,
  actions,
}: {
  kicker?: string;
  title: string;
  lede: string;
  status?: Status;
  actions?: ReactNode;
}) {
  return (
    <header className="pb-[clamp(56px,7vw,96px)] pt-[clamp(120px,14vw,200px)]">
      <div className={WRAP}>
        {(kicker || status) && (
          <div className="mb-7 flex flex-wrap items-center gap-3">
            {status && <StatusChip status={status} />}
            {kicker && <span className="text-[14px] text-neutral-500">{kicker}</span>}
          </div>
        )}
        <h1 className="max-w-[18ch] text-[clamp(40px,6vw,84px)] font-medium leading-[1.02] tracking-[-0.042em]">
          {title}
        </h1>
        <p className={`mt-7 text-[clamp(17px,1.6vw,22px)] leading-[1.5] text-neutral-600 ${MEASURE}`}>
          {lede}
        </p>
        {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}

export function StatusChip({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-black/[0.055] px-3 py-1.5 text-[12.5px] text-neutral-700">
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_TONE[status]}`} />
      {status}
    </span>
  );
}

/* ------------------------------------------------------------ spec strip */
// The thing every serious lab's page has and card grids never do: the facts,
// in a row, in the same place on every page.

export function SpecStrip({ items }: { items: { label: string; value: string }[] }) {
  return (
    <section className={WRAP}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-black/[0.09] py-9 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((s) => (
          <div key={s.label}>
            <dt className="text-[13px] text-neutral-400">{s.label}</dt>
            <dd className="mt-1.5 text-[16px] font-medium leading-snug tracking-[-0.01em]">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* -------------------------------------------------------------- sections */

export function Band({
  children,
  tone = "paper",
  id,
}: {
  children: ReactNode;
  tone?: "paper" | "mist" | "ink";
  id?: string;
}) {
  const bg =
    tone === "ink"
      ? "bg-[#06060a] text-white"
      : tone === "mist"
        ? "bg-[#f4f4f8]"
        : "bg-white";
  return (
    <section id={id} className={`${bg} py-[clamp(72px,9vw,128px)]`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="max-w-[20ch] text-[clamp(26px,3vw,42px)] font-medium leading-[1.06] tracking-[-0.03em]">
      {children}
    </h2>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className={`mt-7 space-y-5 text-[17px] leading-[1.62] text-neutral-600 ${MEASURE}`}>
      {children}
    </div>
  );
}

/** A single sentence given the weight of a section. Use once per page. */
export function Claim({ children, cite }: { children: ReactNode; cite?: string }) {
  return (
    <figure className="my-2">
      <blockquote className="max-w-[24ch] text-[clamp(28px,3.4vw,48px)] font-medium leading-[1.1] tracking-[-0.032em]">
        {children}
      </blockquote>
      {cite && <figcaption className="mt-5 text-[14px] text-neutral-400">{cite}</figcaption>}
    </figure>
  );
}

export function Points({ items }: { items: string[] }) {
  return (
    <ul className={`mt-7 space-y-4 ${MEASURE}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3.5 text-[17px] leading-[1.55] text-neutral-600">
          <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4436e8]" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------------- media slots */

export function MediaFrame({
  ratio = "16/9",
  id,
  caption,
}: {
  ratio?: "16/9" | "16/10" | "4/3" | "3/2";
  id: MediaKey;
  caption?: string;
}) {
  return (
    <figure className="mt-12">
      <div
        className="relative overflow-hidden rounded-[26px]"
        style={{ aspectRatio: ratio }}
      >
        <Media id={id} sizes="(max-width: 1024px) 100vw, 70vw" />
      </div>
      {caption && (
        <figcaption className="mt-3.5 text-[14px] text-neutral-400">{caption}</figcaption>
      )}
    </figure>
  );
}

/* -------------------------------------------------------------- two paths */

export function TwoPaths({
  paths,
}: {
  paths: { title: string; body: string; meta: string; href: string; cta: string }[];
}) {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-2">
      {paths.map((p) => (
        <Link
          key={p.title}
          href={p.href}
          className="group flex flex-col justify-between rounded-[26px] bg-[#f4f4f8] p-8 transition-colors duration-500 hover:bg-[#ececf4] sm:p-10"
        >
          <div>
            <span className="text-[13px] text-neutral-400">{p.meta}</span>
            <h3 className="mt-3 text-[clamp(22px,2.2vw,28px)] font-medium tracking-[-0.025em]">
              {p.title}
            </h3>
            <p className="mt-3.5 max-w-[40ch] text-[16px] leading-[1.55] text-neutral-600">
              {p.body}
            </p>
          </div>
          <span className="mt-9 inline-block pb-1 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow duration-500 group-hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
            {p.cta}
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------- code block */

export function Command({ lines }: { lines: string[] }) {
  return (
    <pre className="mt-8 overflow-x-auto rounded-[20px] bg-[#06060a] p-6 text-[14px] leading-[1.8] text-white/85">
      <code>
        {lines.map((l) => (
          <span key={l} className="block">
            <span className="select-none text-white/30">$ </span>
            {l}
          </span>
        ))}
      </code>
    </pre>
  );
}

/* ------------------------------------------------------------- metrics */

export function Metrics({
  rows,
  note,
}: {
  rows: { metric: string, what: string; value?: string }[];
  note?: string;
}) {
  return (
    <div className="mt-10">
      <div className="overflow-hidden rounded-[22px] border border-black/[0.08]">
        {rows.map((r, i) => (
          <div
            key={r.metric}
            className={`grid gap-2 p-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,0.5fr)] sm:items-baseline ${
              i > 0 ? "border-t border-black/[0.08]" : ""
            }`}
          >
            <span className="text-[16px] font-medium tracking-[-0.01em]">{r.metric}</span>
            <span className="text-[15px] leading-snug text-neutral-600">{r.what}</span>
            <span className="text-[15px] text-neutral-400 sm:text-right">
              {r.value ?? "Not yet published"}
            </span>
          </div>
        ))}
      </div>
      {note && <p className="mt-4 text-[14px] text-neutral-400">{note}</p>}
    </div>
  );
}

/* ------------------------------------------------------- what it is not */

export function NotFor({ items, title }: { items: string[]; title?: string }) {
  return (
    <div className="mt-10 rounded-[22px] bg-[#f4f4f8] p-8 sm:p-10">
      <h3 className="text-[19px] font-medium tracking-[-0.02em]">
        {title ?? "Where this does not help"}
      </h3>
      <ul className="mt-5 space-y-3">
        {items.map((t) => (
          <li key={t} className="text-[16px] leading-[1.55] text-neutral-600">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------- disclosure */
// Stating the boundary turns silence into policy. A page that says nothing
// about mechanism reads as having nothing; a page that says exactly what it
// will and will not release reads as a lab with something worth protecting.

export function Disclosure({
  released,
  retained,
  note,
}: {
  released: string[];
  retained: string[];
  note?: string;
}) {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-2">
      <div className="rounded-[22px] bg-[#f4f4f8] p-8">
        <h3 className="text-[17px] font-medium tracking-[-0.02em]">Released</h3>
        <ul className="mt-5 space-y-3">
          {released.map((t) => (
            <li key={t} className="text-[16px] leading-[1.5] text-neutral-600">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[22px] bg-[#06060a] p-8 text-white">
        <h3 className="text-[17px] font-medium tracking-[-0.02em]">Retained</h3>
        <ul className="mt-5 space-y-3">
          {retained.map((t) => (
            <li key={t} className="text-[16px] leading-[1.5] text-white/55">
              {t}
            </li>
          ))}
        </ul>
        {note && <p className="mt-7 text-[14px] leading-[1.5] text-white/40">{note}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- related */

export function Related({
  items,
}: {
  items: { title: string; note: string; href: string; media: MediaKey }[];
}) {
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className="group flex flex-col overflow-hidden rounded-[26px] bg-[#f4f4f8]"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Media
              id={it.media}
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
            />
          </div>
          <div className="p-6">
            <h3 className="text-[19px] font-medium tracking-[-0.02em]">{it.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.5] text-neutral-600">{it.note}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* --------------------------------------------------------- plain code */
// Command prefixes each line with a shell prompt; this one does not, for
// language snippets where a "$" would be wrong.

export function Code({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="mt-8 overflow-hidden rounded-[20px] bg-[#06060a]">
      {lang && (
        <div className="border-b border-white/10 px-6 py-3 text-[13px] text-white/40">{lang}</div>
      )}
      <pre className="overflow-x-auto p-6 text-[13.5px] leading-[1.75] text-white/85">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------ numbered steps */

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="mt-12 flex flex-col">
      {items.map((s, i) => (
        <li
          key={s.title}
          className="grid gap-x-8 gap-y-2 border-t border-black/[0.09] py-7 last:border-b sm:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.4fr)]"
        >
          <span className="text-[15px] tabular-nums text-neutral-300">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-[19px] font-medium tracking-[-0.02em]">{s.title}</h3>
          <p className="text-[16px] leading-[1.55] text-neutral-600">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------- comparison */

export function CompareTable({
  head,
  rows,
}: {
  head: [string, string, string];
  rows: [string, string, string][];
}) {
  return (
    <div className="mt-12 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-black/[0.14]">
            {head.map((h, i) => (
              <th
                key={h}
                className={`pb-4 pr-6 text-[13px] font-medium ${
                  i === 2 ? "text-neutral-950" : "text-neutral-400"
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-black/[0.08]">
              <td className="py-5 pr-6 text-[15.5px] text-neutral-500">{r[0]}</td>
              <td className="py-5 pr-6 text-[15.5px] text-neutral-500">{r[1]}</td>
              <td className="py-5 pr-6 text-[15.5px] font-medium text-neutral-950">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------------------------------------- citation */

export function Citation({ bibtex, meta }: { bibtex: string; meta: { label: string; value: string }[] }) {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
      <Code code={bibtex} lang="BibTeX" />
      <dl className="rounded-[20px] bg-[#f4f4f8] p-8">
        {meta.map((m) => (
          <div key={m.label} className="border-b border-black/[0.08] py-4 first:pt-0 last:border-0 last:pb-0">
            <dt className="text-[13px] text-neutral-400">{m.label}</dt>
            <dd className="mt-1 text-[15.5px] font-medium">{m.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export { WRAP, MEASURE };