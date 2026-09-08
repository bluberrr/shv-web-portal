// src/components/page/Blocks.tsx
//
// Content-driven page body. Each page is an array of blocks, so a media card
// can sit at the exact line it belongs to rather than in a fixed slot — add
// a { kind: "media" } entry wherever the argument needs a picture.
//
// Every media block is a slot: replace the inner div with next/image or a
// <video> and the frame, radius and caption stay identical.
import { Band, SectionTitle, Prose, Points, Claim, MediaFrame } from "./PageKit";
import { Media } from "../media/Media";
import type { MediaKey } from "../../content/media";

export type Ratio = "16/9" | "16/10" | "4/3" | "3/2" | "4/5" | "1/1";

export type Block =
  | { kind: "prose"; title?: string; paras: string[]; tone?: Tone }
  | { kind: "claim"; text: string; cite?: string; tone?: Tone }
  | { kind: "points"; title?: string; intro?: string; items: string[]; tone?: Tone }
  /** Full-width image with a caption. */
  | { kind: "media"; media: MediaKey; ratio?: Ratio; caption?: string; tone?: Tone }
  /** Text on one side, image on the other. `flip` puts the image first. */
  | {
      kind: "split";
      title: string;
      paras: string[];
      media: MediaKey;
      ratio?: Ratio;
      caption?: string;
      flip?: boolean;
      tone?: Tone;
    }
  /** Two or three image cards in a row, each with its own idea. */
  | {
      kind: "cards";
      title?: string;
      intro?: string;
      items: { title: string; body: string; media: MediaKey }[];
      tone?: Tone;
    }
  /** Large figures with labels. Use sparingly. */
  | { kind: "stats"; items: { value: string; label: string }[]; tone?: Tone };

type Tone = "paper" | "mist" | "ink";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Band key={i} tone={b.tone ?? "paper"}>
          <BlockBody block={b} />
        </Band>
      ))}
    </>
  );
}

function BlockBody({ block }: { block: Block }) {
  switch (block.kind) {
    case "prose":
      return (
        <>
          {block.title && <SectionTitle>{block.title}</SectionTitle>}
          <Prose>
            {block.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
        </>
      );

    case "claim":
      return <Claim cite={block.cite}>{block.text}</Claim>;

    case "points":
      return (
        <>
          {block.title && <SectionTitle>{block.title}</SectionTitle>}
          {block.intro && (
            <Prose>
              <p>{block.intro}</p>
            </Prose>
          )}
          <Points items={block.items} />
        </>
      );

    case "media":
      return (
        <MediaFrame id={block.media} ratio={narrow(block.ratio)} caption={block.caption} />
      );

    case "split":
      return (
        <div
          className={`grid items-center gap-10 lg:gap-16 ${
            block.flip ? "lg:grid-cols-[1fr_1.1fr]" : "lg:grid-cols-[1.1fr_1fr]"
          }`}
        >
          <div className={block.flip ? "lg:order-2" : ""}>
            <SectionTitle>{block.title}</SectionTitle>
            <Prose>
              {block.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          </div>
          <figure className={block.flip ? "lg:order-1" : ""}>
            <div
              className="relative overflow-hidden rounded-[26px]"
              style={{ aspectRatio: block.ratio ?? "4/5" }}
            >
              <Media id={block.media} sizes="(max-width: 1024px) 100vw, 42vw" />
            </div>
            {block.caption && (
              <figcaption className="mt-3.5 text-[14px] text-neutral-400">
                {block.caption}
              </figcaption>
            )}
          </figure>
        </div>
      );

    case "cards":
      return (
        <>
          {block.title && <SectionTitle>{block.title}</SectionTitle>}
          {block.intro && (
            <Prose>
              <p>{block.intro}</p>
            </Prose>
          )}
          <div
            className={`mt-12 grid gap-5 ${
              block.items.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"
            }`}
          >
            {block.items.map((c) => (
              <article
                key={c.title}
                className="flex flex-col overflow-hidden rounded-[26px] bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Media id={c.media} sizes="(max-width: 1024px) 100vw, 30vw" />
                </div>
                <div className="p-7">
                  <h3 className="text-[21px] font-medium tracking-[-0.022em]">{c.title}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.55] text-neutral-600">
                    {c.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </>
      );

    case "stats":
      return (
        <dl className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((s) => (
            <div key={s.label}>
              <dt className="text-[clamp(40px,5vw,72px)] font-medium leading-none tracking-[-0.04em]">
                {s.value}
              </dt>
              <dd className="mt-4 max-w-[26ch] text-[16px] leading-[1.5] text-neutral-600">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

function narrow(r?: Ratio): "16/9" | "16/10" | "4/3" | "3/2" | undefined {
  return r === "4/5" || r === "1/1" ? undefined : r;
}