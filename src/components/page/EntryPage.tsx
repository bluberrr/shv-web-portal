// src/components/page/EntryPage.tsx
// One renderer for every model and system page. Same section order every
// time — hero, specs, problem, bet, test, limits, disclosure, related —
// so a reader comparing two of them finds the same thing in the same place.
import Link from "next/link";
import {
  PageHero, SpecStrip, Band, SectionTitle, Prose, Claim, Points,
  MediaFrame, NotFor, Disclosure, Related,
} from "./PageKit";
import type { Entry } from "../../content/catalog";
import { ALL, hrefFor } from "../../content/catalog";
import { CX } from "../../lib/shv";

export function EntryPage({
  entry,
  actions,
  figure,
}: {
  entry: Entry;
  actions?: React.ReactNode;
  /** Rendered in its own band directly after the test section. */
  figure?: React.ReactNode;
}) {
  const related = ALL.filter((e) => e.slug !== entry.slug)
    .slice(0, 3)
    .map((e) => ({ title: e.name, note: e.kicker, href: hrefFor(e), media: e.media }));

  return (
    <>
      <PageHero
        kicker={entry.kicker}
        title={entry.name}
        lede={entry.lede}
        status={entry.status}
        actions={actions}
      />

      <SpecStrip items={entry.specs} />

      <Band>
        <SectionTitle>{entry.problem.title}</SectionTitle>
        <Prose>
          {entry.problem.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
        <MediaFrame id={entry.media} ratio="16/9" />
      </Band>

      <Band tone="mist">
        <Claim cite={entry.bet.cite}>{entry.bet.claim}</Claim>
        {entry.bet.paras && (
          <Prose>
            {entry.bet.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
        )}
      </Band>

      {entry.test && (
        <Band>
          <SectionTitle>{entry.test.title}</SectionTitle>
          {entry.test.paras && (
            <Prose>
              {entry.test.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
          )}
          {entry.test.points && <Points items={entry.test.points} />}
          {figure}
        </Band>
      )}

      {entry.notFor && (
        <Band tone="mist">
          <NotFor title={entry.notFor.title} items={entry.notFor.items} />
        </Band>
      )}

      <Band>
        <SectionTitle>What we publish, and what we keep.</SectionTitle>
        <Disclosure {...entry.disclosure} />
      </Band>

      <Band tone="mist">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle>Elsewhere in the stack</SectionTitle>
          <Link href="/models" className="pb-1.5 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.14)] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
            All models
          </Link>
        </div>
        <Related items={related} />
      </Band>
    </>
  );
}

export { CX, hrefFor };