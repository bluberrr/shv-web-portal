// src/components/catalyst/CatalystClient.tsx
//
// The moving parts of the Catalyst page. One scroll engine drives every scene
// by writing a single CSS variable (--p, from 0 to 1) onto each scene; the
// styles in catalyst.css turn that number into motion. Only transform,
// opacity and clip-path change, everything pauses off screen, and under
// reduced motion every scene is shown finished and still.
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { DATES, REGISTER_URL, TRACKS } from "../../content/catalyst";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------ scroll engine */
//   data-reveal   fades up once when it reaches the screen
//   data-scene    a tall section with a sticky stage; gets --p as it is scrolled
//                 through. data-scene="rail" also moves its [data-rail] sideways
//   data-leave    the hero: --p runs 0 to 1 as it scrolls away
//   data-speed    simple parallax
//   data-tilt     leans toward the pointer (--mx, --my from -1 to 1)
export function RevealRoot({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const vh = () => window.innerHeight;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh() * 0.92 && r.bottom > 0) el.classList.add("is-in");
      else io.observe(el);
    }
    root.dataset.ready = "1";

    if (reduced()) {
      root.dataset.still = "1";
      root.querySelectorAll<HTMLElement>("[data-scene]").forEach((s) => s.style.setProperty("--p", "1"));
      return () => io.disconnect();
    }

    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene],[data-leave],[data-speed]"));
    const near = new Set<HTMLElement>();
    let queued = false;
    const nio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement)));
        onScroll(); // a scene that just came near is drawn at once, even after a jump
      },
      { rootMargin: "40% 0px 40% 0px" },
    );
    scenes.forEach((s) => nio.observe(s));

    const frame = () => {
      queued = false;
      const h = vh();
      near.forEach((el) => {
        if (el.dataset.speed) {
          const box = (el.parentElement ?? el).getBoundingClientRect();
          const centre = box.top + box.height / 2 - h / 2;
          el.style.transform = `translate3d(0, ${(-centre * Number(el.dataset.speed)).toFixed(1)}px, 0)`;
          return;
        }
        const r = el.getBoundingClientRect();
        if (el.hasAttribute("data-leave")) {
          el.style.setProperty("--p", clamp(-r.top / r.height).toFixed(4));
          return;
        }
        const p = clamp(-r.top / Math.max(1, r.height - h));
        el.style.setProperty("--p", p.toFixed(4));
        if (el.dataset.scene === "rail") {
          const rail = el.querySelector<HTMLElement>("[data-rail]");
          if (rail && window.innerWidth >= 1024) {
            const travel = Math.max(0, rail.scrollWidth - (rail.parentElement?.clientWidth ?? window.innerWidth));
            rail.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
            el.dataset.step = String(Math.min(TRACKS.length - 1, Math.round(p * (TRACKS.length - 1))));
          } else if (rail) {
            rail.style.transform = "";
          }
        }
      });
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // pointer lean, desktop only, throttled to one write per frame
    const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
    let mq = false;
    const onMove = (e: PointerEvent) => {
      if (mq || e.pointerType !== "mouse") return;
      mq = true;
      requestAnimationFrame(() => {
        mq = false;
        const mx = ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3);
        const my = ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3);
        tilts.forEach((t) => {
          t.style.setProperty("--mx", mx);
          t.style.setProperty("--my", my);
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      nio.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <div ref={ref} className="cx">
      {children}
    </div>
  );
}

/* ----------------------------------------------------------- energy diagram */
// The same reaction with and without a catalyst. The catalysed path draws
// after the uncatalysed one, then a point keeps travelling along it.
const ALONE = "M 150 270 L 420 270 C 590 270 650 40 800 40 C 950 40 1010 305 1180 305 L 1450 305";
const WITH = "M 150 270 L 420 270 C 590 270 660 175 800 175 C 940 175 1010 305 1180 305 L 1450 305";

export function HeroFigure() {
  const withRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const path = withRef.current, dot = dotRef.current, svg = svgRef.current;
    if (!path || !dot || !svg || reduced()) return;
    const len = path.getTotalLength();
    let raf = 0, visible = false, start = 0;
    const PERIOD = 7600, DELAY = 3400;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now: number) => {
      if (!start) start = now;
      const t = now - start - DELAY;
      if (t > 0) {
        const p = (t % PERIOD) / PERIOD;
        const pt = path.getPointAtLength(ease(Math.min(1, p / 0.82)) * len);
        const a = p < 0.04 ? p / 0.04 : p > 0.9 ? Math.max(0, 1 - (p - 0.9) / 0.1) : 1;
        dot.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        dot.style.opacity = String(a);
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(svg);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 1600 380" className="h-auto w-full overflow-visible" role="img" aria-labelledby="cx-fig-t">
      <title id="cx-fig-t">An energy diagram: the same reaction with a high barrier alone, and a lower barrier with a catalyst</title>
      <defs>
        <linearGradient id="cx-with" x1="0" x2="1">
          <stop offset="0" stopColor="#6a5cff" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#2aa7ff" />
        </linearGradient>
        <radialGradient id="cx-dot">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9b8cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="cx-fade" style={{ "--d": "0ms" } as React.CSSProperties}>
        <line x1="110" y1="16" x2="110" y2="350" stroke="rgba(255,255,255,.22)" />
        <line x1="110" y1="350" x2="1490" y2="350" stroke="rgba(255,255,255,.22)" />
        {Array.from({ length: 24 }, (_, i) => (
          <line key={i} x1={110 + (i + 1) * 57.5} y1="350" x2={110 + (i + 1) * 57.5} y2="356" stroke="rgba(255,255,255,.18)" />
        ))}
        <text x="96" y="26" textAnchor="end" className="cx-axis">effort</text>
        <text x="1490" y="376" textAnchor="end" className="cx-axis">progress of the work</text>
      </g>
      <g className="cx-fade" style={{ "--d": "2600ms" } as React.CSSProperties}>
        <line x1="420" y1="270" x2="1010" y2="270" stroke="rgba(255,255,255,.16)" strokeDasharray="3 6" />
        <line x1="1040" y1="266" x2="1040" y2="46" stroke="rgba(255,255,255,.3)" />
        <path d="M 1035 52 L 1040 44 L 1045 52" fill="none" stroke="rgba(255,255,255,.3)" />
        <line x1="1000" y1="266" x2="1000" y2="181" stroke="#9b8cff" />
        <path d="M 995 187 L 1000 179 L 1005 187" fill="none" stroke="#9b8cff" />
        <line x1="840" y1="40" x2="1046" y2="40" stroke="rgba(255,255,255,.12)" strokeDasharray="2 5" />
        <line x1="840" y1="175" x2="1006" y2="175" stroke="rgba(155,140,255,.35)" strokeDasharray="2 5" />
        <text x="1056" y="56" className="cx-axis">barrier, alone</text>
        <text x="1016" y="196" className="cx-axis cx-axis-hi">with a catalyst</text>
      </g>
      <path d={ALONE} fill="none" stroke="rgba(255,255,255,.34)" strokeWidth="1.5" pathLength={1} className="cx-draw" style={{ "--d": "300ms" } as React.CSSProperties} />
      <path d={WITH} fill="none" stroke="url(#cx-with)" strokeWidth="2.4" strokeLinecap="round" pathLength={1} className="cx-draw" style={{ "--d": "1500ms" } as React.CSSProperties} />
      {/* an unscaled copy to measure the point along (pathLength would skew it) */}
      <path ref={withRef} d={WITH} fill="none" stroke="none" />
      <g ref={dotRef} style={{ opacity: 0 }}>
        <circle r="22" fill="url(#cx-dot)" />
        <circle r="4.5" fill="#ffffff" />
      </g>
    </svg>
  );
}

/* --------------------------------------------------------------- countdown */
type Phase = { label: string; target?: string };
function phaseAt(now: number): Phase {
  const t = (d: string) => new Date(d).getTime();
  if (now < t(DATES.registrationOpens)) return { label: "Registration opens in", target: DATES.registrationOpens };
  if (now < t(DATES.registrationCloses)) return { label: "Registration closes in", target: DATES.registrationCloses };
  if (now < t(DATES.kickoff)) return { label: "Kickoff in", target: DATES.kickoff };
  if (now < t(DATES.submissionsClose)) return { label: "Submissions close in", target: DATES.submissionsClose };
  if (now < t(DATES.results)) return { label: "Results in", target: DATES.results };
  return { label: "Results announced" };
}
function parts(ms: number) {
  const m = Math.max(0, Math.floor(ms / 60000));
  return { d: Math.floor(m / 1440), h: Math.floor((m % 1440) / 60), m: m % 60 };
}

/** "Registration opens in 23 days, 4 hours", or the large three-figure version. */
export function Countdown({ big = false }: { big?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return <span aria-hidden className="opacity-0">&nbsp;</span>;
  const ph = phaseAt(now);
  if (!ph.target) return <span>{ph.label}</span>;
  const p = parts(new Date(ph.target).getTime() - now);
  if (big) {
    return (
      <span className="flex items-end gap-[clamp(14px,2.2vw,30px)]" aria-label={`${ph.label} ${p.d} days ${p.h} hours`}>
        {[
          [p.d, p.d === 1 ? "day" : "days"],
          [p.h, p.h === 1 ? "hour" : "hours"],
          [p.m, p.m === 1 ? "minute" : "minutes"],
        ].map(([v, l]) => (
          <span key={String(l)} className="flex flex-col">
            <span className="text-[clamp(40px,5.6vw,80px)] font-medium leading-none tracking-[-0.04em] tabular-nums">{String(v).padStart(2, "0")}</span>
            <span className="mt-2 text-[13px] text-white/45">{l}</span>
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="tabular-nums">
      {ph.label} {p.d} {p.d === 1 ? "day" : "days"}, {p.h} {p.h === 1 ? "hour" : "hours"}
    </span>
  );
}

/** Register once it is open and has a link; until then, the updates list. */
export function PrimaryAction({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const now = Date.now();
    setOpen(!!REGISTER_URL && now >= new Date(DATES.registrationOpens).getTime() && now < new Date(DATES.registrationCloses).getTime());
  }, []);
  if (open && REGISTER_URL)
    return (
      <a href={REGISTER_URL} className={`cx-btn cx-btn-solid ${className}`}>
        Register
      </a>
    );
  return (
    <a href="#updates" className={`cx-btn cx-btn-solid ${className}`}>
      Stay updated
    </a>
  );
}

/* --------------------------------------------------------------------- pass */
// The participant pass. In the hero it is a picture; at the end of the page
// it holds the sign-up, and is stamped once you are on the list.
function bars(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const out: number[] = [];
  for (let i = 0; i < 46; i++) {
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995);
    out.push(1 + (Math.abs(h) % 3));
  }
  return out;
}

export function Pass({ interactive = false, className = "" }: { interactive?: boolean; className?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const code = bars("SHV-CATALYST-2027");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    setMsg("");
    try {
      const r = await fetch("/api/catalyst/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), company: f.get("company") }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div data-tilt className={`cx-pass-wrap ${className}`}>
      <div className="cx-pass">
        <div className="cx-pass-sheen" aria-hidden />
        <div className="cx-pass-main">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11.5px] tracking-[0.02em] text-white/50">SHV Groups</p>
              <p className="mt-1 text-[clamp(22px,2.3vw,30px)] font-medium leading-none tracking-[-0.03em] text-white">Catalyst 2027</p>
            </div>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/60">Participant pass</span>
          </div>

          {interactive ? (
            state === "done" ? (
              <div className="cx-stamp mt-6" role="status">
                <p className="text-[18px] font-medium text-white">You&apos;re in.</p>
                <p className="mt-1 text-[14px] leading-[1.5] text-white/60">Your pass is on its way to your inbox. We will write again the day registration opens.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6" noValidate>
                <label htmlFor="cx-email" className="block text-[12px] leading-[1.5] text-white/50">
                  Email, for the day registration opens
                </label>
                <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="cx-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    className="block h-[52px] w-full min-w-0 shrink-0 rounded-full border border-white/15 bg-black/40 px-5 text-[16px] leading-[52px] text-white outline-none transition-colors placeholder:text-white/30 focus:border-white/50 sm:w-auto sm:flex-1"
                  />
                  <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  <button type="submit" disabled={state === "busy"} className="cx-btn cx-btn-solid h-[52px] w-full shrink-0 px-6 disabled:opacity-60 sm:w-auto">
                    {state === "busy" ? "Adding you" : "Notify me"}
                  </button>
                </div>
                <p className={`mt-3 text-[12.5px] leading-[1.5] ${state === "error" ? "text-[#ff9a9a]" : "text-white/40"}`} role={state === "error" ? "alert" : undefined}>
                  {state === "error" ? msg : "One email when registration opens, and the announcements that matter before it. Unsubscribe any time."}
                </p>
              </form>
            )
          ) : (
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[12.5px]">
              {TRACKS.map((t) => (
                <div key={t.id} className="min-w-0">
                  <dt className="text-white/40">Track {t.letter}</dt>
                  <dd className="truncate text-white/85">{t.name}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="cx-pass-stub" aria-hidden={!interactive}>
          <p className="text-[11px] text-white/45">Dates</p>
          <p className="mt-0.5 text-[clamp(26px,2.6vw,36px)] font-medium leading-none tracking-[-0.04em] text-white tabular-nums">06 to 21</p>
          <p className="mt-1 text-[13px] text-white/70">February 2027</p>
          <div className="mt-4 space-y-1.5 text-[12px]">
            <p className="flex justify-between gap-3"><span className="text-white/40">Format</span><span className="text-white/85">Online</span></p>
            <p className="flex justify-between gap-3"><span className="text-white/40">Entry</span><span className="text-white/85">Free</span></p>
            <p className="flex justify-between gap-3"><span className="text-white/40">Teams</span><span className="text-white/85">1 to 4</span></p>
          </div>
          <div className="mt-auto pt-5">
            <svg viewBox="0 0 140 34" className="h-[34px] w-full" preserveAspectRatio="none" aria-hidden>
              {code.reduce<{ x: number; els: React.ReactNode[] }>(
                (acc, w, i) => {
                  if (i % 2 === 0) acc.els.push(<rect key={i} x={acc.x} y="0" width={w} height="34" fill="rgba(255,255,255,.85)" />);
                  acc.x += w + 0.6;
                  return acc;
                },
                { x: 0, els: [] },
              ).els}
            </svg>
            <p className="mt-1.5 text-[10.5px] tracking-[0.08em] text-white/40">CX-2027-SHV</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shown after someone leaves through the unsubscribe link. */
export function UnsubscribedNote() {
  const [show, setShow] = useState<null | "ok" | "error">(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("unsubscribed");
    if (q) setShow(q === "1" ? "ok" : "error");
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-5" role="status">
      <div className="rounded-full border border-white/10 bg-[#111114] px-6 py-3 text-[14.5px] text-white/80 shadow-2xl">
        {show === "ok" ? "You have been removed from Catalyst updates." : "That link did not work. Email contact@shvgroups.com and we will remove you."}
        <button onClick={() => setShow(null)} className="ml-4 text-white/45 hover:text-white" aria-label="Dismiss">
          Close
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- pixel field */
// A photograph rebuilt from square cells, the way a model sees an image before
// it understands it. Cells are finest around a focus point and coarser toward
// the edges; the focus follows the pointer, drifts slowly on its own, and as
// the hero scrolls away the picture breaks back up into large blocks and goes
// dark. Drawn on one canvas, with cells batched by tone into a few paths, and
// only while the hero is on screen.
const TONES = ["#0d0b22", "#1b1748", "#2d2488", "#4436e8", "#6f61ff", "#a296ff", "#d4cdff", "#ffffff"];

export function PixelField({
  src,
  focus = [0.72, 0.44],
  focusMobile = [0.5, 0.26],
  subject = [0.47, 0.45],
  placeAt = [0.72, 0.47],
  placeMobile = [0.5, 0.27],
  readout,
}: {
  src: string;
  focus?: [number, number];
  focusMobile?: [number, number];
  subject?: [number, number];
  placeAt?: [number, number];
  placeMobile?: [number, number];
  readout?: string; // id of an element that shows the live cell count
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;
    const still = reduced();
    const scene = cv.closest<HTMLElement>("[data-scene]");
    const out = readout ? document.getElementById(readout) : null;

    let W = 0, H = 0, gw = 0, gh = 0;
    let sat = new Float32Array(1);
    let ready = false, visible = true, raf = 0, last = 0;
    const t0 = performance.now();
    let fx = 0, fy = 0, tx = 0, ty = 0, pointer = false;
    const img = new Image();
    img.decoding = "async";
    img.src = src;

    const home = () => {
      const f = W < 1024 ? focusMobile : focus;
      return [W * f[0], H * f[1]];
    };

    const build = () => {
      const r = cv.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // luminance at one sample per 2 css px, as a summed-area table, so any
      // cell's average is four lookups
      gw = Math.ceil(W / 2);
      gh = Math.ceil(H / 2);
      const off = document.createElement("canvas");
      off.width = gw;
      off.height = gh;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.fillStyle = "#000";
      o.fillRect(0, 0, gw, gh);
      // place the subject of the photo (its centre, as a fraction of the
      // image) at a chosen point of the canvas; the photo's own black
      // background fills the rest
      const mobile = W < 1024;
      const place = mobile ? placeMobile : placeAt;
      const s = mobile ? (W * 1.35) / img.width : (H * 1.0) / img.height;
      const iw = img.width * s, ih = img.height * s;
      const ox = W * place[0] - subject[0] * iw, oy = H * place[1] - subject[1] * ih;
      o.drawImage(img, ox / 2, oy / 2, iw / 2, ih / 2);
      const d = o.getImageData(0, 0, gw, gh).data;
      sat = new Float32Array((gw + 1) * (gh + 1));
      for (let y = 0; y < gh; y++) {
        let row = 0;
        for (let x = 0; x < gw; x++) {
          const i = (y * gw + x) * 4;
          row += (0.3 * d[i] + 0.55 * d[i + 1] + 0.15 * d[i + 2]) / 255;
          sat[(y + 1) * (gw + 1) + x + 1] = sat[y * (gw + 1) + x + 1] + row;
        }
      }
      [fx, fy] = home();
      [tx, ty] = [fx, fy];
      ready = true;
    };

    const mean = (x: number, y: number, sz: number) => {
      const x0 = Math.min(gw, Math.max(0, Math.floor(x / 2))), y0 = Math.min(gh, Math.max(0, Math.floor(y / 2)));
      const x1 = Math.min(gw, Math.ceil((x + sz) / 2)), y1 = Math.min(gh, Math.ceil((y + sz) / 2));
      if (x1 <= x0 || y1 <= y0) return 0;
      const n = (x1 - x0) * (y1 - y0);
      const w = gw + 1;
      return (sat[y1 * w + x1] - sat[y0 * w + x1] - sat[y1 * w + x0] + sat[y0 * w + x0]) / n;
    };
    const hash = (x: number, y: number) => {
      let h = (x * 374761393 + y * 668265263) | 0;
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    };

    const draw = (now: number) => {
      const p = scene ? Number(scene.style.getPropertyValue("--p")) || 0 : 0;
      const intro = still ? 1 : Math.min(1, (now - t0 - 250) / 1700);
      const k = intro <= 0 ? 0 : 1 - Math.pow(1 - intro, 3);
      // idle drift so the image is never quite still
      if (!pointer && !still) {
        const [hx, hy] = home();
        tx = hx + Math.sin(now / 2400) * W * 0.035;
        ty = hy + Math.cos(now / 3100) * H * 0.04;
      }
      fx += (tx - fx) * 0.08;
      fy += (ty - fy) * 0.08;

      const reach = Math.max(W, H) * k * Math.max(0, 1 - p * 1.4);
      const r4 = reach * 0.13, r8 = reach * 0.24, r16 = reach * 0.4;
      const paths = TONES.map(() => new Path2D());
      let cells = 0;
      const cell = (x: number, y: number, sz: number) => {
        const d = Math.hypot(x + sz / 2 - fx, y + sz / 2 - fy);
        const want = d < r4 ? 4 : d < r8 ? 8 : d < r16 ? 16 : reach > 0 ? 32 : 64;
        if (sz > want) {
          const h = sz / 2;
          cell(x, y, h); cell(x + h, y, h); cell(x, y + h, h); cell(x + h, y + h, h);
          return;
        }
        // as the hero leaves, cells drop out at random, coarsest first
        if (p > 0.05 && hash(x, y) < (p - 0.05) * 1.6) return;
        let v = mean(x, y, sz);
        v = Math.min(1, Math.pow(v * 1.45, 0.9));
        const t = Math.round(v * TONES.length) - 1;
        if (!(t >= 0)) return;
        const g = sz >= 8 ? 1 : 0.6;
        paths[Math.min(TONES.length - 1, t)].rect(x, y, sz - g, sz - g);
        cells++;
      };
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) cell(x, y, 64);
      paths.forEach((path, i) => {
        ctx.fillStyle = TONES[i];
        ctx.fill(path);
      });
      if (out) out.textContent = `${cells.toLocaleString("en-GB")} cells`;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!ready || !visible) return;
      // 30 frames a second is plenty for this, and halves the work
      if (now - last > 32) {
        last = now;
        draw(now);
      }
      if (!still) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    img.onload = () => {
      build();
      if (still) draw(performance.now());
      else kick();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(cv);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = cv.getBoundingClientRect();
      if (e.clientY > r.bottom || e.clientY < r.top) { pointer = false; return; }
      pointer = true;
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    const onLeave = () => { pointer = false; };
    const onResize = () => { if (img.complete) { build(); if (still) draw(performance.now()); } };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, readout]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/* --------------------------------------------------------------------- dock */
// A small bar that rises from the bottom once the hero has scrolled away, and
// steps aside while the sign-up itself is on screen.
const DOCK_LINKS = [
  { href: "#tracks", label: "Tracks" },
  { href: "#timeline", label: "Timeline" },
  { href: "#judging", label: "Judging" },
  { href: "#faq", label: "FAQ" },
];

export function Dock() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updates = document.getElementById("updates");
    let pastHero = false;
    let atSignup = false;
    const set = () => el.classList.toggle("is-on", pastHero && !atSignup);
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 1.1;
      set();
    };
    const io = new IntersectionObserver(([e]) => {
      atSignup = e.isIntersecting;
      set();
    });
    if (updates) io.observe(updates);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <nav ref={ref} aria-label="Catalyst 2027" className="cx-dock">
      <div className="flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#0b0b10]/85 p-1.5 pl-4 shadow-[0_20px_60px_rgba(0,0,0,.6)] backdrop-blur-xl">
        <span className="mr-2 hidden whitespace-nowrap text-[13px] font-medium text-white sm:inline">Catalyst 2027</span>
        <div className="mr-1 hidden items-center md:flex">
          {DOCK_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3 py-2 text-[13px] text-white/55 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <a href="/catalyst/partners" className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] text-white/75 transition-colors hover:text-white">
          Partner with us
        </a>
        <a href="#updates" className="whitespace-nowrap rounded-full bg-[#fff] px-4 py-2 text-[13px] font-medium text-[#000] transition-colors hover:bg-[#e7e5ff]">
          Notify me
        </a>
      </div>
    </nav>
  );
}
