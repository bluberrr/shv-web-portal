// src/components/catalyst/PartnersPage.tsx
//
// shvgroups.com/catalyst/partners. Laid out like a specimen sheet: every
// photograph is printed as an ordered dither with film grain, numbered as a
// plate, with crop marks at its corners. Hover a plate to see the original
// photograph through the print. Copy lives in content/catalyst-partners.ts.
import "./catalyst.css";
import { RevealRoot } from "./CatalystClient";
import { Dither, Grain } from "./Dither";
import { PartnerForm } from "./PartnerForm";
import { WAYS, RECEIVE, NOT_FOR_SALE, STEPS, FACTS, type Way } from "../../content/catalyst-partners";
import { PHOTOS, photoUrl, photoSrcSet } from "../../content/catalyst-photos";
import { CONTACT } from "../../content/catalyst";

const WRAP = "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p data-reveal className="text-[14px] text-white/45">
      {children}
    </p>
  );
}
function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 data-reveal style={d(60)} className={`mt-4 text-[clamp(32px,4.2vw,60px)] font-medium leading-[1.04] tracking-[-0.035em] text-white ${className}`}>
      {children}
    </h2>
  );
}

/** Crop marks at the four corners of a print. */
function Marks() {
  const m = "pointer-events-none absolute h-3 w-3 border-white/40";
  return (
    <>
      <span className={`${m} -left-2 -top-2 border-l border-t`} aria-hidden />
      <span className={`${m} -right-2 -top-2 border-r border-t`} aria-hidden />
      <span className={`${m} -bottom-2 -left-2 border-b border-l`} aria-hidden />
      <span className={`${m} -bottom-2 -right-2 border-b border-r`} aria-hidden />
    </>
  );
}

/** One way to partner, as a numbered plate. */
export function WayCard({ w, n, wide = false, compact = false, href }: { w: Way; n: number; wide?: boolean; compact?: boolean; href?: string }) {
  const p = PHOTOS[w.photo];
  const print = (
    <div className={`relative ${wide ? "lg:h-full" : ""}`}>
      <Dither
        src={photoUrl(p, 1200)}
        srcSet={photoSrcSet(p)}
        sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
        alt={p.alt}
        focus={w.focus}
        ink={w.inks}
        cell={3}
        className={`rounded-[18px] ${wide ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]" : compact ? "aspect-[4/5]" : "aspect-[16/11]"}`}
      />
      <span className="cx-plate-no pointer-events-none absolute left-4 top-3.5 z-[3] text-[11.5px] text-white/80 mix-blend-difference">PL. {String(n).padStart(2, "0")}</span>
      {!compact && <span className="cx-plate-no pointer-events-none absolute bottom-3.5 right-4 z-[3] hidden text-[11px] text-white/55 mix-blend-difference sm:block">8 × 8 ordered dither</span>}
    </div>
  );

  const body = (
    <div className={`flex flex-1 flex-col ${compact ? "px-1 pb-1 pt-5" : "px-2 pb-3 pt-6 lg:px-3"} ${wide ? "lg:justify-center lg:py-10 lg:pl-6 lg:pr-10" : ""}`}>
      <p className="text-[13px] tabular-nums text-white/40">{String(n).padStart(2, "0")}</p>
      <h3 className={`mt-1.5 font-medium leading-[1.1] tracking-[-0.025em] text-white ${compact ? "text-[20px]" : "text-[clamp(22px,2vw,28px)]"}`}>{w.title}</h3>
      <p className={`mt-3 leading-[1.5] text-white/70 ${compact ? "text-[14.5px]" : "text-[16px]"}`}>{w.line}</p>
      {!compact && (
        <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-white/[0.09] pt-5 text-[14.5px] leading-[1.55] sm:grid-cols-2">
          <div>
            <dt className="text-[12.5px] text-white/40">You provide</dt>
            <dd className="mt-1 text-white/75">{w.give}</dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-white/40">It makes possible</dt>
            <dd className="mt-1 text-white/75">{w.enables}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[12.5px] text-white/40">A good fit for</dt>
            <dd className="mt-1 text-white/55">{w.suits}</dd>
          </div>
        </dl>
      )}
      {compact && href && (
        <span className="mt-4 inline-flex items-center gap-2 text-[14px] text-white">
          Read more <span className="cx-way-arrow" aria-hidden>→</span>
        </span>
      )}
    </div>
  );

  const cls = `cx-way group relative flex h-full flex-col rounded-[24px] border border-white/[0.08] bg-[#0b0b10] p-2.5 ${wide ? "lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : ""}`;
  return href ? (
    <a href={href} className={cls}>
      {print}
      {body}
    </a>
  ) : (
    <article id={`way-${w.id}`} className={cls}>
      {print}
      {body}
    </article>
  );
}

/* --------------------------------------------------------------------- hero */
function Hero() {
  return (
    <header className="relative overflow-hidden bg-black">
      <div className="cx-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      {/* the globe, printed. Right of the copy on desktop, above it on phones */}
      <div className="relative left-1/2 aspect-square w-[min(118vw,640px)] -translate-x-1/2 -translate-y-[8%] lg:absolute lg:left-auto lg:right-[-8vw] lg:top-1/2 lg:w-[min(58vw,108svh)] lg:translate-x-0 lg:-translate-y-1/2">
        <div data-speed="-0.06" className="h-full w-full">
          <div className="cx-fade h-full w-full" style={d(150)}>
            <Dither src="/catalyst/partners/earth.jpg" alt="Earth seen from space, the eastern hemisphere, with India at the centre" cell={3} ink="violet" levels={[0.03, 0.97, 1.05]} eager className="h-full w-full rounded-full !bg-transparent" />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,.75)_34%,transparent_62%)] max-lg:hidden" aria-hidden />
      <Grain />

      <div className={`${WRAP} pointer-events-none relative -mt-[18vw] pb-[clamp(56px,8vw,96px)] lg:mt-0 lg:flex lg:min-h-[calc(100svh-64px)] lg:flex-col lg:justify-end lg:pt-24`}>
        <div className="pointer-events-auto max-w-[640px]">
          <p className="cx-rise text-[clamp(15px,1.3vw,18px)] text-white/65" style={d(0)}>
            <a href="/catalyst" className="hover:text-white">Catalyst 2027</a>
            <span className="mx-2 text-white/30">/</span>
            For partners
          </p>
          <h1 className="cx-rise mt-4 font-medium leading-[0.9] tracking-[-0.05em]" style={d(90)}>
            <span className="block whitespace-nowrap text-[clamp(46px,min(6.6vw,12vh),108px)] text-white">Partner with</span>
            <span className="block whitespace-nowrap text-[clamp(46px,min(6.6vw,12vh),108px)] text-white/45">Catalyst 2027.</span>
          </h1>
          <p className="cx-rise mt-7 max-w-[44ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] text-white/75" style={d(220)}>
            Two weeks of open research on what people and AI can do together. We are inviting a small number of organisations to provide compute, model access, mentors and awards for the first edition.
          </p>
          <div className="cx-rise mt-8 flex flex-wrap gap-3" style={d(320)}>
            <a href="#enquire" className="cx-btn cx-btn-solid">Start a conversation</a>
            <a href="#ways" className="cx-btn cx-btn-ghost">Ways to partner</a>
          </div>
        </div>
        <dl className="cx-rise pointer-events-auto mt-12 grid max-w-[760px] grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.14] pt-6 sm:grid-cols-4" style={d(420)}>
          {FACTS.map((f) => (
            <div key={f.k}>
              <dt className="text-[12.5px] text-white/45">{f.k}</dt>
              <dd className="mt-1 text-[15px] leading-[1.35] text-white">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="cx-fade absolute bottom-6 right-8 hidden text-right text-[12px] leading-[1.5] text-white/40 lg:block" style={d(1200)} aria-hidden>
        Earth, eastern hemisphere. NASA
        <span className="block text-white/25">Hover to see through the print</span>
      </p>
    </header>
  );
}

/* ---------------------------------------------------------------------- why */
function Why() {
  const points = [
    { k: "Evidence you can cite", v: "Every report is public, with an evaluation anyone can rerun. The strongest are collected in a compendium on 31 March." },
    { k: "People who test fairly", v: "Teams are rewarded for a clear question, a fair test and an honest result, including a negative one." },
    { k: "A neutral setting", v: "An independent panel scores every submission against a rubric fixed before registration closes." },
  ];
  return (
    <section className="relative bg-black py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <Label>Why partner</Label>
        <p data-reveal style={d(60)} className="mt-5 max-w-[24ch] text-[clamp(30px,3.8vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
          Most evaluations measure what a model does alone. <span className="text-white/40">Catalyst measures what it does with people.</span>
        </p>
        <div className="mt-[clamp(56px,7vw,96px)] grid gap-px overflow-hidden rounded-[24px] bg-white/[0.08] md:grid-cols-3">
          {points.map((p, i) => (
            <div key={p.k} data-reveal style={d(i * 90)} className="bg-black p-[clamp(24px,2.8vw,40px)]">
              <p className="text-[13px] tabular-nums text-white/35">0{i + 1}</p>
              <p className="mt-8 text-[19px] font-medium text-white">{p.k}</p>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-white/55">{p.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- ways */
function Ways() {
  const [compute, mentors, models, awards, data, reach] = WAYS;
  return (
    <section id="ways" className="scroll-mt-20 bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>Ways to partner</Label>
            <Title className="max-w-[18ch]">Six ways to support the work.</Title>
          </div>
          <p data-reveal className="max-w-[40ch] text-[15px] leading-[1.6] text-white/50">
            Most partners choose one. Each is agreed in writing before it is announced, and allocated to teams by a published process.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <div data-reveal className="relative lg:col-span-7">
            <Marks />
            <WayCard w={compute} n={1} />
          </div>
          <div data-reveal style={d(90)} className="relative lg:col-span-5">
            <Marks />
            <WayCard w={mentors} n={2} />
          </div>
          {[models, awards, data].map((w, i) => (
            <div key={w.id} data-reveal style={d(i * 90)} className="relative lg:col-span-4">
              <Marks />
              <WayCard w={w} n={3 + i} />
            </div>
          ))}
          <div data-reveal className="relative lg:col-span-12">
            <Marks />
            <WayCard w={reach} n={6} wide />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- what you get, what you do not */
function Terms() {
  return (
    <section className="bg-black py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid gap-[clamp(56px,7vw,110px)] lg:grid-cols-2">
          <div>
            <Label>What partners receive</Label>
            <Title>Recognition, and a look at the results.</Title>
            <ol className="mt-10 border-t border-white/[0.09]">
              {RECEIVE.map((r, i) => (
                <li key={r.k} data-reveal style={d(i * 60)} className="grid grid-cols-[36px_1fr] gap-4 border-b border-white/[0.09] py-5">
                  <span className="text-[13px] tabular-nums text-white/35">0{i + 1}</span>
                  <div>
                    <p className="text-[17px] font-medium text-white">{r.k}</p>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-white/55">{r.v}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Label>What a partnership does not buy</Label>
            <Title>The research stays independent.</Title>
            <ol className="mt-10 border-t border-white/[0.09]">
              {NOT_FOR_SALE.map((r, i) => (
                <li key={r.k} data-reveal style={d(i * 60)} className="grid grid-cols-[36px_1fr] gap-4 border-b border-white/[0.09] py-5">
                  <span className="mt-[9px] h-px w-3.5 bg-[#ff8f8f]/70" aria-hidden />
                  <div>
                    <p className="text-[17px] font-medium text-white">{r.k}</p>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-white/55">{r.v}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- how it works */
function Steps() {
  return (
    <section className="bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <Label>How it works</Label>
        <Title className="max-w-[20ch]">From a first email to the compendium.</Title>
        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.k} data-reveal style={d(i * 90)} className="relative border-t border-white/[0.14] pt-6">
              <span className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-[#9b8cff]" : "bg-[#fff]"}`} aria-hidden />
              <p className="text-[13px] tabular-nums text-white/40">Step {i + 1}</p>
              <p className="mt-2 text-[17px] font-medium text-white">{s.k}</p>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-white/55">{s.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ enquire */
function Enquire() {
  return (
    <section id="enquire" className="relative scroll-mt-16 overflow-hidden bg-black py-[clamp(110px,13vw,190px)]">
      <div className="cx-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4436e8]/[0.14] blur-[130px]" aria-hidden />
      <div className={`${WRAP} relative`}>
        <div className="grid gap-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Label>Start a conversation</Label>
            <Title>Tell us what you could provide.</Title>
            <p data-reveal style={d(120)} className="mt-6 max-w-[40ch] text-[16.5px] leading-[1.62] text-white/55">
              A short note is enough. We reply personally, and we agree everything in writing before anything is announced.
            </p>
            <div data-reveal style={d(180)} className="mt-10 space-y-6 border-t border-white/[0.09] pt-6 text-[15px]">
              <div>
                <p className="text-white/45">Prefer email</p>
                <a href={`mailto:${CONTACT}?subject=Catalyst%20partnership`} className="mt-1 inline-block text-white hover:underline">
                  {CONTACT}
                </a>
                <span className="text-white/45">, subject “Catalyst partnership”</span>
              </div>
              <div>
                <p className="text-white/45">Researchers</p>
                <p className="mt-1 max-w-[40ch] leading-[1.55] text-white/75">To mentor or review on your own account, choose “Mentors and reviewers” and leave the organisation as your lab or university.</p>
              </div>
            </div>
          </div>
          <div data-reveal style={d(160)}>
            <PartnerForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function Credits() {
  const by = [...new Set(WAYS.map((w) => PHOTOS[w.photo].by))];
  return (
    <section className="border-t border-white/[0.08] bg-black py-12">
      <div className={`${WRAP} flex flex-wrap items-baseline justify-between gap-4 text-[12.5px] leading-[1.7] text-white/35`}>
        <p>
          Photographs from{" "}
          <a href="https://unsplash.com" className="underline decoration-white/20 underline-offset-2 hover:text-white/60" rel="noopener">
            Unsplash
          </a>{" "}
          by {by.join(", ")}. Earth from NASA Goddard Space Flight Center.
        </p>
        <a href="/catalyst" className="text-white/60 hover:text-white">
          Back to Catalyst 2027 →
        </a>
      </div>
    </section>
  );
}

export function PartnersPage() {
  return (
    <RevealRoot>
      <Hero />
      <Why />
      <Ways />
      <Terms />
      <Steps />
      <Enquire />
      <Credits />
    </RevealRoot>
  );
}
