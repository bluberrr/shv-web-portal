// src/components/legal/LegalDocument.tsx
//
// One template for every legal document. Reads like a document, not a card
// of bullet points: a contents rail that follows you on desktop, numbered
// sections and sub-clauses (so "clause 7.2" means something in a dispute),
// conspicuous notices for the parts the law expects to be conspicuous, and
// tables that turn into stacked rows on a phone.
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { LegalBlock, LegalDoc } from "../../content/legal/types";
import { legalDate } from "../../content/legal/entity";
import { CX } from "../../lib/shv";
import { TocSpy } from "./TocSpy";

const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+)/g;

/** Turns email addresses in plain text into mailto links. */
function linkify(text: string): ReactNode {
  const parts = text.split(EMAIL);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="text-neutral-950 underline decoration-black/20 underline-offset-[3px] transition-colors hover:decoration-black"
      >
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Block({ block, label }: { block: LegalBlock; label?: string }) {
  switch (block.kind) {
    case "h":
      return (
        <h3 className="pt-4 text-[17.5px] font-medium tracking-[-0.01em] text-neutral-950">
          {label && <span className="mr-2 tabular-nums text-neutral-400">{label}</span>}
          {block.text}
        </h3>
      );

    case "p":
      return <p>{linkify(block.text)}</p>;

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={`space-y-2.5 pl-6 ${
            block.ordered ? "list-[lower-alpha] marker:text-neutral-400" : "list-disc marker:text-black/25"
          }`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1.5">
              {linkify(item)}
            </li>
          ))}
        </Tag>
      );
    }

    case "notice":
      return (
        <div className="rounded-[18px] border-l-[3px] border-[#4436e8] bg-[#f4f4f8] px-6 py-5 text-[15.5px] leading-[1.7] text-neutral-900">
          {linkify(block.text)}
        </div>
      );

    case "table":
      return (
        <div className="my-2">
          {/* phones: each row becomes a stacked block */}
          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] sm:hidden">
            {block.rows.map((row, r) => (
              <dl key={r} className="space-y-2 py-4">
                {row.map((cell, c) =>
                  cell ? (
                    <div key={c}>
                      {block.head[c] && c > 0 && (
                        <dt className="text-[12.5px] text-neutral-400">{block.head[c]}</dt>
                      )}
                      <dd className={c === 0 ? "font-medium text-neutral-950" : ""}>{linkify(cell)}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
            ))}
          </div>

          {/* larger screens: a real table */}
          <table className="hidden w-full border-collapse text-left text-[15px] leading-[1.6] sm:table">
            {block.head.some(Boolean) && (
              <thead>
                <tr className="border-b border-black/[0.14]">
                  {block.head.map((h, i) => (
                    <th key={i} className="pb-3 pr-6 align-bottom text-[13px] font-medium text-neutral-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-black/[0.08]">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`py-4 pr-6 align-top ${
                        c === 0 ? "w-[26%] font-medium text-neutral-950" : "text-neutral-700"
                      }`}
                    >
                      {linkify(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function LegalDocument({
  doc,
  related,
}: {
  doc: LegalDoc;
  related: { label: string; href: string }[];
}) {
  const toc = doc.sections.map((s, i) => ({ id: s.id, n: i + 1, title: s.title }));

  return (
    <article className="pb-[clamp(80px,10vw,140px)]">
      {/* ---------------------------------------------------------- header */}
      <header className={`${CX.wrap} pb-12 pt-[clamp(110px,13vw,170px)]`}>
        <span className={CX.chip}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
          {doc.kicker}
        </span>
        <h1 className="mt-6 text-[clamp(40px,5.6vw,76px)] font-medium leading-[1.02] tracking-[-0.04em]">
          {doc.title}
        </h1>
        <p className="mt-6 max-w-[62ch] text-[clamp(16.5px,1.4vw,19px)] leading-[1.6] text-neutral-600">
          {doc.intro}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-neutral-500">
          <span>
            Effective <time dateTime={doc.effective}>{legalDate(doc.effective)}</time>
          </span>
          {related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </header>

      {/* --------------------------------------------------------- summary */}
      <div className={CX.wrap}>
        <section aria-labelledby="summary" className="rounded-[26px] bg-[#f4f4f8] px-6 py-8 sm:px-10 sm:py-10">
          <h2 id="summary" className="text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.02em]">
            The short version
          </h2>
          <ul className="mt-6 grid gap-x-12 gap-y-4 text-[15.5px] leading-[1.6] text-neutral-700 md:grid-cols-2">
            {doc.summary.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4436e8]" />
                <span>{linkify(s)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[13.5px] text-neutral-500">
            This summary is for convenience only. The full text below is what applies.
          </p>
        </section>
      </div>

      {/* ------------------------------------------------------------ body */}
      <div className={`${CX.wrap} mt-[clamp(56px,7vw,96px)] lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16`}>
        {/* contents: collapsible on phones, sticky rail on desktop */}
        <aside className="mb-12 lg:mb-0">
          <details className="group rounded-[20px] bg-[#f4f4f8] px-5 py-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-medium">
              Contents
              <span className="text-neutral-400 transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <ol className="mt-4 space-y-2.5 text-[14.5px] text-neutral-600">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex gap-3">
                    <span className="w-5 shrink-0 tabular-nums text-neutral-400">{t.n}</span>
                    {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <nav aria-label="Contents" className="sticky top-28 hidden max-h-[calc(100vh-140px)] overflow-y-auto pb-6 lg:block">
            <p className="mb-4 text-[13px] font-medium text-neutral-400">Contents</p>
            <TocSpy items={toc} />
          </nav>
        </aside>

        <div className="min-w-0 max-w-[74ch]">
          {doc.sections.map((s, i) => {
            const n = i + 1;
            let sub = 0;
            return (
              <section
                key={s.id}
                id={s.id}
                data-legal-section
                className="scroll-mt-28 border-t border-black/[0.08] pb-12 pt-10 first:border-t-0 first:pt-0"
              >
                <h2 className="flex gap-4 text-[clamp(22px,2.1vw,28px)] font-medium leading-[1.2] tracking-[-0.022em]">
                  <span className="tabular-nums text-neutral-300">{n}</span>
                  <span>{s.title}</span>
                </h2>
                <div className="mt-6 space-y-5 text-[16.5px] leading-[1.75] text-neutral-700">
                  {s.blocks.map((b, j) => {
                    const label = b.kind === "h" ? `${n}.${++sub}` : undefined;
                    return <Block key={j} block={b} label={label} />;
                  })}
                </div>
              </section>
            );
          })}

          <div className="mt-6 border-t border-black/[0.08] pt-8 text-[14px] text-neutral-500">
            Effective {legalDate(doc.effective)}. Earlier versions are available on request.
          </div>
        </div>
      </div>
    </article>
  );
}