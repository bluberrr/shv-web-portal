"use client";
// src/components/space/ApeironFilm.tsx
//
// The scroll film at the top of /divisions/apeiron. A fixed WebGL canvas
// (engine/Engine.ts) shows the scenes; the chapters are ordinary text that
// scrolls over it, so the page reads top to bottom with or without the 3D.
// Everything fixed lives inside a clip-path wrapper so it never covers the
// footer.
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { APEIRON, DEEP_NOTES, EO_THRESHOLD, EO_TILES } from "../../content/apeiron";
import { ECAD, ECAD_RESULTS } from "../../content/ecad";
import { CHAPTERS, type Frame } from "./engine/timeline";

const FILM_VH = 1500;
const DEEP = "/research/ecad/space/webb-first-deep-field.jpg";
const DEEP_ASPECT = 1881 / 1920;

/** top offset that puts a block at the middle of the screen when progress = p */
const at = (p: number, offset = 50) => `calc(${(FILM_VH - 100) * p}vh + ${offset}vh)`;

type EngineLike = {
  setProgress: (p: number) => void;
  jump: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  dispose: () => void;
};

function Chip({ children, tone = "violet" }: { children: ReactNode; tone?: "violet" | "grey" }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.12] px-3 py-1.5 text-[12.5px] text-white/85">
      <span className={`h-1.5 w-1.5 rounded-full ${tone === "violet" ? "bg-[#9b8cff]" : "bg-white/45"}`} />
      {children}
    </span>
  );
}

function Beat({ p, children, side = "left", wide = false, desktopOnly = false }: { p: number; children: ReactNode; side?: "left" | "right"; wide?: boolean; desktopOnly?: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute left-0 right-0 z-10 -translate-y-1/2 px-5 md:px-8 lg:px-[72px] ${side === "right" ? "md:flex md:justify-end" : ""} ${desktopOnly ? "hidden md:block" : ""}`}
      style={{ top: at(p) }}
    >
      <div
        className={`pointer-events-auto rounded-[22px] bg-black/60 p-6 text-white md:bg-transparent md:p-0 ${
          wide ? "max-w-[620px]" : "max-w-[460px]"
        } [text-shadow:0_1px_24px_rgba(0,0,0,0.65)]`}
      >
        {children}
      </div>
    </div>
  );
}

export function ApeironFilm({ children }: { children?: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const iris = useRef<HTMLDivElement>(null);
  const deep = useRef<HTMLDivElement>(null);
  const deepInner = useRef<HTMLDivElement>(null);
  const engine = useRef<EngineLike | null>(null);
  const [mode, setMode] = useState<"loading" | "live" | "static">("loading");
  const [chapter, setChapter] = useState(0);
  const [note, setNote] = useState(0);
  const [finePointer, setFinePointer] = useState(false);
  const [railOn, setRailOn] = useState(true);

  useEffect(() => {
    const cv = canvas.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) {
      setMode("static");
      return;
    }

    let disposed = false;
    let last: Frame | null = null;
    let lastChapter = -1;

    const progress = () => {
      const el = film.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - window.innerHeight);
      return Math.min(1, Math.max(0, p));
    };
    const snap = (p: number) => {
      // reduced motion: each chapter is a still; no camera travel between them
      let hold: number = CHAPTERS[0].hold;
      for (const c of CHAPTERS) if (p >= c.at - 0.02) hold = c.hold;
      return hold;
    };
    const onFrame = (f: Frame, p: number) => {
      if (veil.current && (!last || Math.abs(last.veil - f.veil) > 0.002)) veil.current.style.opacity = String(f.veil);
      if (iris.current && (!last || Math.abs(last.iris - f.iris) > 0.001)) {
        if (f.iris >= 1.99) iris.current.style.opacity = "0";
        else {
          const d = Math.hypot(window.innerWidth, window.innerHeight) / 2;
          const R = f.iris * d;
          iris.current.style.opacity = "1";
          iris.current.style.background = `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) ${R}px, rgba(0,0,0,0.92) ${R + 2}px, #000 ${R + 40}px)`;
        }
      }
      if (deep.current && (!last || Math.abs(last.deep - f.deep) > 0.002)) {
        deep.current.style.opacity = String(f.deep);
        deep.current.style.visibility = f.deep > 0.001 ? "visible" : "hidden";
      }
      if (deepInner.current && f.deep > 0) deepInner.current.style.transform = `translate(-50%, -50%) scale(${1.04 + 0.14 * f.deepZoom})`;
      last = { ...f };
      let c = 0;
      CHAPTERS.forEach((ch, i) => { if (p >= ch.at - 0.01) c = i; });
      if (c !== lastChapter) { lastChapter = c; setChapter(c); }
    };

    import("./engine/Engine").then(({ ApeironEngine }) => {
      if (disposed) return;
      try {
        const e = new ApeironEngine(cv, {
          mobile,
          reduced,
          onFrame,
          onReady: () => setMode("live"),
        });
        engine.current = e;
        if (window.location.search.includes("film-debug")) (window as unknown as { __apeiron: EngineLike }).__apeiron = e;
        const p0 = progress();
        e.jump(reduced ? snap(p0) : p0);
      } catch {
        setMode("static");
      }
    });

    let ticking = false;
    let rail = true;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = film.current;
        if (el) {
          const on = el.getBoundingClientRect().bottom > window.innerHeight * 0.6;
          if (on !== rail) { rail = on; setRailOn(on); }
        }
        const p = progress();
        engine.current?.setProgress(reduced ? snap(p) : p);
      });
    };
    const onMove = (ev: PointerEvent) => {
      engine.current?.setPointer((ev.clientX / window.innerWidth) * 2 - 1, -((ev.clientY / window.innerHeight) * 2 - 1));
    };
    const onResize = () => engine.current?.resize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  const goTo = (p: number) => {
    const el = film.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  const kept = EO_TILES.filter((t) => t.cloud < EO_THRESHOLD).length;

  return (
    <div ref={wrap} className="relative bg-black text-white" style={{ clipPath: "inset(0)" }}>
      {/* ---------------------------------------------------------- fixed layers */}
      <canvas ref={canvas} aria-hidden className="fixed inset-0 z-0 h-[100lvh] w-full" />
      <div ref={deep} className="invisible fixed inset-0 z-[1] overflow-hidden bg-black opacity-0">
        <div
          ref={deepInner}
          className="absolute left-1/2 top-1/2"
          style={{ width: `max(100vw, ${100 * DEEP_ASPECT}lvh)`, aspectRatio: `${DEEP_ASPECT}`, transform: "translate(-50%, -50%) scale(1.04)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={DEEP} alt="Webb's first deep field: thousands of galaxies behind the galaxy cluster SMACS 0723" className="h-full w-full object-cover" />
          {DEEP_NOTES.map((n, i) => (
            <button
              key={n.title}
              type="button"
              onClick={() => setNote(i)}
              aria-label={n.title}
              className={`absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 transition ${note === i ? "ring-white/90" : "ring-white/40 hover:ring-white/80"}`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              <span className="absolute inset-[38%] rounded-full bg-white/80" />
            </button>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[min(760px,70vw)] bg-[linear-gradient(to_right,rgba(0,0,0,0.78),rgba(0,0,0,0.45)_55%,transparent)]" />
      </div>
      <div ref={iris} aria-hidden className="pointer-events-none fixed inset-0 z-[2] opacity-0" />
      <div ref={veil} aria-hidden className="pointer-events-none fixed inset-0 z-[3] bg-black" style={{ opacity: 1 }} />
      {mode === "loading" && (
        <div className="pointer-events-none fixed inset-x-0 bottom-10 z-[4] text-center text-[13px] text-white/45">Loading the sky</div>
      )}
      {mode === "static" && (
        <div aria-hidden className="fixed inset-0 z-[3] bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={DEEP} alt="" className="h-full w-full object-cover opacity-60" />
        </div>
      )}

      {/* chapter rail */}
      <nav aria-label="Chapters" className={`fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-500 lg:flex ${railOn ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        {CHAPTERS.map((c, i) => (
          <button key={c.id} type="button" onClick={() => goTo(c.hold)} className="group flex items-center justify-end gap-3 text-right">
            <span className="text-[12px] text-white/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{c.label}</span>
            <span className={`h-[7px] w-[7px] rounded-full transition ${chapter === i ? "bg-white" : "bg-white/30 group-hover:bg-white/70"}`} />
          </button>
        ))}
      </nav>

      {/* ------------------------------------------------------------- the film */}
      <section ref={film} aria-label="Apeiron, a scroll film" className="relative -mt-[60px] md:-mt-[64px]" style={{ height: `${FILM_VH}vh` }}>
        {/* 1. the sky */}
        <header className="pointer-events-none relative z-10 flex h-[100svh] items-end px-5 pb-[clamp(48px,8vw,96px)] md:px-8 lg:px-[72px]">
          <div className="pointer-events-auto max-w-[720px] [text-shadow:0_1px_30px_rgba(0,0,0,0.7)]">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-[14px] text-white/70">
              <Chip>Open</Chip>
              <span>{APEIRON.department}</span>
            </div>
            <h1 className="text-[clamp(56px,10vw,148px)] font-medium leading-[0.92] tracking-[-0.05em]">{APEIRON.name}</h1>
            <p className="mt-7 max-w-[54ch] text-[clamp(17px,1.5vw,21px)] leading-[1.55] text-white/80">{APEIRON.lede}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/research/ecad" className="inline-flex items-center rounded-full bg-[#fefefe] px-7 py-3.5 text-[15.5px] font-medium text-[#0b0b12] transition hover:bg-white/85">
                Read the ECAD paper
              </Link>
              <button type="button" onClick={() => goTo(0.1)} className="inline-flex items-center rounded-full bg-black/20 px-6 py-3.5 text-[15.5px] text-white ring-1 ring-white/25 transition hover:ring-white/50">
                Begin
              </button>
            </div>
          </div>
        </header>

        {/* 2. the observatory opens */}
        <Beat p={0.085}>
          <p className="text-[13px] text-white/60">A clear night on a desert summit</p>
          <h2 className="mt-3 text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.05] tracking-[-0.03em]">Telescopes now see more than people can look at.</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/75">
            The Vera C. Rubin Observatory will produce about 20 terabytes of data every night. Machine learning can already rank every source in data
            like that by how unusual it looks. Ranking is the easy part.
          </p>
        </Beat>

        <Beat p={0.185} side="right">
          <h2 className="text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.05] tracking-[-0.03em]">Point it anywhere and the hard question is the same.</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/75">
            Which of these objects is actually new, and how sure can anyone be? This telescope is slewing to the field Webb photographed first,
            and it tracks it as the sky turns overhead.
          </p>
          {finePointer && <p className="mt-4 text-[13px] text-white/50">Move your cursor to nudge the telescope.</p>}
        </Beat>

        {/* 3. deep field and ECAD */}
        <Beat p={0.36} wide>
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-white/65">
            <Chip>Published</Chip>
            <span>Apeiron&rsquo;s first paper, 2 November 2026</span>
          </div>
          <h2 className="mt-4 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.03] tracking-[-0.035em]">{ECAD.title}</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/80">{ECAD.lede}</p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6">
            {ECAD_RESULTS.map((r) => (
              <div key={r.label}>
                <dt className="text-[13px] leading-[1.4] text-white/60">{r.label}</dt>
                <dd className="mt-1 text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.02em]">{r.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[12.5px] leading-[1.5] text-white/50">Results from the paper&rsquo;s simulation study. ECAD has not yet been run on real survey data.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/research/ecad" className="inline-flex items-center rounded-full bg-[#fefefe] px-6 py-3 text-[15px] font-medium text-[#0b0b12] transition hover:bg-white/85">
              Read the release
            </Link>
            <a href={ECAD.pdf} className="inline-flex items-center rounded-full px-6 py-3 text-[15px] text-white ring-1 ring-white/25 transition hover:ring-white/50">
              Download the paper
            </a>
          </div>
        </Beat>

        <Beat p={0.395} side="right" desktopOnly>
          <p className="text-[13px] text-white/55">On this image</p>
          <h3 className="mt-2 text-[22px] font-medium tracking-[-0.02em]">{DEEP_NOTES[note].title}</h3>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-white/75">{DEEP_NOTES[note].body}</p>
          <div className="mt-4 flex gap-2">
            {DEEP_NOTES.map((n, i) => (
              <button key={n.title} type="button" onClick={() => setNote(i)} aria-label={n.title}
                className={`h-2 rounded-full transition-all ${note === i ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"}`} />
            ))}
          </div>
          <p className="mt-4 text-[12px] text-white/45">Webb&rsquo;s first deep field, SMACS 0723. NASA, ESA, CSA, STScI.</p>
        </Beat>

        {/* 4. launch */}
        <Beat p={0.465}>
          <h2 className="text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.05] tracking-[-0.03em]">Some questions need a better place to stand.</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/75">
            Above the atmosphere there is no weather, no daylight and no turbulence between an instrument and what it is looking at. That is why
            the most important telescopes of the last thirty years were put into space.
          </p>
          <p className="mt-4 text-[12.5px] leading-[1.5] text-white/50">The launcher in this film is an SHV design concept, drawn to show the idea. It is not a vehicle in development.</p>
        </Beat>

        <Beat p={0.55} side="right">
          <p className="text-[13px] text-white/55">About the engine</p>
          <h3 className="mt-2 text-[24px] font-medium tracking-[-0.02em]">A ring of small chambers around a spike.</h3>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-white/75">
            An aerospike lets the surrounding air shape its exhaust, so it stays efficient from sea level to vacuum where a bell nozzle cannot.
            Aerospikes have been fired on test stands and flown on an aircraft. None has reached orbit yet.
          </p>
        </Beat>

        {/* 5. orbit */}
        <Beat p={0.705} wide>
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-white/65">
            <Chip tone="grey">Planned</Chip>
            <span>Concept study</span>
          </div>
          <h2 className="mt-4 text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.03] tracking-[-0.035em]">EO-1, a satellite that decides what to send home.</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/80">
            An Earth-observation satellite collects far more images than it can send to the ground, and at any moment about two thirds of the
            planet is under cloud. EO-1 is our concept for a small satellite that runs a vision model on board and keeps only the frames worth
            sending.
          </p>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-white/80">
            ESA&rsquo;s &Phi;-sat-2 has shown that a satellite can throw away cloudy images by itself. The aim for EO-1 is to do it with a
            stated error rate, the way ECAD does on the ground.
          </p>
        </Beat>

        <Beat p={0.8} side="right" wide>
          <p className="text-[13px] text-white/55">What the satellite would keep</p>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {EO_TILES.map((t) => {
              const keep = t.cloud < EO_THRESHOLD;
              return (
                <figure key={t.src} className="relative overflow-hidden rounded-[10px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt="" className={`aspect-square w-full object-cover transition ${keep ? "" : "opacity-40 grayscale"}`} />
                  <figcaption className={`absolute inset-x-0 bottom-0 flex justify-between gap-1 px-1.5 py-1 text-[10.5px] leading-none md:px-2 md:text-[11px] ${keep ? "bg-[#4436e8]/85" : "bg-black/60"}`}>
                    <span>{keep ? "Send" : "Hold"}</span>
                    <span className="text-white/75" aria-label={`${Math.round(t.cloud * 100)} percent cloud`}>
                      {Math.round(t.cloud * 100)}%<span className="hidden md:inline"> cloud</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-white/80">
            {kept} of {EO_TILES.length} frames go home. Every frame held back still leaves a record, so the choice can be checked from the ground.
          </p>
          <p className="mt-3 text-[12.5px] leading-[1.5] text-white/50">
            Illustration. Twelve frames cut from NASA&rsquo;s Blue Marble; the percentages are measured from their pixels, and a simple brightness
            test stands in for the onboard model.
          </p>
        </Beat>

        {/* 6. ahead */}
        <Beat p={0.94}>
          <h2 className="text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.03] tracking-[-0.035em]">Careful claims, from the ground up and then from orbit.</h2>
          <p className="mt-5 text-[16.5px] leading-[1.6] text-white/75">
            Apeiron is small and new. What it publishes comes with its error rates and its failures, and what it plans is labelled as a plan.
          </p>
        </Beat>
      </section>

      {/* the rest of the page scrolls over the stars */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
