// src/components/catalyst/CatalystPage.tsx
//
// SHV Catalyst 2027. All copy lives in content/catalyst.ts; the moving parts
// in CatalystClient.tsx; the styles in catalyst.css. The page is dark by
// design and does not rely on the site's theme mapping.
import "./catalyst.css";
import { RevealRoot, HeroFigure, Countdown, PrimaryAction, Pass, UnsubscribedNote, PixelField, Dock } from "./CatalystClient";
import { WayCard } from "./PartnersPage";
import { WAYS } from "../../content/catalyst-partners";
import {
  CONTACT,
  CALENDAR_URL,
  QUESTIONS,
  STANDARDS,
  TRACKS,
  SUBMISSION,
  TIMELINE,
  RUBRIC,
  JUDGING_STEPS,
  AWARDS,
  ELIGIBILITY,
  RULES,
  PUBLIC,
  TBA,
  FAQ,
  type Milestone,
} from "../../content/catalyst";
import { PHOTOS, photoUrl, photoSrcSet, type PhotoName } from "../../content/catalyst-photos";

const WRAP = "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** A photograph from Unsplash's CDN, sized for the screen. */
function Img({
  name,
  sizes = "100vw",
  className = "",
  style,
  eager = false,
  alt,
}: {
  name: PhotoName;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  alt?: string;
}) {
  const p = PHOTOS[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(p, 1200)}
      srcSet={photoSrcSet(p)}
      sizes={sizes}
      alt={alt ?? p.alt}
      width={p.w}
      height={p.h}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
      style={style}
    />
  );
}

/** A photo that opens from a narrow window as it reaches the screen. */
function Plate({ name, sizes, className = "", focus, ratio }: { name: PhotoName; sizes: string; className?: string; focus?: string; ratio: string }) {
  return (
    <div data-reveal className={`cx-plate cx-px relative overflow-hidden rounded-[28px] bg-[#0b0b10] ${className}`} style={{ aspectRatio: ratio }}>
      <Img name={name} sizes={sizes} className="cx-grade cx-plate-img absolute inset-0 h-full w-full object-cover" style={{ objectPosition: focus }} />
    </div>
  );
}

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

/* --------------------------------------------------------------------- hero */
// Two open hands, rebuilt from square cells: finest where you look, coarser
// toward the edges. Move the pointer and the detail follows it; scroll, and
// the picture breaks back into blocks and goes dark before the theme opens.
const HERO_FACTS = [
  { k: "Dates", v: "6 to 21 Feb 2027" },
  { k: "Format", v: "Online, free" },
  { k: "Teams", v: "One to four" },
  { k: "Register", v: "From 11 Jan" },
];

function Hero() {
  return (
    <header data-scene className="cx-hero3 relative h-[175svh] bg-black">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <PixelField src="/catalyst/hands-source.webp" readout="cx-cells" />
        <div className="cx-hero3-shade pointer-events-none absolute inset-0" aria-hidden />

        <a
          href="/catalyst/partners"
          className="cx-hero3-copy cx-rise group absolute inset-x-0 top-0 z-10 block border-b border-white/[0.08] bg-black/45 backdrop-blur-md"
          style={d(500)}
        >
          <span className={`${WRAP} flex items-center justify-between gap-4 py-3 text-[13.5px]`}>
            <span className="min-w-0 truncate text-white/65">
              <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-[#9b8cff]" aria-hidden />
              <span className="sm:hidden">For organisations</span>
              <span className="hidden sm:inline">For organisations: support the first edition with compute, models, mentors or awards.</span>
            </span>
            <span className="shrink-0 font-medium text-white">
              Partner with us <span className="cx-way-arrow inline-block transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </span>
          </span>
        </a>

        <div className={`${WRAP} cx-hero3-copy relative flex h-full flex-col justify-end pb-[clamp(40px,9vh,110px)]`}>
          <div className="max-w-[660px]">
            <p className="cx-rise text-[clamp(15px,1.3vw,18px)] text-white/65" style={d(0)}>
              An online AI research hackathon<span className="hidden sm:inline"> by SHV Groups</span>
            </p>
            <h1 className="cx-rise mt-4 font-medium leading-[0.86] tracking-[-0.055em]" style={d(90)}>
              <span className="block text-[clamp(60px,min(9.4vw,15vh),150px)] text-white">Catalyst</span>
              <span className="block text-[clamp(52px,min(8vw,12.5vh),128px)] font-light tracking-[-0.04em] text-white/50">2027</span>
            </h1>
            <p className="cx-rise mt-6 max-w-[36ch] text-[clamp(17px,1.45vw,21px)] leading-[1.4] text-white/80" style={d(220)}>
              Research on intelligence that extends human capability, rather than replacing it.
            </p>
            <div className="cx-rise mt-7 flex flex-wrap gap-3" style={d(320)}>
              <PrimaryAction />
              <a href="#tracks" className="cx-btn cx-btn-ghost">
                See the four tracks
              </a>
            </div>
            <dl className="cx-rise mt-8 hidden max-w-[620px] grid-cols-4 gap-x-6 border-t border-white/[0.14] pt-5 sm:grid" style={d(420)}>
              {HERO_FACTS.map((f) => (
                <div key={f.k}>
                  <dt className="text-[12.5px] text-white/45">{f.k}</dt>
                  <dd className="mt-1 text-[15px] text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="cx-hero3-copy cx-fade absolute bottom-6 right-8 hidden text-right text-[12px] leading-[1.5] text-white/40 tabular-nums lg:block" style={d(1200)} aria-hidden>
          Two hands, from <span id="cx-cells">0 cells</span>
          <span className="block text-white/25">Move the pointer to resolve</span>
        </p>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------- theme */
// A scene pinned for three screens. A small window onto a murmuration opens
// to fill the screen; the sentence lights up word by word as you scroll; then
// the two questions arrive. --p runs 0 to 1 across the scene.
const THEME_WORDS = "Much of the field measures progress by how much human work a system can take over. Catalyst asks the complementary questions.".split(" ");

function Theme() {
  return (
    <section id="theme" data-scene className="cx-theme relative h-[320svh] bg-black">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="cx-window absolute inset-0">
          <Img name="murm0" sizes="100vw" className="cx-dusk cx-window-img h-full w-full object-cover" style={{ objectPosition: "50% 40%" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoUrl(PHOTOS.murm0, 56)} alt="" aria-hidden className="cx-dusk cx-blocky cx-window-blocks absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 40%" }} />
          <div className="cx-window-shade absolute inset-0" />
        </div>
        <p className="cx-window-cap absolute bottom-[19%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[13.5px] text-white/50">
          Thousands of starlings. No leader. One shape.
        </p>

        <div className={`${WRAP} relative text-center`}>
          <p className="cx-theme-label text-[14px] text-white/60">The theme</p>
          <p className="mx-auto mt-6 max-w-[1000px] text-[clamp(28px,3.9vw,58px)] font-medium leading-[1.1] tracking-[-0.03em] text-white" aria-label={THEME_WORDS.join(" ")}>
            {THEME_WORDS.map((w, i) => (
              <span key={i} aria-hidden className={`cx-word ${i >= 16 ? "cx-word-dim" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                {w}{" "}
              </span>
            ))}
          </p>
          <div className="cx-questions mx-auto mt-12 grid max-w-[1000px] gap-4 text-left md:grid-cols-2">
            {QUESTIONS.map((q, i) => (
              <div key={q} className="rounded-[22px] border border-white/[0.14] bg-black/50 p-[clamp(20px,2.4vw,32px)]">
                <span className="text-[13.5px] text-[#c9c0ff]">Question {i + 1}</span>
                <p className="mt-3 text-[clamp(18px,1.7vw,23px)] leading-[1.32] text-white">{q}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- the name */
function Name() {
  return (
    <section id="name" className="bg-black py-[clamp(96px,11vw,160px)]">
      <div className={WRAP}>
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <Label>Why it is called Catalyst</Label>
            <Title>A catalyst lowers the barrier to a reaction, and is not used up by it.</Title>
            <p data-reveal style={d(120)} className="mt-7 max-w-[44ch] text-[17px] leading-[1.62] text-white/60">
              That is the role we want AI systems to play for people: making hard work reachable, while the work, and the judgement in it, stay theirs.
            </p>
          </div>
          <div data-reveal style={d(100)}>
            <HeroFigure />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- judged as research */
function Research() {
  return (
    <section className="relative overflow-hidden bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className="pointer-events-none absolute -right-[10vw] top-0 h-full w-[50vw] bg-[radial-gradient(closest-side,rgba(42,167,255,.10),transparent)]" aria-hidden />
      <div className={`${WRAP} relative`}>
        <div className="grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Label>How it is different</Label>
            <Title>
              We do not score demos or pitches.
              <span className="block text-white/40">We score the research.</span>
            </Title>
            <p data-reveal style={d(120)} className="mt-7 max-w-[46ch] text-[17px] leading-[1.62] text-white/60">
              For two weeks, teams choose one of four research tracks, state a question, test it fairly and report what they found: code, an evaluation others can rerun, and a short technical report.
            </p>
            <p data-reveal style={d(180)} className="mt-5 max-w-[46ch] text-[17px] leading-[1.62] text-white">
              A carefully tested negative result scores as highly as a positive one.
            </p>
          </div>
          <ol className="self-end border-t border-white/[0.1]">
            {STANDARDS.map((s, i) => (
              <li key={s.k} data-reveal style={d(i * 90)} className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/[0.1] py-6 sm:grid-cols-[44px_180px_1fr]">
                <span className="text-[14px] tabular-nums text-white/35">0{i + 1}</span>
                <span className="text-[17px] font-medium text-white">{s.k}</span>
                <span className="col-start-2 text-[16px] leading-[1.5] text-white/60 sm:col-start-3">{s.v}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- why */
function Why() {
  return (
    <section id="why" className="bg-black py-[clamp(96px,11vw,170px)]">
      <div className={WRAP}>
        <div className="grid items-center gap-[clamp(48px,6vw,104px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative pb-[18%] pr-[10%]">
            <div data-speed="0.05">
              <Plate name="night20" sizes="(min-width: 1024px) 45vw, 90vw" ratio="4 / 3" focus="60% 50%" />
            </div>
            <div className="absolute bottom-0 right-0 w-[52%]">
              <div data-speed="-0.08">
                <Plate name="hack39" sizes="(min-width: 1024px) 24vw, 50vw" ratio="4 / 3" className="ring-8 ring-black" />
              </div>
            </div>
          </div>
          <div>
            <Label>Why SHV Groups is running it</Label>
            <p data-reveal style={d(60)} className="mt-6 text-[clamp(24px,2.6vw,36px)] leading-[1.3] tracking-[-0.02em] text-white">
              SHV Groups began with one aim: a machine that thinks alongside a person, combining human judgement with machine-scale calculation.
            </p>
            <p data-reveal style={d(120)} className="mt-7 text-[17px] leading-[1.62] text-white/60">
              Most open evaluations measure what a model can do on its own. There is far less evidence on what people and models can do together, or on the controls that keep people in charge when agents act on their behalf.
            </p>
            <p data-reveal style={d(180)} className="mt-5 text-[17px] leading-[1.62] text-white/60">
              A well-designed two-week study can add to that evidence, and we would rather it were built in the open by many teams than inside one lab. Everything Catalyst produces stays public, under licences the authors choose.
            </p>
            <a data-reveal style={d(240)} href="/resources/blog/catalyst-2027" className="mt-8 inline-flex items-center gap-2 text-[15.5px] text-white hover:underline">
              Read the announcement <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- tracks */
// On desktop the four tracks sit on one rail that slides sideways as you
// scroll down, pinned for four screens. On phones they simply stack.
function Tracks() {
  return (
    <section id="tracks" data-scene="rail" data-step="0" className="cx-rail-scene relative scroll-mt-0 bg-black lg:h-[420svh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className={`${WRAP} flex flex-wrap items-end justify-between gap-6 pt-[clamp(80px,10vw,120px)] lg:pt-[72px]`}>
          <div>
            <Label>The four tracks</Label>
            <h2 data-reveal style={d(60)} className="mt-3 text-[clamp(30px,3.4vw,48px)] font-medium leading-[1.05] tracking-[-0.035em] text-white">
              Choose one. Frame your own hypothesis.
            </h2>
          </div>
          <div className="hidden items-center gap-2 lg:flex" aria-hidden>
            {TRACKS.map((t, i) => (
              <span key={t.id} className="cx-step flex items-center gap-2 text-[13px]" data-i={i}>
                <span className="cx-step-dot" />
                {t.letter}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 lg:mt-10">
          <div data-rail className="flex flex-col gap-6 px-5 md:px-8 lg:w-max lg:flex-row lg:gap-8 lg:px-[72px]">
            {TRACKS.map((t) => (
              <article key={t.id} aria-labelledby={`cx-track-${t.id}`} className="cx-card grid gap-6 rounded-[28px] border border-white/[0.08] bg-[#0b0b10] p-3 lg:h-[min(68svh,660px)] lg:w-[min(80vw,1180px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
                <div className="cx-px relative min-h-[280px] overflow-hidden rounded-[22px] bg-black">
                  <Img name={t.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="cx-grade absolute inset-0 h-full w-full object-cover" style={{ objectPosition: t.focus }} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20">
                    <p className="max-w-[40ch] text-[13px] leading-[1.45] text-white/70">{t.caption}</p>
                  </div>
                  <span className="absolute left-5 top-4 text-[clamp(56px,6vw,96px)] font-medium leading-none tracking-[-0.05em] text-white/90">{t.letter}</span>
                </div>
                <div className="flex flex-col px-2 pb-4 lg:overflow-hidden lg:py-6 lg:pr-8">
                  <p className="text-[13px] text-white/45">Track {t.letter}</p>
                  <h3 id={`cx-track-${t.id}`} className="mt-1.5 text-[clamp(24px,2.2vw,32px)] font-medium leading-[1.1] tracking-[-0.025em] text-white">
                    {t.name}
                  </h3>
                  <p className="mt-4 text-[clamp(17px,1.45vw,20px)] leading-[1.4] text-white/90">{t.question}</p>
                  <p className="mt-4 text-[15px] leading-[1.6] text-white/55">{t.why}</p>
                  {t.build && (
                    <ul className="mt-5 space-y-2">
                      {t.build.items.slice(0, 3).map((it) => (
                        <li key={it} className="relative pl-5 text-[14px] leading-[1.5] text-white/60">
                          <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-white/35" aria-hidden />
                          {it}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto border-l-2 border-[#4436e8] pl-4 pt-1">
                    <p className="text-[12.5px] text-white/45">What strong work shows</p>
                    <p className="mt-1 text-[14.5px] leading-[1.5] text-white">{t.strong}</p>
                  </div>
                </div>
              </article>
            ))}
            <div className="hidden w-[8vw] shrink-0 lg:block" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- submission */
function Submission() {
  return (
    <section id="submit" className="scroll-mt-20 bg-black py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid items-center gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Label>What every team submits</Label>
            <Title>One public repository.</Title>
            <p data-reveal style={d(120)} className="mt-7 max-w-[44ch] text-[17px] leading-[1.62] text-white/60">
              Submitted before Sunday 21 February 2027, 23:59 IST. Any model, dataset or API may be used if the team has the right to use it. Work started before the event may be built on, as long as the report says what existed beforehand.
            </p>
          </div>
          <figure data-reveal style={d(100)} className="overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0b0b10]">
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 font-mono text-[12.5px] text-white/40">your-team / catalyst-2027</span>
            </div>
            <ul className="cx-tree px-5 py-5 font-mono text-[13.5px] sm:px-7 sm:py-6">
              {SUBMISSION.map((s, i) => (
                <li key={s.path} className="cx-tree-row grid grid-cols-[minmax(0,150px)_1fr] items-baseline gap-4 py-2.5 sm:grid-cols-[180px_1fr]" style={d(200 + i * 90)}>
                  <span className={s.optional ? "text-white/40" : "text-white"}>
                    <span className="text-white/25">{i === SUBMISSION.length - 1 ? "└─ " : "├─ "}</span>
                    {s.path}
                  </span>
                  <span className="font-sans text-[14px] leading-[1.45] text-white/50">{s.note}</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- timeline */
const T0 = Date.UTC(2027, 0, 4);
const T1 = Date.UTC(2027, 3, 4);
const pos = (iso: string) => ((Date.parse(iso + "T00:00:00Z") - T0) / (T1 - T0)) * 100;
const fmt = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const PHASE: Record<Milestone["phase"], string> = { reg: "#9b8cff", event: "#4436e8", judge: "#2aa7ff", after: "#ffffff" };

function Timeline() {
  const months = [
    { name: "January", at: "2027-01-04" },
    { name: "February", at: "2027-02-01" },
    { name: "March", at: "2027-03-01" },
    { name: "April", at: "2027-04-01" },
  ];
  return (
    <section id="timeline" className="scroll-mt-20 bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>Timeline</Label>
            <Title>Eleven weeks, from registration to the compendium.</Title>
          </div>
          <p data-reveal className="text-[14px] text-white/45">All times IST (UTC+05:30). Live sessions are recorded.</p>
        </div>

        <div className="mt-14">
          {/* month axis, desktop only */}
          <div className="hidden grid-cols-[minmax(260px,340px)_1fr] gap-8 md:grid">
            <span />
            <div className="relative h-6 text-[12.5px] text-white/40">
              {months.map((m) => (
                <span key={m.name} className="absolute top-0" style={{ left: `${pos(m.at)}%` }}>
                  {m.name}
                </span>
              ))}
            </div>
          </div>
          <ol className="border-t border-white/[0.09]">
            {TIMELINE.map((m, i) => (
              <li key={m.label} data-reveal style={d(i * 55)} className="grid gap-2 border-b border-white/[0.09] py-4 md:grid-cols-[minmax(260px,340px)_1fr] md:items-center md:gap-8">
                <div className="flex gap-4">
                  <span className="w-[120px] shrink-0 text-[14px] tabular-nums text-white/45">
                    {fmt(m.date)}
                    {m.end ? <span className="block">to {fmt(m.end)}</span> : null}
                  </span>
                  <span className="text-[15.5px] leading-[1.4] text-white">{m.label}</span>
                </div>
                <div className="relative hidden h-7 md:block" aria-hidden>
                  {months.slice(1, 3).map((mm) => (
                    <span key={mm.name} className="absolute inset-y-0 w-px bg-white/[0.07]" style={{ left: `${pos(mm.at)}%` }} />
                  ))}
                  {m.kind === "span" && m.end ? (
                    <span
                      className="grow absolute top-1/2 h-[10px] -translate-y-1/2 rounded-full"
                      style={{ left: `${pos(m.date)}%`, width: `${pos(m.end) - pos(m.date) + 1.1}%`, background: PHASE[m.phase], ...d(200 + i * 55) }}
                    />
                  ) : (
                    <span
                      className="cx-pop absolute top-1/2 h-[12px] w-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-black"
                      style={{ left: `${pos(m.date)}%`, background: PHASE[m.phase], ...d(260 + i * 55) }}
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ judging */
const TONES = ["#4436e8", "#6a5cff", "#9b8cff", "#2aa7ff", "#8fd0ff", "#e4e0ff"];

function Judging() {
  return (
    <section id="judging" className="scroll-mt-20 bg-black py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="max-w-[780px]">
          <Label>How submissions are judged</Label>
          <Title>Every submission is scored out of 100 against the same six criteria.</Title>
          <p data-reveal style={d(120)} className="mt-6 max-w-[56ch] text-[17px] leading-[1.62] text-white/60">
            The rubric is fixed before registration closes and does not change afterwards. A negative result scores as highly as a positive one when the method and evidence are equally strong.
          </p>
        </div>

        <div data-reveal className="mt-14">
          <div className="flex h-[14px] w-full gap-[3px]" aria-hidden>
            {RUBRIC.map((r, i) => (
              <span key={r.name} className="grow h-full rounded-full" style={{ flex: `${r.weight} 1 0`, background: TONES[i], ...d(150 + i * 110) }} />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[12.5px] tabular-nums text-white/35" aria-hidden>
            <span>0</span>
            <span>100 points</span>
          </div>
        </div>

        <ol className="mt-10 border-t border-white/[0.09]">
          {RUBRIC.map((r, i) => (
            <li key={r.name} data-reveal style={d(i * 60)} className="grid grid-cols-[18px_1fr_auto] items-baseline gap-x-5 gap-y-1 border-b border-white/[0.09] py-5 md:grid-cols-[18px_260px_1fr_auto]">
              <span className="h-2.5 w-2.5 translate-y-[-1px] rounded-full" style={{ background: TONES[i] }} aria-hidden />
              <span className="text-[17px] font-medium text-white">{r.name}</span>
              <span className="col-start-2 row-start-2 text-[15px] leading-[1.5] text-white/55 md:col-start-3 md:row-start-1">{r.detail}</span>
              <span className="col-start-3 row-start-1 text-right text-[clamp(26px,2.4vw,34px)] font-medium leading-none tracking-[-0.03em] tabular-nums text-white md:col-start-4">
                {r.weight}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(72px,9vw,120px)] grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/[0.08] lg:grid-cols-4">
          {[
            ["2", "independent reviewers score every submission"],
            ["3rd", "reviewer when their totals differ by more than 20 points"],
            ["20", "top submissions rerun to check the numbers hold"],
            ["8 to 12", "finalists present live on 6 March"],
          ].map(([n, t], i) => (
            <div key={t} data-reveal style={d(i * 90)} className="bg-black p-[clamp(22px,2.6vw,36px)]">
              <p className="text-[clamp(36px,4.4vw,60px)] font-medium leading-none tracking-[-0.04em] text-white">{n}</p>
              <p className="mt-4 max-w-[22ch] text-[14.5px] leading-[1.45] text-white/55">{t}</p>
            </div>
          ))}
        </div>

        <ol className="mt-[clamp(56px,7vw,96px)] grid gap-x-8 gap-y-10 md:grid-cols-5">
          {JUDGING_STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={d(i * 90)} className="relative border-t border-white/[0.14] pt-6">
              <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#fff]" aria-hidden />
              <p className="text-[13px] tabular-nums text-white/40">Step {i + 1}</p>
              <p className="mt-2 text-[17px] font-medium text-white">{s.title}</p>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-white/55">{s.body}</p>
            </li>
          ))}
        </ol>
        <p data-reveal className="mt-10 max-w-[70ch] text-[14px] leading-[1.6] text-white/45">
          Judges declare any personal or professional link to a team before scoring and do not score that team. Mentors do not review teams they advised.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- awards */
function Awards() {
  return (
    <section className="bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Label>Awards</Label>
            <Title>Recognised for the quality of the research.</Title>
            <p data-reveal style={d(120)} className="mt-6 max-w-[40ch] text-[16.5px] leading-[1.62] text-white/55">
              Prizes come from partners. Amounts will be published here once each partner has confirmed in writing.
            </p>
          </div>
          <ul className="border-t border-white/[0.09]">
            {AWARDS.map((a, i) => (
              <li key={a.name} data-reveal style={d(i * 70)} className="flex items-baseline justify-between gap-6 border-b border-white/[0.09] py-5">
                <span className="text-[clamp(18px,1.6vw,21px)] text-white">{a.name}</span>
                {a.note && <span className="shrink-0 text-right text-[14px] text-white/45">{a.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- to be announced */
function Announced() {
  return (
    <section id="announced" className="relative overflow-hidden bg-black py-[clamp(96px,12vw,170px)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" aria-hidden>
        <div data-speed="0.1" className="absolute inset-0">
          <Img name="earth26" sizes="100vw" alt="" className="cx-grade h-full w-full object-cover" style={{ objectPosition: "70% 30%" }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,.6)_40%,rgba(0,0,0,.2)_75%,#000_100%)]" />
      </div>
      <div className={`${WRAP} relative`}>
        <div className="mx-auto max-w-[760px] text-center">
          <Label>Partners, judges and mentors</Label>
          <Title>To be announced.</Title>
          <p data-reveal style={d(120)} className="mx-auto mt-6 max-w-[50ch] text-[17px] leading-[1.62] text-white/55">
            No one is named here until they have confirmed in writing. Each will be announced on this page and to everyone on the updates list.
          </p>
          <p data-reveal style={d(180)} className="mt-4 text-[15px] text-white/55">
            Researchers who would like to mentor or review can{" "}
            <a href="/catalyst/partners#enquire" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              write to us here
            </a>
            .
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-[1080px] gap-px overflow-hidden rounded-[24px] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {TBA.map((t, i) => (
            <div key={t.name} data-reveal style={d(i * 90)} className="flex min-h-[220px] flex-col bg-black/75 p-[clamp(22px,2.4vw,32px)]">
              <p className="text-[17px] font-medium text-white">{t.name}</p>
              <p className="mt-3 text-[14.5px] leading-[1.5] text-white/50">{t.body}</p>
              <p className="mt-auto pt-8 text-[13px] text-white/35">
                <span className="cx-pulse mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-[#9b8cff]" />
                To be announced
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ partner with us */
// Three of the six ways, printed as dithered plates, with the way through to
// the partners page.
function Partner() {
  const pick = ["compute", "mentors", "awards"].map((id) => WAYS.findIndex((w) => w.id === id));
  return (
    <section id="partner" className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.06] bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <div>
            <Label>Partner with us</Label>
            <Title>Support the first edition.</Title>
            <p data-reveal style={d(120)} className="mt-6 max-w-[42ch] text-[17px] leading-[1.62] text-white/55">
              Compute, model access, mentors, awards, datasets and reach. Partners are recognised for what they make possible, and the judging stays independent.
            </p>
            <div data-reveal style={d(180)} className="mt-8 flex flex-wrap gap-3">
              <a href="/catalyst/partners" className="cx-btn cx-btn-solid">Ways to partner</a>
              <a href="/catalyst/partners#enquire" className="cx-btn cx-btn-ghost">Start a conversation</a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {pick.map((i, k) => (
              <div key={WAYS[i].id} data-reveal style={d(k * 100)}>
                <WayCard w={WAYS[i]} n={i + 1} compact href={`/catalyst/partners#way-${WAYS[i].id}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------- eligibility, rules, public */
function Rules() {
  return (
    <section id="rules" className="scroll-mt-20 bg-black py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid gap-[clamp(48px,6vw,96px)] lg:grid-cols-2">
          <div id="eligibility">
            <Label>Who can take part</Label>
            <Title>Anyone, anywhere.</Title>
            <ul className="mt-9 border-t border-white/[0.09]">
              {ELIGIBILITY.map((e, i) => (
                <li key={e} data-reveal style={d(i * 60)} className="border-b border-white/[0.09] py-4 text-[16px] leading-[1.55] text-white/70">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Label>Rules</Label>
            <Title>Registering means accepting these rules.</Title>
            <div className="mt-9 border-t border-white/[0.09]">
              {RULES.map((g) => (
                <details key={g.title} data-reveal className="cx-details group border-b border-white/[0.09]">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[17px] text-white">
                    {g.title}
                    <span className="cx-plus" aria-hidden />
                  </summary>
                  <ol className="space-y-3 pb-6 text-[15px] leading-[1.6] text-white/60">
                    {g.items.map((it, i) => (
                      <li key={i} className="grid grid-cols-[28px_1fr]">
                        <span className="tabular-nums text-white/30">{i + 1}.</span>
                        {it}
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[clamp(80px,10vw,140px)]">
          <Label>What becomes public</Label>
          <Title className="max-w-[22ch]">Built in the open. Teams keep ownership of their work.</Title>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[24px] bg-white/[0.08] md:grid-cols-2">
            {[
              ["Released", PUBLIC.released],
              ["Kept private", PUBLIC.retained],
            ].map(([h, list], i) => (
              <div key={h as string} data-reveal style={d(i * 100)} className="bg-black p-[clamp(24px,3vw,44px)]">
                <p className="text-[14px] text-white/45">{h as string}</p>
                <ul className="mt-5 space-y-3.5">
                  {(list as string[]).map((x) => (
                    <li key={x} className="relative pl-6 text-[15.5px] leading-[1.55] text-white/75">
                      <span className={`absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-[#2aa7ff]" : "bg-white/30"}`} aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-5 text-[14px] text-white/45">{PUBLIC.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- faq */
function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[#06060a] py-[clamp(96px,12vw,170px)]">
      <div className={WRAP}>
        <div className="grid gap-[clamp(40px,6vw,96px)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <Label>Questions</Label>
            <Title>Common questions.</Title>
            <p data-reveal style={d(120)} className="mt-6 text-[16px] leading-[1.6] text-white/55">
              Something else? Write to{" "}
              <a href={`mailto:${CONTACT}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                {CONTACT}
              </a>
              .
            </p>
          </div>
          <div className="border-t border-white/[0.09]">
            {FAQ.map((f) => (
              <details key={f.q} data-reveal className="cx-details group border-b border-white/[0.09]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] leading-[1.4] text-white">
                  {f.q}
                  <span className="cx-plus" aria-hidden />
                </summary>
                <p className="max-w-[62ch] pb-6 text-[15.5px] leading-[1.62] text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- stay updated */
function Updates() {
  return (
    <section id="updates" className="relative scroll-mt-0 overflow-hidden bg-black py-[clamp(110px,13vw,190px)]">
      <div className="cx-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4436e8]/[0.16] blur-[130px]" aria-hidden />
      <div className={`${WRAP} relative`}>
        <div className="grid items-center gap-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Label>Stay updated</Label>
            <Title>Registration opens on 11 January 2027.</Title>
            <div data-reveal style={d(120)} className="mt-10 text-white">
              <Countdown big />
            </div>
            <div data-reveal style={d(180)} className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
              <a href={CALENDAR_URL} target="_blank" rel="noopener" className="text-white hover:underline">
                Add 6 to 21 February to your calendar <span aria-hidden>→</span>
              </a>
              <a href="/catalyst/partners" className="text-white/60 hover:text-white">
                Partner with Catalyst <span aria-hidden>→</span>
              </a>
            </div>
          </div>
          <div data-reveal style={d(160)}>
            <Pass interactive />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ contact */
function Contact() {
  return (
    <section className="border-t border-white/[0.08] bg-black py-16">
      <div className={`${WRAP} grid gap-8 text-[15px] md:grid-cols-3`}>
        <div data-reveal>
          <p className="text-white/45">Questions about the event</p>
          <a href={`mailto:${CONTACT}`} className="mt-1.5 inline-block text-white hover:underline">{CONTACT}</a>
        </div>
        <div data-reveal style={d(80)}>
          <p className="text-white/45">Partnership enquiries</p>
          <a href="/catalyst/partners" className="mt-1.5 inline-block text-white hover:underline">
            Partner with Catalyst 2027 →
          </a>
        </div>
        <div data-reveal style={d(160)}>
          <p className="text-white/45">Announcements</p>
          <a href="https://x.com/shvgroups" className="mt-1.5 inline-block text-white hover:underline" rel="noopener">
            @shvgroups on X
          </a>
          <span className="text-white/45">, and on this page</span>
        </div>
      </div>
      <div className={`${WRAP} mt-12`}>
        <p className="text-[12.5px] leading-[1.7] text-white/35">
          Photographs from{" "}
          <a href="https://unsplash.com" className="underline decoration-white/20 underline-offset-2 hover:text-white/60" rel="noopener">
            Unsplash
          </a>{" "}
          by {[...new Set(["Marian Jenis", ...Object.values(PHOTOS).map((p) => p.by)])].join(", ")}.
        </p>
      </div>
    </section>
  );
}

export function CatalystPage() {
  return (
    <RevealRoot>
      <Hero />
      <Theme />
      <Research />
      <Name />
      <Why />
      <Tracks />
      <Submission />
      <Timeline />
      <Judging />
      <Awards />
      <Announced />
      <Partner />
      <Rules />
      <Faq />
      <Updates />
      <Contact />
      <UnsubscribedNote />
      <Dock />
    </RevealRoot>
  );
}
