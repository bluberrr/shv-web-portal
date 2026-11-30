// src/components/research/EcadPage.tsx
//
// Release page for the ECAD paper. Built from PageKit so it reads like every
// other inner page. Charts are drawn natively from the simulation results
// (components/research/ecad/EcadCharts.tsx, content/ecadData.ts). Content and
// headline numbers: content/ecad.ts.
import Image from "next/image";
import {
  FdrFigure,
  ArtifactsFigure,
  PowerFigure,
  ShiftFigure,
  ResolutionFigure,
  ReferenceFigure,
  KnownFigure,
  PurityFigure,
} from "./ecad/EcadCharts";
import { SpaceHero, FieldExplorer, ImageBreak, RealVsSimulated, ImageCredits, HERO_PILL, HERO_GHOST } from "./ecad/EcadSpace";
import {
  SpecStrip,
  Band,
  SectionTitle,
  Prose,
  Claim,
  Steps,
  CompareTable,
  Disclosure,
  Citation,
} from "../page/PageKit";
import { CX } from "../../lib/shv";
import {
  ECAD,
  ECAD_SPECS,
  ECAD_GAPS,
  ECAD_STEPS,
  ECAD_RESULTS,
  ECAD_FAILURES,
  ECAD_REHEARSAL,
  ECAD_NEXT,
  ECAD_DISCLOSURE,
  ECAD_BIBTEX,
} from "../../content/ecad";

/* ------------------------------------------------------------ pipeline */
function Chip({ children }: { children: React.ReactNode }) {
  return <div className="whitespace-nowrap rounded-[12px] bg-[#f4f4f8] px-3.5 py-2.5 text-[13.5px] leading-[1.3]">{children}</div>;
}
function Arrow({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`select-none text-[15px] text-neutral-400 ${className}`}>→</span>;
}
const GROUPS = [
  ["Group 1", "Instrument A, visit 1"],
  ["Group 2", "Instrument A, visit 2"],
  ["Group 3", "Instrument B, two filters"],
];

/** The pipeline for one source, as a diagram built from the page's own type. */
function Pipeline() {
  return (
    <figure className="mt-12">
      <div className="rounded-[26px] bg-white p-[clamp(18px,3vw,40px)]">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,2.5fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-5">
          <div>
            <p className="mb-4 text-[13px] text-neutral-500">Per view</p>
            <div className="space-y-3">
              {GROUPS.map(([g, inst]) => (
                <div key={g} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:items-center">
                  <div className="text-[13.5px] leading-[1.3]">
                    <span className="font-medium">{g}</span>
                    <span className="block text-neutral-500">{inst}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Chip>Quality gate</Chip><Arrow /><Chip>Score</Chip><Arrow /><Chip>Calibrate</Chip>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Arrow className="rotate-90 justify-self-center lg:rotate-0" />
          <div>
            <p className="mb-4 text-[13px] text-neutral-500">Per source</p>
            <div className="rounded-[16px] bg-[#4436e8] px-4 py-5 text-white">
              <p className="text-[15px] font-medium leading-[1.3]">Unusual in at least two of three groups</p>
              <p className="mt-1.5 text-[13px] text-white/70">Partial-conjunction test</p>
            </div>
          </div>
          <Arrow className="rotate-90 justify-self-center lg:rotate-0" />
          <div>
            <p className="mb-4 text-[13px] text-neutral-500">Across the survey</p>
            <div className="flex flex-col gap-2">
              <Chip>False discovery control</Chip>
              <Arrow className="rotate-90 self-center" />
              <Chip>Known or unexplained</Chip>
              <Arrow className="rotate-90 self-center" />
              <Chip>Evidence bundle and level</Chip>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 max-w-[80ch] text-[14.5px] leading-[1.55] text-neutral-500">
        The pipeline for one source observed in three independent groups. Each view is gated, scored and calibrated
        against reference views taken in the same conditions. Groups are combined by a test that needs at least two to
        agree, and the false discovery rate is controlled across all sources.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------ gallery */
const TILES: { key: string; title: string; labels: string[] }[] = [
  { key: "typical", title: "Typical sources", labels: ["Disk", "Bulge", "Bulge and disk", "Clumpy disk", "Star", "Disk", "Bulge and disk", "Clumpy disk"] },
  { key: "artifacts", title: "Single-exposure artifacts", labels: ["Ghost, visit 1", "Same source, visit 2", "Snowball, visit 1", "Same source, visit 2", "Satellite trail, visit 1", "Same source, visit 2", "Cosmic ray", "Bad column"] },
  { key: "anomalies", title: "Injected anomalies", labels: ["Ring galaxy", "Ring galaxy", "Strong lens", "Strong lens", "Merger, tidal tail", "Merger, tidal tail", "Out-of-library", "Out-of-library"] },
];

function Gallery() {
  return (
    <figure className="mt-12">
      <div className="space-y-10 rounded-[26px] bg-white p-[clamp(18px,3vw,40px)]">
        {TILES.map((g) => (
          <div key={g.key}>
            <p className="mb-4 text-[14px] font-medium">{g.title}</p>
            <div className="grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-8">
              {g.labels.map((l, i) => (
                <div key={i}>
                  <Image src={`/research/ecad/tiles/${g.key}-${i}.png`} width={198} height={198} alt={`Simulated cutout: ${l}`}
                    unoptimized className="aspect-square w-full rounded-[10px] [image-rendering:pixelated]" />
                  <p className="mt-2 text-[12px] leading-[1.35] text-neutral-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 max-w-[80ch] text-[14.5px] leading-[1.55] text-neutral-500">
        Simulated cutouts, as the pipeline sees them. Three artifacts are shown beside the same source in its second
        visit, where the artifact is absent. That difference is what replication uses.
      </figcaption>
    </figure>
  );
}

/** Facts set between hairlines, the site's pattern for numbers. */
function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-12 grid grid-cols-1 border-t border-black/[0.09] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <div key={f.label} className="border-b border-black/[0.09] py-7 pr-6">
          <dd className="text-[clamp(30px,3.2vw,44px)] font-medium leading-none tracking-[-0.035em]">{f.value}</dd>
          <dt className="mt-3 max-w-[26ch] text-[14.5px] leading-[1.45] text-neutral-500">{f.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Three short items in a row, divided by hairlines. */
function Trio({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="mt-12 grid gap-x-10 gap-y-8 border-t border-black/[0.09] pt-8 lg:grid-cols-3">
      {items.map((it) => (
        <div key={it.title}>
          <h3 className="text-[19px] font-medium tracking-[-0.02em]">{it.title}</h3>
          <p className="mt-3 text-[16px] leading-[1.6] text-neutral-600">{it.body}</p>
        </div>
      ))}
    </div>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-[clamp(56px,7vw,88px)] text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.025em]">{children}</h3>;
}

const SECTIONS = [
  ["problem", "The problem"],
  ["method", "How ECAD decides"],
  ["simulation", "The simulation"],
  ["results", "What held"],
  ["failures", "What failed"],
  ["next", "What comes next"],
  ["access", "Access"],
];

/** Jump links, set as plain text between hairlines. */
function OnThisPage() {
  return (
    <nav aria-label="On this page" className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]">
      <div className="flex flex-wrap items-baseline gap-x-7 gap-y-3 border-b border-black/[0.09] pb-6 pt-2 text-[14.5px]">
        <span className="text-neutral-400">On this page</span>
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="text-neutral-600 transition-colors hover:text-neutral-950">
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function EcadPage() {
  return (
    <>
      <SpaceHero
        kicker="Apeiron, Department of Cosmology and Astrophysics"
        title={ECAD.title}
        lede={ECAD.lede}
        actions={
          <>
            <a href={ECAD.pdf} className={HERO_PILL} target="_blank" rel="noopener noreferrer">
              Read the paper
            </a>
            <a href={ECAD.zenodo} className={HERO_GHOST} target="_blank" rel="noopener noreferrer">
              Zenodo record
            </a>
            <a href="#access" className={HERO_GHOST}>
              Request the simulation
            </a>
          </>
        }
      />
      <SpecStrip items={ECAD_SPECS} />
      <OnThisPage />

      {/* ------------------------------------------------------ problem */}
      <Band id="problem">
        <SectionTitle>A ranking is not a discovery.</SectionTitle>
        <Prose>
          <p>
            Euclid's first release alone covered about 30 million objects, and Rubin and Roman will add far more.
            A recent search scanned 99.6 million Hubble cutouts in two to three days and returned the ones that
            look strangest. What such searches cannot yet do is say how many of those are wrong, whether a flag reflects the
            sky or the instrument, or what another team would need to check the claim.
          </p>
        </Prose>
        <Trio items={ECAD_GAPS} />
      </Band>

      {/* ------------------------------------------------------ a real field */}
      <FieldExplorer />

      {/* ------------------------------------------------------ method */}
      <Band tone="mist" id="method">
        <SectionTitle>How ECAD decides.</SectionTitle>
        <Prose>
          <p>
            ECAD sits on top of any anomaly score. It does not try to find stranger objects than other methods. It
            decides which flagged objects can be claimed, and with what evidence.
          </p>
        </Prose>
        <Pipeline />
        <Steps items={ECAD_STEPS} />
      </Band>

      {/* ------------------------------------------------------ conditions */}
      <Band>
        <SectionTitle>Two conditions that bound any search like this.</SectionTitle>
        <Prose>
          <p>
            To find objects that make up a fraction π of a survey, at a false discovery rate q, each reference
            stratum needs at least κ/(qπ) views, where κ is two for most sources. That is the resolution condition. It
            depends on how rare the objects are, not on how large the survey is.
          </p>
          <p>
            The second condition is about purity. If anomalies make up a fraction ε of the reference itself, they
            sit in its extreme tail and hide the real ones. The search only works while ε stays below about qπ/κ.
            Unlike resolution, this cannot be fixed by adding data, and it rules out using a survey as its own
            reference.
          </p>
        </Prose>
        <div className="mt-14">
          <Claim cite="From Section 3.5 of the paper">
            The reference must be large enough to hold κ/(qπ) views, and clean enough to hold fewer than one
            contaminant among them.
          </Claim>
        </div>
      </Band>

      <ImageBreak
        src="/research/ecad/space/carina-cosmic-cliffs.jpg"
        alt="The Cosmic Cliffs in the Carina Nebula, a wall of glowing gas and dust under a field of stars, imaged by Webb"
        width={1920}
        height={1111}
        line="Webb, Hubble, Euclid, Rubin and Roman will return far more sources than people can ever inspect one by one."
        credit="The Cosmic Cliffs in the Carina Nebula, Webb NIRCam. NASA, ESA, CSA, STScI."
      />

      {/* ------------------------------------------------------ simulation */}
      <Band tone="mist" id="simulation">
        <SectionTitle>A sky where the truth is known.</SectionTitle>
        <Prose>
          <p>
            Before touching real data, we built a synthetic sky of 116,800 sources: disks, bulges, clumpy galaxies,
            stars and crowded fields, seen by two instruments in three independent groups of observations, under
            changing depth and image sharpness. Every exposure has a 2% chance of a cosmic ray, satellite trail,
            ghost, snowball or bad column. Into it we placed ring galaxies, strong lenses, mergers and an
            out-of-library class standing in for something genuinely new.
          </p>
        </Prose>
        <RealVsSimulated />
        <Gallery />
        <p className="mt-8 max-w-[62ch] text-[15px] leading-[1.6] text-neutral-500">
          Everything in this section is synthetic. It tests whether the statistics behave as claimed when their
          assumptions hold. It is not evidence about real astronomical objects.
        </p>
      </Band>

      {/* ------------------------------------------------------ results */}
      <Band id="results">
        <SectionTitle>What held.</SectionTitle>
        <Facts items={ECAD_RESULTS} />

        <FdrFigure
          title="False discoveries stay under control once replication is required"
          caption="Observed false discovery proportion against the target, counting every rejected non-anomaly as false, over 200 runs. With evidence from one group, the version without gating far exceeds the target, because artifacts are genuinely atypical. With replicated evidence every version stays well below it."
        />
        <ArtifactsFigure
          title="Artifacts confined to one exposure almost never pass"
          caption="Share of sources with an artifact in one group that reach each level, at a 10% target. Requiring two groups to agree removes almost all of them, with or without gating."
        />
        <PowerFigure
          title="Power depends on brightness, and replication costs some of it"
          caption="Recall at a 10% target against signal-to-noise in a deep visit. Above 250, ECAD finds about half of ring galaxies and mergers and 59% of new objects at L2. Lenses stay at 12%: at this resolution the simple encoder cannot separate their arcs."
        />
        <ShiftFigure
          title="Calibrating within observing conditions keeps p-values honest"
          caption="How often null p-values of deep exposures fall in the tail, relative to the nominal rate, when the reference was observed mostly in shallow conditions. A pooled reference makes small p-values almost three times too common. Stratifying by depth and sharpness keeps them at or below nominal."
        />
        <ResolutionFigure
          title="The resolution condition, tested"
          caption="L2 recall by reference views per stratum and anomaly prevalence. Darker cells mean higher recall. Nothing is found left of the predicted floor; recall appears at about five times it and saturates by about twenty, which sets the safety factor in the design rule."
        />
        <ReferenceFigure
          title="What the reference contains matters as much as its size"
          caption="Left: artifacts at the natural 2% rate cut recall from 0.185 to 0.063, and symmetric gating restores 0.155. Right: anomalies in the reference remove every discovery once they pass about qπ/κ, here 0.15%."
        />
        <KnownFigure
          title="Known objects stay known, and new ones are flagged"
          caption="Share of each class called unexplained by the class-conditional test at a 5% level. Known classes stay near the target, and 35% of objects built to be new are flagged. The rule in version 1.0 called nothing unexplained, in any class."
        />
        <PurityFigure
          title="What an expert would actually review"
          caption="Share of real anomalies among the 100 highest-ranked sources, averaged over 40 runs."
        />
      </Band>

      {/* ------------------------------------------------------ failures */}
      <Band tone="mist" id="failures">
        <SectionTitle>What failed, and what we kept.</SectionTitle>
        <Prose>
          <p>
            The simulation exposed three failures in the first version of the framework. Version 1.1 corrects all
            three.
          </p>
        </Prose>
        <Trio items={ECAD_FAILURES} />
        <SubTitle>The pre-registered criteria, rehearsed</SubTitle>
        <Prose>
          <p>
            We ran the pass and fail criteria for the real-data study on the simulation. Two fail. We kept both
            thresholds unchanged and report the failures as they are.
          </p>
        </Prose>
        <CompareTable head={["Criterion", "Simulation outcome", "Result"]} rows={ECAD_REHEARSAL} />
      </Band>

      {/* ------------------------------------------------------ next */}
      <Band id="next">
        <SectionTitle>What comes next.</SectionTitle>
        <Prose>
          <p>
            The paper reports no astrophysical results. It fixes, in advance, the tests that would show ECAD fails on
            real archives, and commits to publishing those outcomes.
          </p>
        </Prose>
        <Steps items={ECAD_NEXT} />
      </Band>

      {/* ------------------------------------------------------ access */}
      <Band tone="mist" id="access">
        <SectionTitle>What we release, and how to get the rest.</SectionTitle>
        <Disclosure {...ECAD_DISCLOSURE} />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={ECAD.requestAccess} className={CX.pill}>
            Request simulation access
          </a>
          <span className="text-[14.5px] text-neutral-500">
            Tell us who you are and how you plan to use it. Every result in the paper regenerates exactly from the
            code and seeds.
          </span>
        </div>
      </Band>

      {/* ------------------------------------------------------ cite */}
      <Band>
        <SectionTitle>Cite this work.</SectionTitle>
        <Citation
          bibtex={ECAD_BIBTEX}
          meta={[
            { label: "Author", value: "Shaurya Verma" },
            { label: "Affiliation", value: "Apeiron, Department of Cosmology and Astrophysics, SHV Groups" },
            { label: "DOI", value: ECAD.doi },
            { label: "Licence", value: "CC BY 4.0" },
          ]}
        />
        <ImageCredits />
      </Band>
    </>
  );
}
