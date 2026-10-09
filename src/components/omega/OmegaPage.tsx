// src/components/omega/OmegaPage.tsx
//
// The Eunoia Omega launch page. Deliberately unlike every other page on the
// site: dark from top to bottom, lit by a slow aurora, with its own section
// navigation and a language switch. Same type, same easing, same rules.
//
// Language: chosen from the globe in the hero or the section bar, remembered
// in this browser, and shareable as ?lang=ja (or any other code).
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { OMEGA_I18N, isLang, scriptOf, type LangCode } from "../../content/omega/i18n";
import { prefersReducedMotion, setNavTheme } from "../../lib/shv";
import { LanguageSwitch } from "./LanguageSwitch";
import { ExperienceCurve, PuzzleFigure, ScaleFigure, StepGlyph, WorldFigure } from "./OmegaFigures";

const STORAGE_KEY = "shv-lang";

const FONT: Record<"latin" | "cjk" | "indic", Partial<Record<LangCode, string>>> = {
  latin: {},
  indic: {
    bn: 'var(--font-inter), "Noto Sans Bengali", "Hind Siliguri", "Nirmala UI", "Kohinoor Bangla", "Bangla Sangam MN", system-ui, sans-serif',
    hi: 'var(--font-inter), "Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", "Devanagari Sangam MN", "Mangal", system-ui, sans-serif',
  },
  cjk: {
    ja: 'var(--font-inter), "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Yu Gothic UI", "Yu Gothic", "Meiryo", system-ui, sans-serif',
    ko: 'var(--font-inter), "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, sans-serif',
    zh: 'var(--font-inter), "PingFang SC", "Noto Sans SC", "Microsoft YaHei", "Hiragino Sans GB", system-ui, sans-serif',
  },
};

const SECTIONS = ["overview", "design", "reasoning", "worlds", "experience", "evaluation", "availability"] as const;

/* ------------------------------------------------------------------ theme */
// Page-scoped CSS. Lives here rather than in globals.css so the whole look
// arrives and leaves with this one component.
const THEME_CSS = `
html[data-omega] body, html[data-omega] main { background:#05060c; }
html[data-omega] footer { background:#05060c !important; color:#fff; border-top:1px solid rgba(255,255,255,.06); }
html[data-omega] footer h2 { color:rgba(255,255,255,.38) !important; }
html[data-omega] footer p, html[data-omega] footer a { color:rgba(255,255,255,.6) !important; }
html[data-omega] footer a:hover { color:#fff !important; }
html[data-omega] footer span { color:#fff; }
html[data-omega] footer [class*="border-"] { border-color:rgba(255,255,255,.1) !important; }
html[data-omega] footer img { filter:invert(1); }
html[data-omega] .site-nav { background-color:rgba(12,14,28,.55) !important; border-color:rgba(255,255,255,.1) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06), 0 18px 40px -22px rgba(0,0,0,.8) !important; }
html[data-omega] .site-nav img { filter:invert(1); }
html[data-omega] .site-nav button[aria-label="Open navigation"] { background:transparent !important; border-color:rgba(255,255,255,.4) !important; color:#fff !important; }

.omega-root { --e: cubic-bezier(.16,1,.3,1); }
.omega-root ::selection { background:#4436e8; color:#fff; }

@keyframes omegaDriftA { from { transform:translate3d(-50%,0,0) scale(1); } to { transform:translate3d(-46%,4%,0) scale(1.08); } }
@keyframes omegaDriftB { from { transform:translate3d(0,0,0) scale(1); } to { transform:translate3d(-6%,6%,0) scale(1.12); } }
@keyframes omegaDriftC { from { transform:translate3d(0,0,0); } to { transform:translate3d(8%,-4%,0); } }
@keyframes omegaPulse { 0%,100% { opacity:.6; } 50% { opacity:1; } }
@keyframes omegaFade { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:none; } }
@keyframes omegaDraw { to { stroke-dashoffset:0; } }
@keyframes omegaBob { 0%,100% { transform:translateY(0); } 50% { transform:translateY(5px); } }

.omega-a { animation:omegaDriftA 22s var(--e) infinite alternate; }
.omega-b { animation:omegaDriftB 26s var(--e) infinite alternate; }
.omega-c { animation:omegaDriftC 30s var(--e) infinite alternate; }
.omega-pulse { animation:omegaPulse 3.6s ease-in-out infinite; }
.omega-fade { animation:omegaFade .25s var(--e) both; }
.omega-bob { animation:omegaBob 2.4s ease-in-out infinite; }

.omega-rise { opacity:0; transform:translateY(24px); filter:blur(8px);
  transition:opacity 1.1s var(--e), transform 1.1s var(--e), filter 1.1s var(--e); }
.omega-rise.is-in { opacity:1; transform:none; filter:none; }
.omega-d1 { transition-delay:.08s; } .omega-d2 { transition-delay:.16s; } .omega-d3 { transition-delay:.24s; }

.omega-draw { stroke-dasharray:1; stroke-dashoffset:1; }
.is-in .omega-draw { animation:omegaDraw 2.2s var(--e) .3s forwards; }

.omega-noscroll::-webkit-scrollbar { display:none; }
.omega-noscroll { scrollbar-width:none; }

/* typography per writing system */
.omega-root[data-script="cjk"] :is(h1,h2,h3,p,li):not(.omega-keep) { letter-spacing:0 !important; }
.omega-root[data-script="cjk"] :is(h2,h3) { line-height:1.3 !important; }
.omega-root[lang="ko"] { word-break:keep-all; }
.omega-root[lang="ja"] :is(h1,h2,h3) { word-break:auto-phrase; }
.omega-root[data-script="cjk"] { line-break:strict; }
.omega-root[data-script="indic"] :is(h1,h2,h3):not(.omega-keep) { letter-spacing:0 !important; line-height:1.32 !important; }
.omega-root[data-script="indic"] :is(p,li) { line-height:1.85 !important; }

@media (prefers-reduced-motion: reduce) {
  .omega-a, .omega-b, .omega-c, .omega-pulse, .omega-bob { animation:none !important; }
  .omega-rise { opacity:1; transform:none; filter:none; transition:none; }
  .omega-draw { stroke-dasharray:none; stroke-dashoffset:0; animation:none !important; }
}
`;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* ------------------------------------------------------------------ bits */

const WRAP = "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]";

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#9b8cff]">
      <span className="h-px w-6 bg-gradient-to-r from-[#2aa7ff] to-[#9b8cff]" />
      {children}
    </p>
  );
}

function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`mt-5 text-[clamp(32px,4.4vw,62px)] font-medium leading-[1.04] tracking-[-0.035em] text-white ${className}`}>
      {children}
    </h2>
  );
}

function Glow({ className, color }: { className: string; color: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 rounded-full blur-[90px] ${className}`}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
    />
  );
}

/* ================================================================== page */

export function OmegaPage() {
  const [lang, setLangState] = useState<LangCode>("en");
  const [active, setActive] = useState<string>("overview");
  const [motion, setMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const t = OMEGA_I18N[lang];
  const script = scriptOf(lang);

  /* language: ?lang= beats saved choice, saved choice beats English */
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const pick = isLang(fromUrl) ? fromUrl : isLang(saved) ? saved : null;
    if (pick) setLangState(pick);
    setMotion(!prefersReducedMotion());
  }, []);

  const setLang = useCallback((l: LangCode) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
    const url = new URL(window.location.href);
    if (l === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", l);
    window.history.replaceState(null, "", url);
  }, []);

  /* dark chrome while this page is mounted */
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.omega = "1";
    setNavTheme(true);
    return () => {
      delete html.dataset.omega;
      setNavTheme(false);
    };
  }, []);

  /* reveal on scroll */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* which section is being read, for the section bar */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const barRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = barRef.current;
    const el = ul?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!ul || !el || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({ left: el.offsetLeft - ul.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active, lang]);

  const rise = (d = 0) => ({ "data-reveal": true, className: `omega-rise ${d ? `omega-d${d}` : ""}` });

  return (
    <div
      ref={rootRef}
      lang={lang}
      data-script={script}
      className="omega-root relative isolate overflow-x-clip bg-[#05060c] text-white"
      style={script === "latin" ? undefined : { fontFamily: FONT[script][lang] }}
    >
      <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />

      {/* ============================================================ hero */}
      <section className="relative isolate flex min-h-[calc(100svh-80px)] flex-col overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            className="omega-a absolute left-1/2 top-[-18%] h-[95%] w-[150%] rounded-[50%] blur-[60px]"
            style={{ background: "radial-gradient(closest-side, rgba(72,132,255,.78), rgba(68,54,232,.42) 52%, transparent 80%)" }}
          />
          <div
            className="omega-b absolute right-[-12%] top-[-6%] h-[70%] w-[62%] rounded-full blur-[70px]"
            style={{ background: "radial-gradient(closest-side, rgba(110,200,255,.5), transparent)" }}
          />
          <div
            className="omega-c absolute left-[-14%] top-[28%] h-[60%] w-[50%] rounded-full blur-[80px]"
            style={{ background: "radial-gradient(closest-side, rgba(123,92,255,.34), transparent)" }}
          />
          <div
            className="absolute right-0 top-0 h-[78%] w-[58%] opacity-40"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,.65) 1px, transparent 1.5px)",
              backgroundSize: "11px 11px",
              WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 72% 32%, #000 0%, transparent 70%)",
              maskImage: "radial-gradient(ellipse 60% 55% at 72% 32%, #000 0%, transparent 70%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent to-[#05060c]" />
          <div className="absolute inset-x-0 top-0 h-[12%] bg-gradient-to-b from-[#05060c] to-transparent" />
          <div className="absolute inset-0 opacity-[0.09] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-28 pt-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] text-white/75 ring-1 ring-white/15 backdrop-blur">
            <span className="omega-pulse h-1.5 w-1.5 rounded-full bg-[#2aa7ff]" />
            {t.hero.status}
          </span>
          <p className="mt-8 text-[clamp(16px,1.7vw,23px)] text-white/70">{t.hero.kicker}</p>
          <h1 className="omega-keep mt-3 bg-gradient-to-b from-white via-white to-white/70 bg-clip-text pb-2 text-[clamp(60px,11.5vw,176px)] font-medium leading-[0.95] tracking-[-0.05em] text-transparent">
            Eunoia Omega
          </h1>
          <p className="mt-6 max-w-[36ch] text-[clamp(17px,1.6vw,21px)] leading-[1.5] text-white/65">{t.hero.tagline}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#overview" className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05060c] transition-opacity duration-300 hover:opacity-90">
              {t.hero.primary}
            </a>
            <a href="#model-details" className="inline-flex items-center rounded-full px-7 py-3.5 text-[15px] font-medium text-white ring-1 ring-white/25 transition-colors duration-300 hover:bg-white/[0.08]">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className={`${WRAP} absolute inset-x-0 bottom-7 flex items-center justify-between`}>
          <span className="omega-bob text-[12.5px] text-white/40">{t.hero.scroll} ↓</span>
          <LanguageSwitch lang={lang} label={t.langLabel} onChange={setLang} direction="up" />
        </div>
      </section>

      {/* ===================================================== section bar */}
      <nav aria-label="Eunoia Omega" className="sticky top-0 z-40 border-y border-white/[0.07] bg-[#05060c]/75 backdrop-blur-xl">
        <div className={`${WRAP} flex h-14 items-center gap-6`}>
          <span className="omega-keep hidden shrink-0 text-[14px] font-medium tracking-[-0.01em] lg:block">Eunoia Omega</span>
          <ul ref={barRef} className="omega-noscroll relative flex flex-1 items-center gap-1 overflow-x-auto lg:justify-center">
            {SECTIONS.map((id) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={`block rounded-full px-3 py-1.5 text-[13px] transition-colors duration-300 ${
                    active === id ? "bg-white/[0.09] text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="shrink-0">
            <LanguageSwitch lang={lang} label={t.langLabel} onChange={setLang} />
          </div>
        </div>
      </nav>

      {/* ======================================================== overview */}
      <section id="overview" className="relative scroll-mt-14 py-[clamp(88px,11vw,150px)]">
        <Glow className="left-[-10%] top-[10%] h-[420px] w-[520px]" color="rgba(68,54,232,.22)" />
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16`}>
          <div {...rise()}>
            <Kicker>{t.overview.kicker}</Kicker>
          </div>
          <div>
            <p {...rise(1)} className="omega-rise omega-d1 max-w-[30ch] text-[clamp(26px,3.1vw,44px)] font-medium leading-[1.22] tracking-[-0.025em] text-white">
              {t.overview.lead}
            </p>
            <p {...rise(2)} className="omega-rise omega-d2 mt-10 max-w-[52ch] text-[clamp(17px,1.4vw,20px)] leading-[1.65] text-white/60">
              {t.overview.body}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================== design */}
      <section id="design" className="relative scroll-mt-14 py-[clamp(72px,9vw,128px)]">
        <Glow className="right-[-8%] top-[20%] h-[560px] w-[560px]" color="rgba(155,140,255,.18)" />
        <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <div>
            <div {...rise()}>
              <Kicker>{t.design.kicker}</Kicker>
              <H2>{t.design.title}</H2>
            </div>
            <div {...rise(1)} className="omega-rise omega-d1 mt-8 max-w-[50ch] space-y-5 text-[17px] leading-[1.7] text-white/60">
              <p>{t.design.p1}</p>
              <p>{t.design.p2}</p>
            </div>
            <dl {...rise(2)} className="omega-rise omega-d2 mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {t.design.stats.map((s) => (
                <div key={s.l}>
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="omega-keep bg-gradient-to-r from-[#2aa7ff] to-[#9b8cff] bg-clip-text text-[clamp(28px,3.2vw,44px)] font-medium tracking-[-0.03em] text-transparent">{s.v}</dd>
                  <dd className="mt-1 text-[13.5px] leading-[1.4] text-white/50">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div {...rise(1)} className="omega-rise omega-d1 mx-auto w-full max-w-[520px]">
            <ScaleFigure omega={t.design.figOmega} frontier={t.design.figFrontier} caption={t.design.figCaption} />
          </div>
        </div>
      </section>

      {/* ======================================================= reasoning */}
      <section id="reasoning" className="relative scroll-mt-14 py-[clamp(72px,9vw,128px)]">
        <Glow className="left-1/2 top-[30%] h-[500px] w-[900px] -translate-x-1/2" color="rgba(42,167,255,.12)" />
        <div className={WRAP}>
          <div {...rise()} className="omega-rise mx-auto max-w-[760px] text-center">
            <div className="flex justify-center"><Kicker>{t.reasoning.kicker}</Kicker></div>
            <H2>{t.reasoning.title}</H2>
            <p className="mx-auto mt-6 max-w-[54ch] text-[17px] leading-[1.7] text-white/60">{t.reasoning.intro}</p>
          </div>

          <ol className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />
            {t.reasoning.steps.map((s, i) => (
              <li
                key={i}
                data-reveal
                className={`omega-rise omega-d${Math.min(i, 3)} relative flex flex-col rounded-[26px] bg-white/[0.035] p-7 ring-1 ring-white/[0.07] backdrop-blur-sm`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-[60px] w-[60px] place-items-center rounded-[18px] bg-[#0b0d1a] ring-1 ring-white/10">
                    <StepGlyph step={i as 0 | 1 | 2 | 3} />
                  </span>
                  <span className="omega-keep text-[13px] tabular-nums text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-[21px] font-medium tracking-[-0.015em] text-white">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-white/55">{s.b}</p>
              </li>
            ))}
          </ol>

          <p {...rise()} className="omega-rise mx-auto mt-14 max-w-[46ch] text-center text-[clamp(19px,1.8vw,24px)] leading-[1.45] tracking-[-0.01em] text-white/80">
            {t.reasoning.outro}
          </p>
        </div>
      </section>

      {/* ========================================================== worlds */}
      <section id="worlds" className="relative scroll-mt-14 py-[clamp(72px,9vw,128px)]">
        <div className={WRAP}>
          <div {...rise()} className="omega-rise max-w-[780px]">
            <Kicker>{t.worlds.kicker}</Kicker>
            <H2>{t.worlds.title}</H2>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {[
              {
                title: t.worlds.abstractTitle,
                body: t.worlds.abstractBody,
                fig: <PuzzleFigure examples={t.worlds.examples} newCase={t.worlds.newCase} />,
                tint: "rgba(42,167,255,.16)",
              },
              {
                title: t.worlds.interactiveTitle,
                body: t.worlds.interactiveBody,
                fig: <WorldFigure start={t.worlds.start} goal={t.worlds.goal} animate={motion} />,
                tint: "rgba(155,140,255,.18)",
              },
            ].map((c, i) => (
              <article
                key={i}
                data-reveal
                className={`omega-rise omega-d${i} relative overflow-hidden rounded-[30px] bg-[#0a0c18] ring-1 ring-white/[0.07]`}
              >
                <div
                  className="relative flex aspect-[16/11] items-center justify-center px-8 py-10 sm:px-14"
                  style={{ background: `radial-gradient(80% 70% at 50% 40%, ${c.tint}, transparent 70%)` }}
                >
                  <div className="w-full max-w-[440px]">{c.fig}</div>
                </div>
                <div className="border-t border-white/[0.06] p-8 sm:p-10">
                  <h3 className="text-[clamp(22px,2vw,28px)] font-medium tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.65] text-white/55">{c.body}</p>
                </div>
              </article>
            ))}
          </div>

          <p {...rise()} className="omega-rise mt-14 max-w-[46ch] text-[clamp(19px,1.8vw,24px)] leading-[1.45] tracking-[-0.01em] text-white/80">
            {t.worlds.outro}
          </p>
        </div>
      </section>

      {/* ====================================================== experience */}
      <section id="experience" className="relative scroll-mt-14 py-[clamp(72px,9vw,128px)]">
        <Glow className="left-[30%] top-[20%] h-[520px] w-[760px]" color="rgba(68,54,232,.16)" />
        <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div>
            <div {...rise()}>
              <Kicker>{t.experience.kicker}</Kicker>
              <H2>{t.experience.title}</H2>
            </div>
            <div {...rise(1)} className="omega-rise omega-d1 mt-8 max-w-[50ch] space-y-5 text-[17px] leading-[1.7] text-white/60">
              <p>{t.experience.p1}</p>
              <p>{t.experience.p2}</p>
            </div>
          </div>
          <figure data-reveal className="omega-rise omega-d1 m-0 rounded-[30px] bg-[#0a0c18] p-6 ring-1 ring-white/[0.07] sm:p-10">
            <ExperienceCurve axisX={t.experience.axisX} axisY={t.experience.axisY} frozen={t.experience.frozen} omega={t.experience.omega} />
            <figcaption className="mt-4 flex items-center gap-2 text-[13px] text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9b8cff]" />
              {t.experience.note}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ====================================================== evaluation */}
      <section id="evaluation" className="relative scroll-mt-14 py-[clamp(72px,9vw,128px)]">
        <div className={WRAP}>
          <div {...rise()} className="omega-rise grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <Kicker>{t.evaluation.kicker}</Kicker>
              <H2>{t.evaluation.title}</H2>
            </div>
            <p className="max-w-[56ch] text-[17px] leading-[1.7] text-white/60">{t.evaluation.intro}</p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {["ARC-AGI-1", "ARC-AGI-2", "ARC-AGI-3"].map((name, i) => (
              <div
                key={name}
                data-reveal
                className={`omega-rise omega-d${i} relative overflow-hidden rounded-[26px] bg-white/[0.035] p-8 ring-1 ring-white/[0.07]`}
              >
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[50px]"
                  style={{ background: ["rgba(42,167,255,.28)", "rgba(155,140,255,.28)", "rgba(68,54,232,.32)"][i] }}
                />
                <p className="omega-keep relative text-[clamp(26px,2.4vw,34px)] font-medium tracking-[-0.03em]">{name}</p>
                <p className="relative mt-3 min-h-[3.2em] text-[15px] leading-[1.6] text-white/55">{t.evaluation.arc[i]}</p>
                <div className="relative mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="h-2 w-2 rounded-full border border-dashed border-white/50" />
                  <span className="text-[13px] text-white/45">{t.evaluation.pending}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div {...rise()}>
              <h3 className="text-[19px] font-medium tracking-[-0.01em]">{t.evaluation.rigourTitle}</h3>
              <ul className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {t.evaluation.rigour.map((r) => (
                  <li key={r} className="flex gap-4 py-4 text-[15.5px] leading-[1.6] text-white/65">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2aa7ff]" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div {...rise(1)} className="omega-rise omega-d1">
              <h3 className="text-[19px] font-medium tracking-[-0.01em]">{t.evaluation.notTitle}</h3>
              <ul className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {t.evaluation.not.map((r) => (
                  <li key={r} className="flex gap-4 py-4 text-[15.5px] leading-[1.6] text-white/65">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9b8cff]" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* disclosure */}
          <div className="mt-[clamp(80px,10vw,140px)]">
            <div {...rise()} className="omega-rise max-w-[760px]">
              <Kicker>{t.disclosure.kicker}</Kicker>
              <h3 className="mt-5 text-[clamp(26px,3vw,40px)] font-medium leading-[1.1] tracking-[-0.03em]">{t.disclosure.title}</h3>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div data-reveal className="omega-rise rounded-[26px] bg-white/[0.04] p-8 ring-1 ring-white/[0.08]">
                <p className="text-[13px] font-medium text-[#2aa7ff]">{t.disclosure.releasedTitle}</p>
                <ul className="mt-5 space-y-3.5 text-[15.5px] leading-[1.5] text-white/75">
                  {t.disclosure.released.map((x) => (
                    <li key={x} className="flex gap-3">
                      <svg className="mt-[5px] shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path d="M2 6.3l2.4 2.4L10 3.3" stroke="#2aa7ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal className="omega-rise omega-d1 rounded-[26px] bg-[#0a0c18] p-8 ring-1 ring-white/[0.05]">
                <p className="text-[13px] font-medium text-white/45">{t.disclosure.retainedTitle}</p>
                <ul className="mt-5 space-y-3.5 text-[15.5px] leading-[1.5] text-white/45">
                  {t.disclosure.retained.map((x) => (
                    <li key={x} className="flex gap-3">
                      <svg className="mt-[4px] shrink-0" width="12" height="13" viewBox="0 0 12 13" fill="none" aria-hidden>
                        <rect x="1.5" y="5.5" width="9" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M3.6 5.5V4a2.4 2.4 0 0 1 4.8 0v1.5" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-white/[0.06] pt-5 text-[13px] text-white/35">{t.disclosure.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== availability */}
      <section id="availability" className="relative isolate scroll-mt-14 overflow-hidden py-[clamp(96px,13vw,180px)]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            className="omega-a absolute left-1/2 top-[18%] h-[80%] w-[140%] rounded-[50%] blur-[70px]"
            style={{ background: "radial-gradient(closest-side, rgba(64,118,255,.45), rgba(68,54,232,.22) 55%, transparent 78%)" }}
          />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#05060c] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#05060c]" />
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
        </div>

        <div className={`${WRAP} grid items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
          <div {...rise()}>
            <Kicker>{t.availability.kicker}</Kicker>
            <H2>{t.availability.title}</H2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.65] text-white/65">{t.availability.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/eunoia" className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-[15px] font-medium text-[#05060c] transition-opacity duration-300 hover:opacity-90">
                {t.availability.primary}
              </Link>
              <Link href="/resources/press" className="inline-flex items-center rounded-full px-7 py-3.5 text-[15px] font-medium text-white ring-1 ring-white/25 transition-colors duration-300 hover:bg-white/[0.08]">
                {t.availability.secondary}
              </Link>
            </div>
          </div>

          <div
            id="model-details"
            data-reveal
            className="omega-rise omega-d1 scroll-mt-24 rounded-[30px] bg-[#0a0c18]/80 p-8 ring-1 ring-white/[0.08] backdrop-blur-xl sm:p-10"
          >
            <p className="text-[13px] font-medium text-white/45">{t.availability.cardTitle}</p>
            <dl className="mt-6 divide-y divide-white/[0.08]">
              {t.availability.specs.map((s) => (
                <div key={s.k} className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 py-4">
                  <dt className="text-[14px] text-white/45">{s.k}</dt>
                  <dd className="text-[15px] text-white">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}