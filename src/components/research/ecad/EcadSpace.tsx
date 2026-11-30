"use client";
// src/components/research/ecad/EcadSpace.tsx
//
// The space imagery on /research/ecad: the cinematic hero, the "read the
// field" explorer, full-bleed image breaks, and the real-versus-simulated
// comparison. Every picture is real NASA imagery (public domain), credited
// where it appears and again in ImageCredits at the end of the page.
//
// Honesty rule for this file: notes on a real image describe that image only.
// ECAD has not been run on real data yet, so nothing here may read as an
// ECAD result.
import Image from "next/image";
import { useState, type ReactNode } from "react";

const IMG = "/research/ecad/space";
const WEBB = `${IMG}/webb-first-deep-field.jpg`;
const WEBB_CREDIT = "Webb's first deep field, galaxy cluster SMACS 0723. NASA, ESA, CSA, STScI.";

/* ================================================================ hero */

export function SpaceHero({
  kicker,
  title,
  lede,
  actions,
}: {
  kicker: string;
  title: string;
  lede: string;
  actions: ReactNode;
}) {
  return (
    <header className="relative isolate -mt-[60px] flex min-h-[100svh] items-end overflow-hidden bg-black text-white md:-mt-[64px]">
      <div className="absolute inset-0 -z-10 motion-safe:animate-[ecad-drift_60s_ease-in-out_infinite_alternate]">
        <Image
          src={WEBB}
          alt="Thousands of galaxies in Webb's first deep field, with bright stars showing eight-pointed spikes and the arcs of lensed galaxies around a central cluster"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_42%]"
        />
      </div>
      {/* Readability: dark from the bottom and the left, clear over the upper right */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#000_0%,rgba(0,0,0,0.78)_26%,rgba(0,0,0,0.12)_62%,rgba(0,0,0,0.35)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.5),transparent_55%)]" />

      <div className="mx-auto w-full max-w-[1320px] px-5 pb-[clamp(48px,7vw,88px)] pt-[160px] md:px-8 lg:px-[72px]">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-[14px] text-white/70">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] text-white/85 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9b8cff]" />
            Open
          </span>
          <span>{kicker}</span>
        </div>
        <h1 className="max-w-[16ch] text-[clamp(44px,7vw,100px)] font-medium leading-[0.98] tracking-[-0.045em]">{title}</h1>
        <p className="mt-7 max-w-[56ch] text-[clamp(17px,1.5vw,21px)] leading-[1.55] text-white/75">{lede}</p>
        <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
        <p className="mt-[clamp(40px,6vw,72px)] text-[12.5px] text-white/45">{WEBB_CREDIT}</p>
      </div>
    </header>
  );
}

export const HERO_PILL =
  "inline-flex items-center rounded-full bg-[#fefefe] px-7 py-3.5 text-[15.5px] font-medium text-[#0b0b12] transition-opacity duration-300 hover:opacity-90";
export const HERO_GHOST =
  "inline-flex items-center rounded-full px-7 py-3.5 text-[15.5px] font-medium text-white ring-1 ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-white/10";

/* ====================================================== read the field */

type Note = { id: string; x: number; y: number; title: string; body: string };

// Positions are percentages of the image. The notes describe what is in the
// picture and why it matters for a search like ECAD. None is an ECAD result.
const NOTES: Note[] = [
  {
    id: "star",
    x: 42.9,
    y: 38.2,
    title: "A star, and a trick of the telescope",
    body: "This is a star in our own galaxy. Its spikes are not in the sky: they are made by the shape of Webb's mirror and the struts that hold it. To an anomaly detector they look unusual. Telling the instrument apart from the sky is the first thing ECAD has to do.",
  },
  {
    id: "arc",
    x: 59.8,
    y: 26.4,
    title: "Light bent by gravity",
    body: "The stretched arcs across this image are galaxies far behind the cluster, their light bent and magnified by its mass. Strong lenses like these were one of the four kinds of object in our simulation, and the hardest one for ECAD to find.",
  },
  {
    id: "cluster",
    x: 51.6,
    y: 51.3,
    title: "The cluster doing the bending",
    body: "The heart of the galaxy cluster SMACS 0723, seen as it was about 4.6 billion years ago. Its combined mass acts as the lens for everything behind it.",
  },
  {
    id: "spiral",
    x: 85.8,
    y: 38.5,
    title: "Something already known",
    body: "A spiral galaxy. Unusual-looking objects are often just known kinds of object seen at an odd angle or distance. ECAD's known-class test exists so that things like this are not announced as new.",
  },
  {
    id: "many",
    x: 71.1,
    y: 56.8,
    title: "One of thousands",
    body: "Most of the thousands of sources in a field like this will never be looked at closely by a person. That is why searches rank them by how unusual they look, and why a ranking needs an error rate before it can become a claim.",
  },
];

export function FieldExplorer() {
  const [active, setActive] = useState<string>(NOTES[0].id);
  const note = NOTES.find((n) => n.id === active) ?? NOTES[0];

  return (
    <section aria-labelledby="field-title" className="bg-black py-[clamp(72px,10vw,140px)] text-white">
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <div className="relative overflow-hidden rounded-[26px] bg-[#05060c]">
            <div className="relative aspect-[1881/1920]">
              <Image
                src={WEBB}
                alt="Webb's first deep field with five marked sources"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              {NOTES.map((n, i) => {
                const on = n.id === active;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActive(n.id)}
                    onMouseEnter={() => setActive(n.id)}
                    aria-label={`${i + 1}. ${n.title}`}
                    aria-pressed={on}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 p-3 outline-none"
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  >
                    <span
                      className={`block h-[clamp(34px,4.6vw,58px)] w-[clamp(34px,4.6vw,58px)] rounded-[6px] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                        on
                          ? "scale-100 ring-[1.5px] ring-[#9b8cff] shadow-[0_0_0_9999px_rgba(0,0,0,0.38)]"
                          : "scale-90 ring-1 ring-white/55 group-hover:ring-white group-focus-visible:ring-white"
                      }`}
                    />
                    <span
                      className={`absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full px-2 py-0.5 text-[11.5px] font-medium tabular-nums transition-colors ${
                        on ? "bg-[#9b8cff] text-[#0b0b12]" : "bg-black/60 text-white/85"
                      }`}
                    >
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col lg:py-4">
            <h2 id="field-title" className="max-w-[16ch] text-[clamp(30px,3.6vw,48px)] font-medium leading-[1.05] tracking-[-0.035em]">
              What a survey actually sees.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-white/70">
              This is one real image from the James Webb Space Telescope. Select a box to read what it shows, and what each kind of object means for a search that wants to call something new.
            </p>

            <div className="mt-10 border-t border-white/[0.12] pt-8" aria-live="polite">
              <p className="text-[13px] tabular-nums text-white/45">
                {NOTES.findIndex((n) => n.id === note.id) + 1} of {NOTES.length}
              </p>
              <h3 className="mt-2 text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">{note.title}</h3>
              <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.65] text-white/75">{note.body}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {NOTES.map((n, i) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActive(n.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    n.id === active ? "bg-[#fefefe] text-[#0b0b12]" : "bg-white/[0.08] text-white/75 hover:bg-white/15"
                  }`}
                >
                  {i + 1}. {n.title}
                </button>
              ))}
            </div>

            <p className="mt-auto pt-10 text-[12.5px] leading-[1.5] text-white/45">
              {WEBB_CREDIT} The notes describe this image. ECAD has not yet been run on real telescope data, so none of them is an ECAD result.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================================================== full-bleed break */

export function ImageBreak({
  src,
  alt,
  width,
  height,
  line,
  credit,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  line: string;
  credit: string;
}) {
  return (
    <figure className="relative isolate overflow-hidden bg-black text-white">
      <div className="relative h-[clamp(420px,62vw,820px)]">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" style={{ aspectRatio: `${width}/${height}` }} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),rgba(0,0,0,0.15)_45%,transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-[1320px] px-5 pb-[clamp(32px,5vw,64px)] md:px-8 lg:px-[72px]">
            <p className="max-w-[24ch] text-[clamp(26px,3.4vw,46px)] font-medium leading-[1.1] tracking-[-0.03em]">{line}</p>
            <figcaption className="mt-5 text-[12.5px] text-white/55">{credit}</figcaption>
          </div>
        </div>
      </div>
    </figure>
  );
}

/* ================================================ real against simulated */

export function RealVsSimulated() {
  const sims = ["typical-0", "typical-2", "typical-3", "anomalies-0", "anomalies-2", "anomalies-4"];
  return (
    <figure className="mt-12">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative overflow-hidden rounded-[26px] bg-black">
          <div className="relative aspect-[1920/1095]">
            <Image
              src={`${IMG}/ngc-1300.jpg`}
              alt="The barred spiral galaxy NGC 1300 imaged by Hubble, with dust lanes and blue star-forming arms"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
          <p className="absolute bottom-4 left-5 rounded-full bg-black/55 px-3 py-1 text-[12.5px] text-white/85 backdrop-blur-md">A real galaxy</p>
        </div>
        <div className="relative flex flex-col justify-center rounded-[26px] bg-black p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {sims.map((s) => (
              <Image
                key={s}
                src={`/research/ecad/tiles/${s}.png`}
                width={198}
                height={198}
                alt="Simulated cutout"
                unoptimized
                className="aspect-square w-full rounded-[10px] [image-rendering:pixelated]"
              />
            ))}
          </div>
          <p className="mt-4 text-[12.5px] text-white/70">Simulated sources, as the pipeline sees them</p>
        </div>
      </div>
      <figcaption className="mt-4 max-w-[80ch] text-[14.5px] leading-[1.55] text-neutral-500">
        Left: the barred spiral galaxy NGC 1300, imaged by Hubble (NASA, ESA and the Hubble Heritage Team, STScI/AURA). Right: sources from our simulation. Real galaxies have dust, spiral structure and detail our simulated ones deliberately leave out. The simulation tests whether the statistics behave as claimed, not how well ECAD will do on skies like the one on the left.
      </figcaption>
    </figure>
  );
}

/* ============================================================ credits */

export function ImageCredits() {
  const rows = [
    ["Webb's first deep field, SMACS 0723", "NASA, ESA, CSA, STScI"],
    ["The Cosmic Cliffs in the Carina Nebula, Webb NIRCam", "NASA, ESA, CSA, STScI"],
    ["Barred spiral galaxy NGC 1300, Hubble", "NASA, ESA and the Hubble Heritage Team (STScI/AURA)"],
    ["Simulated cutouts and all charts", "SHV Groups, from the ECAD simulation"],
  ];
  return (
    <div className="mt-10 max-w-[80ch]">
      <h3 className="text-[15px] font-medium">About the images</h3>
      <dl className="mt-4 border-t border-black/[0.09]">
        {rows.map(([what, who]) => (
          <div key={what} className="grid gap-1 border-b border-black/[0.09] py-3 text-[14px] sm:grid-cols-[1.3fr_1fr] sm:gap-6">
            <dt className="text-neutral-700">{what}</dt>
            <dd className="text-neutral-500">{who}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[13px] leading-[1.55] text-neutral-500">
        NASA images are in the public domain. Their use here does not imply endorsement by NASA, ESA, CSA or STScI.
      </p>
    </div>
  );
}
