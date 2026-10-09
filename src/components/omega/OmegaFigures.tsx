// src/components/omega/OmegaFigures.tsx
//
// Hand-built figures for the Omega page. Schematic on purpose: they show the
// kind of problem and the shape of the claim, never how Omega works inside.
// Labels come in as props so every figure follows the page language.

const SKY = "#2aa7ff";
const VIOLET = "#4436e8";
const SOFT = "#9b8cff";
const AMBER = "#ffb547";

/* deterministic pseudo-random, so server and client render the same dots */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ======================================================= scale figure */

export function ScaleFigure({ omega, frontier, caption }: { omega: string; frontier: string; caption: string }) {
  const r = rng(7);
  const dots = Array.from({ length: 760 }, () => {
    const a = r() * Math.PI * 2;
    const rad = 78 + Math.sqrt(r()) * 168;
    // rounded: Node and the browser disagree on the last digits of cos/sin,
    // which would make the server HTML differ from the client render
    const q = (n: number) => Math.round(n * 100) / 100;
    return { x: q(260 + Math.cos(a) * rad), y: q(260 + Math.sin(a) * rad), s: q(0.7 + r() * 1.1), o: q(0.1 + r() * 0.35), v: r() > 0.86 };
  });

  return (
    <figure className="m-0">
      <svg viewBox="0 0 520 520" className="h-auto w-full" role="img" aria-label={`${omega} · ${frontier}`}>
        <defs>
          <radialGradient id="om-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor={SOFT} stopOpacity="0.9" />
            <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
          </radialGradient>
        </defs>

        {[90, 120, 150, 180, 210, 240].map((rad, i) => (
          <circle key={rad} cx="260" cy="260" r={rad} fill="none" stroke="#fff" strokeOpacity={0.05 + i * 0.012} strokeWidth="1" strokeDasharray={i % 2 ? "2 6" : undefined} />
        ))}

        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={d.v ? SOFT : "#ffffff"} fillOpacity={d.o} />
        ))}

        <circle cx="260" cy="260" r="46" fill="url(#om-core)" className="omega-pulse" />
        <circle cx="260" cy="260" r="6.5" fill="#fff" />

        <line x1="268" y1="252" x2="318" y2="214" stroke="#fff" strokeOpacity="0.5" />
        <text x="324" y="210" fill="#fff" fontSize="15" fontWeight="500">{omega}</text>
        <text x="324" y="228" fill="#fff" fillOpacity="0.5" fontSize="12">&lt;500M</text>

        <text x="260" y="12" textAnchor="middle" fill="#fff" fillOpacity="0.4" fontSize="12">{frontier}</text>
      </svg>
      <figcaption className="mt-2 text-center text-[12.5px] text-white/35">{caption}</figcaption>
    </figure>
  );
}

/* ======================================================= step glyphs */

export function StepGlyph({ step }: { step: 0 | 1 | 2 | 3 }) {
  const common = { width: 44, height: 44, viewBox: "0 0 44 44", fill: "none", "aria-hidden": true } as const;
  if (step === 0)
    return (
      <svg {...common}>
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={6 + c * 11} y={6 + r * 11} width="9" height="9" rx="2.2"
              fill={(r === 0 && c === 0) || (r === 2 && c === 2) ? SKY : "#fff"} fillOpacity={(r === 0 && c === 0) || (r === 2 && c === 2) ? 1 : 0.12} />
          )),
        )}
        <path d="M10.5 10.5L32.5 32.5" stroke={SOFT} strokeWidth="1.4" strokeDasharray="2 2.5" />
      </svg>
    );
  if (step === 1)
    return (
      <svg {...common}>
        <circle cx="9" cy="22" r="4" fill={SOFT} />
        {[8, 22, 36].map((y) => (
          <g key={y}>
            <path d={`M13 22 C 22 22, 24 ${y}, 33 ${y}`} stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="2.5 2.5" />
            <circle cx="36" cy={y} r="3.2" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.3" />
          </g>
        ))}
      </svg>
    );
  if (step === 2)
    return (
      <svg {...common}>
        {[10, 22, 34].map((y, i) => (
          <g key={y}>
            <rect x="5" y={y - 4} width="22" height="8" rx="4" fill="#fff" fillOpacity="0.1" />
            {i === 1 ? (
              <path d={`M32 ${y} l3 3 l6 -6`} stroke={SKY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d={`M33 ${y - 3} l6 6 M39 ${y - 3} l-6 6`} stroke="#fff" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </g>
        ))}
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="22" cy="22" r="15" fill={VIOLET} fillOpacity="0.25" stroke={SOFT} strokeWidth="1.4" />
      <path d="M15.5 22.5l4.5 4.5 9-10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ======================================================= puzzle figure */
// Rule shown: fill the inside of every hollow square. The new case uses a
// size never seen in the examples, which is the whole point.

type Box = [row: number, col: number, size: number];

function Grid({ x, y, boxes, filled, cell = 9, gap = 2, n = 7 }: { x: number; y: number; boxes: Box[]; filled: boolean; cell?: number; gap?: number; n?: number }) {
  const kind = (r: number, c: number) => {
    for (const [br, bc, s] of boxes) {
      const inside = r >= br && r < br + s && c >= bc && c < bc + s;
      if (!inside) continue;
      const edge = r === br || r === br + s - 1 || c === bc || c === bc + s - 1;
      return edge ? "edge" : "in";
    }
    return "bg";
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }).flatMap((_, r) =>
        Array.from({ length: n }).map((__, c) => {
          const k = kind(r, c);
          const fill = k === "edge" ? SKY : k === "in" && filled ? AMBER : "#fff";
          const op = k === "edge" ? 1 : k === "in" && filled ? 1 : 0.07;
          return <rect key={`${r}-${c}`} x={c * (cell + gap)} y={r * (cell + gap)} width={cell} height={cell} rx="2" fill={fill} fillOpacity={op} />;
        }),
      )}
    </g>
  );
}

export function PuzzleFigure({ examples, newCase }: { examples: string; newCase: string }) {
  const W = 75; // 7 cells of 9 + 6 gaps of 2
  const pairs: { x: number; boxes: Box[] }[] = [
    { x: 8, boxes: [[1, 1, 4]] },
    { x: 108, boxes: [[0, 3, 4], [4, 0, 3]] },
  ];
  const arrow = (x: number) => (
    <path d={`M${x + W / 2} 116 v14 m-5 -5 l5 5 l5 -5`} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <svg viewBox="0 0 330 228" className="h-auto w-full" role="img" aria-label={`${examples} · ${newCase}`}>
      <text x="8" y="14" fill="#fff" fillOpacity="0.45" fontSize="11.5">{examples}</text>
      <text x="238" y="14" fill="#fff" fillOpacity="0.45" fontSize="11.5">{newCase}</text>

      {pairs.map((p) => (
        <g key={p.x}>
          <Grid x={p.x} y={30} boxes={p.boxes} filled={false} />
          {arrow(p.x)}
          <Grid x={p.x} y={142} boxes={p.boxes} filled />
        </g>
      ))}

      <line x1="210" y1="28" x2="210" y2="218" stroke="#fff" strokeOpacity="0.1" strokeDasharray="3 4" />

      <Grid x={238} y={30} boxes={[[1, 1, 5]]} filled={false} />
      {arrow(238)}
      <rect x="238.5" y="142.5" width={W - 1} height={W - 1} rx="8" fill="none" stroke={SOFT} strokeOpacity="0.7" strokeDasharray="4 4" />
      <text x={238 + W / 2} y={142 + W / 2 + 9} textAnchor="middle" fill={SOFT} fontSize="26" fontWeight="500" className="omega-pulse">?</text>
    </svg>
  );
}

/* ======================================================= world figure */
// An agent with no instructions: it tries a dead end, backs out, and finds
// another way round to the goal.

const COLS = 10;
const ROWS = 7;
const C = 30;
const WALLS: [number, number][] = [
  [3, 0], [3, 1], [3, 2], [3, 3], [3, 4],
  [6, 2], [6, 3], [6, 4], [6, 5], [6, 6],
  [8, 3], [8, 4], [9, 4], [1, 3],
];
const ROUTE: [number, number][] = [
  [0, 6], [0, 1], [2, 1], [2.45, 1], [2, 1], [2, 5], [4, 5], [4, 1], [8, 1],
];
const cx = (c: number) => 20 + c * C + C / 2;
const cy = (r: number) => 20 + r * C + C / 2;

export function WorldFigure({ start, goal, animate }: { start: string; goal: string; animate: boolean }) {
  const d = ROUTE.map(([c, r], i) => `${i ? "L" : "M"}${cx(c)} ${cy(r)}`).join(" ");
  const isWall = (c: number, r: number) => WALLS.some(([wc, wr]) => wc === c && wr === r);

  return (
    <svg viewBox={`0 0 ${COLS * C + 40} ${ROWS * C + 40}`} className="h-auto w-full" role="img" aria-label={`${start} · ${goal}`}>
      <defs>
        <radialGradient id="om-goal">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="40%" stopColor={SOFT} />
          <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>

      {Array.from({ length: ROWS }).flatMap((_, r) =>
        Array.from({ length: COLS }).map((__, c) => (
          <rect
            key={`${c}-${r}`}
            x={20 + c * C + 2}
            y={20 + r * C + 2}
            width={C - 4}
            height={C - 4}
            rx="5"
            fill="#fff"
            fillOpacity={isWall(c, r) ? 0.16 : 0.035}
          />
        )),
      )}

      <path d={d} fill="none" stroke={SKY} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx={cx(8)} cy={cy(1)} r="20" fill="url(#om-goal)" className="omega-pulse" />
      <rect x={cx(8) - 6} y={cy(1) - 6} width="12" height="12" rx="3" fill="#fff" />
      <text x={cx(8)} y={cy(1) - 22} textAnchor="middle" fill="#fff" fillOpacity="0.6" fontSize="11">{goal}</text>

      <text x={cx(0)} y={cy(6) + 26} textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="11">{start}</text>

      {animate ? (
        <circle r="6.5" fill={SKY} stroke="#fff" strokeWidth="1.5">
          <animateMotion dur="9s" repeatCount="indefinite" path={d} keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" />
        </circle>
      ) : (
        <circle cx={cx(8)} cy={cy(1)} r="6.5" fill={SKY} stroke="#fff" strokeWidth="1.5" />
      )}
    </svg>
  );
}

/* ======================================================= experience curve */

export function ExperienceCurve({
  axisX, axisY, frozen, omega,
}: { axisX: string; axisY: string; frozen: string; omega: string }) {
  return (
    <svg viewBox="0 0 640 330" className="h-auto w-full" role="img" aria-label={`${frozen} · ${omega}`}>
      <defs>
        <linearGradient id="om-curve" x1="0" x2="1">
          <stop offset="0%" stopColor={SKY} />
          <stop offset="100%" stopColor={SOFT} />
        </linearGradient>
        <linearGradient id="om-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SOFT} stopOpacity="0.22" />
          <stop offset="100%" stopColor={SOFT} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* axes */}
      <path d="M70 30 V260 H610" stroke="#fff" strokeOpacity="0.25" strokeWidth="1" fill="none" />
      {[90, 145, 200].map((y) => (
        <line key={y} x1="70" x2="610" y1={y} y2={y} stroke="#fff" strokeOpacity="0.05" />
      ))}

      {/* hypothesis band */}
      <path d="M70 84 C 200 88, 250 170, 610 206 L 610 244 C 260 222, 200 104, 70 96 Z" fill="url(#om-band)" />

      {/* frozen-weight systems: flat */}
      <path d="M70 90 H610" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="6 7" fill="none" />
      <text x="606" y="78" textAnchor="end" fill="#fff" fillOpacity="0.6" fontSize="13">{frozen}</text>

      {/* omega: falls with experience */}
      <path className="omega-draw" pathLength={1} d="M70 90 C 200 95, 250 190, 610 225" stroke="url(#om-curve)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="610" cy="225" r="4.5" fill={SOFT} />
      <text x="606" y="252" textAnchor="end" fill={SOFT} fontSize="13" fontWeight="500">{omega}</text>

      <text x="340" y="296" textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="12.5">{axisX} →</text>
      <text x="0" y="0" transform="translate(40 145) rotate(-90)" textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="12.5">{axisY}</text>
    </svg>
  );
}