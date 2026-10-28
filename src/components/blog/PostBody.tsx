// src/components/blog/PostBody.tsx
//
// Renders a notebook post's `body` (content/notebook.ts). Text sits in a
// reading column of about 68 characters; figures, tables and stat rows
// break out wider, the way research sites lay out a paper.
//
// Citations: write "[3]" in any paragraph, list item or quote and it becomes
// a superscript link to item 3 of the post's `refs` block.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { NotebookBlock } from "../../content/notebook";
import { BLOG_FIGURES } from "./BlogFigures";
import { Mascot } from "../arena/Mascot";

// a fixed width, not "ch": ch scales with each element's font size, which
// would push larger headings out of line with the paragraphs
const COLUMN = "mx-auto w-full max-w-[680px]";
const WIDE = "mx-auto w-full max-w-[1040px]";

/** "text [2] more [3]" → text with superscript links to #ref-2, #ref-3. */
function cite(text: string): ReactNode[] {
  return text.split(/(\[\d+\])/g).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    if (!m) return part;
    return (
      <sup key={i} className="ml-[1px]">
        <a
          href={`#ref-${m[1]}`}
          aria-label={`Reference ${m[1]}`}
          className="text-[0.74em] font-medium text-[#6f63ff] no-underline hover:underline"
        >
          {m[1]}
        </a>
      </sup>
    );
  });
}

function Block({ b }: { b: NotebookBlock }) {
  switch (b.kind) {
    case "h":
      return (
        <h2 className={`${COLUMN} !mt-16 text-[clamp(24px,2.4vw,31px)] font-medium leading-[1.2] tracking-[-0.025em] text-neutral-950`}>
          {b.text}
        </h2>
      );

    case "h3":
      return (
        <h3 className={`${COLUMN} !mt-11 text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-neutral-950`}>{b.text}</h3>
      );

    case "quote":
      return (
        <figure className={`${COLUMN} !my-12 border-l-2 border-[#4436e8] pl-7`}>
          <blockquote className="text-[clamp(20px,2vw,25px)] leading-[1.45] tracking-[-0.01em] text-neutral-950">{cite(b.text)}</blockquote>
          {b.by && <figcaption className="mt-4 text-[15px] text-neutral-500">{b.by}</figcaption>}
        </figure>
      );

    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <Tag className={`${COLUMN} space-y-3`}>
          {b.items.map((it, i) => (
            <li key={i} className="relative pl-8">
              {b.ordered ? (
                <span aria-hidden className="absolute left-0 top-0 text-[15px] font-medium tabular-nums text-[#4436e8]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden className="absolute left-0 top-[0.8em] h-[2px] w-3 bg-[#4436e8]" />
              )}
              {cite(it)}
            </li>
          ))}
        </Tag>
      );
    }

    case "figure": {
      const Fig = BLOG_FIGURES[b.figure];
      return (
        <div className={`${WIDE} !mt-14`}>
          <Fig caption={b.caption} />
        </div>
      );
    }

    case "stats":
      // headline numbers on the page between hairlines (DESIGN.md §5)
      return (
        <div className={`${WIDE} !my-14`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-black/[0.09] py-9 lg:grid-cols-4">
            {b.items.map((s) => (
              <div key={s.label}>
                <dd className="text-[clamp(36px,4.4vw,56px)] font-medium leading-none tracking-[-0.045em] text-neutral-950 tabular-nums">
                  {s.value}
                </dd>
                <dt className="mt-3 max-w-[24ch] text-[14px] leading-[1.45] text-neutral-500">{s.label}</dt>
              </div>
            ))}
          </dl>
          {b.note && <p className="mt-3.5 text-[14px] text-neutral-400">{b.note}</p>}
        </div>
      );

    case "table":
      return (
        <figure className={`${WIDE} !my-12`}>
          <div className="shv-rail-x overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px] leading-[1.45]">
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h} scope="col" className="border-b border-neutral-300 pb-3 pr-6 font-medium text-neutral-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} className={`border-b border-neutral-200 py-3.5 pr-6 align-top ${j === 0 ? "text-neutral-950" : "text-neutral-600"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="mt-3.5 text-[14px] text-neutral-400">{b.caption}</figcaption>}
        </figure>
      );

    case "cta": {
      const external = /^https?:/.test(b.href);
      return (
        <aside className={`${WIDE} !my-16`}>
          <div className="relative flex flex-col gap-8 overflow-hidden rounded-[28px] bg-[#f4f4f8] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <div className="max-w-[46ch]">
              <p className="text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.15] tracking-[-0.025em] text-neutral-950">{b.title}</p>
              <p className="mt-3 text-[16px] leading-[1.55] text-neutral-600">{b.body}</p>
              {external ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center rounded-full bg-neutral-950 px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90">
                  {b.label}
                </a>
              ) : (
                <Link href={b.href} className="mt-7 inline-flex items-center rounded-full bg-neutral-950 px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90">
                  {b.label}
                </Link>
              )}
            </div>
            {b.mascot && <Mascot pose={b.mascot} size={180} className="mx-auto shrink-0 sm:mx-0" />}
          </div>
        </aside>
      );
    }

    case "image":
      // drawings from the brand kit and similar: paper artwork, shown whole,
      // at the media radius from the brand guidelines (20 px)
      return (
        <figure className={`${WIDE} !mt-14`}>
          <div className="overflow-hidden rounded-[20px] bg-white">
            <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 1100px) 100vw, 1040px" className="h-auto w-full" />
          </div>
          {b.caption && <figcaption className="mt-3.5 text-[14px] text-neutral-400">{b.caption}</figcaption>}
        </figure>
      );

    case "refs":
      return (
        <section aria-labelledby="references" className={`${COLUMN} !mt-20 border-t border-neutral-200 pt-10`}>
          <h2 id="references" className="text-[15px] font-medium text-neutral-950">
            References
          </h2>
          <ol className="mt-6 space-y-3 text-[14.5px] leading-[1.55] text-neutral-500">
            {b.items.map((r, i) => (
              <li key={i} id={`ref-${i + 1}`} className="grid scroll-mt-28 grid-cols-[2.2em_1fr]">
                <span className="tabular-nums text-neutral-400">{i + 1}.</span>
                <span>
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline decoration-neutral-300 underline-offset-[3px] transition-colors hover:text-neutral-950">
                      {r.text}
                    </a>
                  ) : (
                    r.text
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>
      );

    default:
      return <p className={COLUMN}>{cite(b.text)}</p>;
  }
}

export function PostBody({ blocks }: { blocks: NotebookBlock[] }) {
  return (
    <div className="text-[18px] leading-[1.75] text-neutral-700 [&>*+*]:mt-6">
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}
