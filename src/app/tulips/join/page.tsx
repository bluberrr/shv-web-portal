// src/app/tulips/join/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, Steps, NotFor } from "../../../components/page/PageKit";
import { JOIN_INTRO, JOIN_TRACKS, JOIN_PROCESS, JOIN_NOTES } from "../../../content/tulips";
import { CX } from "../../../lib/shv";

export const metadata = {
  title: "Join the committee · Project Tulips",
  description:
    "Membership is open by application, and contribution does not require membership.",
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        kicker={JOIN_INTRO.kicker}
        title={JOIN_INTRO.title}
        lede={JOIN_INTRO.lede}
        actions={
          <Link href="/company/contact" className={CX.pill}>
            Send a note
          </Link>
        }
      />

      <Band>
        <SectionTitle>Three ways in.</SectionTitle>
        <Prose>
          <p>
            Most of the committee's work is done by people who are not members. The
            tracks below differ in what they commit you to, not in how seriously the
            work is taken.
          </p>
        </Prose>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {JOIN_TRACKS.map((t) => (
            <article key={t.title} className="flex flex-col rounded-[26px] bg-[#f4f4f8] p-8">
              <h3 className="text-[24px] font-medium tracking-[-0.025em]">{t.title}</h3>
              <p className="mt-4 flex-1 text-[16px] leading-[1.58] text-neutral-600">{t.body}</p>
              <dl className="mt-7 border-t border-black/[0.09] pt-5 text-[14.5px]">
                <dt className="text-neutral-400">Commitment</dt>
                <dd className="mt-1 text-neutral-700">{t.commitment}</dd>
                <dt className="mt-4 text-neutral-400">Who it suits</dt>
                <dd className="mt-1 text-neutral-700">{t.who}</dd>
              </dl>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>How applying works.</SectionTitle>
        <Steps items={JOIN_PROCESS} />
      </Band>

      <Band>
        <NotFor title="Worth saying plainly" items={JOIN_NOTES} />
        <div className="mt-10">
          <Link href="/company/contact" className={CX.pill}>
            Send a note
          </Link>
        </div>
      </Band>
    </>
  );
}