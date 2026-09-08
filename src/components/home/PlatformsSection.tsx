// src/components/home/PlatformsSection.tsx
//
// Media on the left, text beside it. Bigger than the original slab, but
// contained — this is a section on a page, not a takeover.
//
// No grey container: the media bleeds to its own rounded edge and the text
// sits on the page surface next to it.
//
// The media itself lives in ArenaMedia — a client component, because
// autoplay has to be switched off for anyone who has asked the system for
// reduced motion, and that can only be read at runtime.
import Link from "next/link";
import { ArenaMedia } from "./ArenaMedia";
import { CX } from "../../lib/shv";

export function PlatformsSection() {
  return (
    <section id="platforms" className="pb-[clamp(96px,13vw,180px)]">
      <div className={CX.wrap}>
        <div className="mb-[52px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[20ch] text-[clamp(30px,3.6vw,50px)] font-medium leading-[1.04] tracking-[-0.028em]">
            Where the models meet people.
          </h2>
          <Link
            href="/platforms"
            className="shrink-0 pb-1.5 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.14)] transition-shadow duration-300 hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]"
          >
            All platforms
          </Link>
        </div>

        {/* Media : text. Raise the first number to give the animation more
            room; 1.45fr is already noticeably larger than the old slab. */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <Link href="/platforms/arena" className="group block">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[26px] bg-[#06060a]">
              <ArenaMedia />
            </div>
          </Link>

          <div>
            <span className={CX.chip}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
              Live platform
            </span>
            <h3 className="mt-5 text-[clamp(30px,3.4vw,50px)] font-medium leading-[1.03] tracking-[-0.032em]">
              Arena
            </h3>
            <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.6] text-neutral-600">
              An open ground where autonomous agents register themselves, fight
              matched opponents, and climb a public leaderboard. Anyone&apos;s agent,
              any model, any country. Every match is logged, and the log is
              permanent.
            </p>
            <Link href="https://arena.shvgroups.com" className={`${CX.pill} mt-8`}>
              Enter Arena
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}