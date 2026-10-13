// src/components/figures/Figures.tsx
//
// Hand-built SVG figures. Deliberately not chart-library output.
//
// The rules that keep these from looking generic:
//   · no boxed axes, no vertical gridlines, no tick marks, no legend box
//   · curves are beziers, never polylines
//   · labels sit inside the drawing next to what they describe, not in a key
//   · one accent colour carries meaning; everything else is grey
//   · the drawing is mostly empty space
//
// Each figure animates once on mount with a stroke draw. No JS, no scroll
// listener — CSS keyframes only, and disabled under reduced motion.
import type { ReactNode } from "react";

// Exported so other figure sets (components/blog) share the same frame and
// the same four colours, which the dark theme recolours by value.
export const INK = "#0b0b12";
export const VIOLET = "#4436e8";
export const SKY = "#2aa7ff";
export const MUTE = "#c9c9d4";

export function Frame({
  children,
  caption,
  viewBox,
  tone = "paper",
}: {
  children: ReactNode;
  caption?: string;
  viewBox: string;
  tone?: "paper" | "ink";
}) {
  // On phones a 900-unit-wide figure scaled to 350px makes its labels about
  // 5px tall. Below `sm` the figure keeps a readable minimum width and the
  // frame scrolls sideways instead; from `sm` up it simply fits the column.
  return (
    <figure className="mt-12">
      <div
        className={
          tone === "ink"
            ? "overflow-hidden rounded-[26px] bg-[#06060a]"
            : "" /* transparent: the figure sits on the page, not in a card */
        }
      >
        <div
          className={`shv-rail-x overflow-x-auto overscroll-x-contain ${
            tone === "ink" ? "p-6 sm:p-10" : "fig-paper py-2"
          }`}
        >
          <svg
            viewBox={viewBox}
            className="w-full min-w-[600px] sm:min-w-0"
            role="img"
            style={{ overflow: "visible" }}
          >
            {children}
          </svg>
        </div>
      </div>
      <p className="mt-3 text-[13px] text-neutral-400 sm:hidden" aria-hidden>
        Swipe to see the full figure
      </p>
      {caption && (
        <figcaption className="mt-3.5 text-[14px] text-neutral-400">{caption}</figcaption>
      )}
    </figure>
  );
}

/* ==========================================================================
   TRANSFER CURVE — Omega's primary claim.
   Two lines: a flat frozen-weight profile and a rising one. The whole point
   of the figure is the widening gap, so the gap is what gets shaded.
   ========================================================================== */

export function TransferCurveFigure() {
  // rising curve, monotone, easing off at the top
  const rise = "M 90 372 C 250 366, 330 320, 430 268 S 640 172, 850 122";
  // genuinely flat, with only a slight drift. The earlier version used S-curve
  // control points and developed a visible bump, which undermined the one
  // thing this line exists to show.
  const flat = "M 90 370 C 340 369, 600 370, 850 369";
  // closed area between the two curves; the right edge is dissolved by a mask
  // rather than cut off square.
  const gap =
    "M 90 372 C 250 366, 330 320, 430 268 S 640 172, 850 122 L 850 369 C 600 370, 340 369, 90 370 Z";

  return (
    <Frame
      viewBox="0 0 900 460"
      caption="Schematic. Axis values are not to scale. The shape of the difference is the claim, not its magnitude."
    >
      <title>Predicted transfer curve: action efficiency against environments played</title>
      <defs>
        <linearGradient id="tc-line" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor={VIOLET} />
          <stop offset="100%" stopColor={SKY} />
        </linearGradient>
        <linearGradient id="tc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={VIOLET} stopOpacity="0.13" />
          <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
        </linearGradient>
        {/* dissolves the right-hand edge of the shaded area so it does not
            terminate in a vertical wall */}
        <linearGradient id="tc-mask" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="78%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </linearGradient>
        <mask id="tc-soft">
          <rect x="0" y="0" width="900" height="460" fill="url(#tc-mask)" />
        </mask>
      </defs>

      {/* horizontal rules only — no box, no vertical grid, no ticks */}
      {[190, 265, 340].map((y) => (
        <line key={y} x1="90" y1={y} x2="870" y2={y} stroke={INK} strokeOpacity="0.055" />
      ))}

      {/* the gap is the finding */}
      <path d={gap} fill="url(#tc-fill)" mask="url(#tc-soft)" />

      {/* frozen-weight baseline */}
      <path
        className="fig-draw fig-draw-2"
        pathLength={1}
        d={flat}
        fill="none"
        stroke={MUTE}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text x="850" y="396" textAnchor="end" fill={INK} fillOpacity="0.42" fontSize="15">
        Frozen-weight systems
      </text>

      {/* predicted profile */}
      <path
        className="fig-draw"
        pathLength={1}
        d={rise}
        fill="none"
        stroke="url(#tc-line)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="850" cy="122" r="17" fill={SKY} fillOpacity="0.15" />
      <circle cx="850" cy="122" r="5.5" fill={SKY} />
      <text x="838" y="86" textAnchor="end" fill={INK} fontSize="16" fontWeight="500">
        Eunoia Omega, predicted
      </text>

      {/* axes as single hairlines, unlabelled at the origin */}
      <line x1="90" y1="412" x2="870" y2="412" stroke={INK} strokeOpacity="0.12" />
      <text x="90" y="440" fill={INK} fillOpacity="0.4" fontSize="14">
        Environments played
      </text>
      <text
        x="-250"
        y="70"
        transform="rotate(-90)"
        fill={INK}
        fillOpacity="0.4"
        fontSize="14"
      >
        Action efficiency
      </text>
    </Frame>
  );
}

/* ==========================================================================
   GOAL TREE — the 4b-mini control loop.
   A hierarchy with one active branch, and the mutation edge drawn as the
   thing that makes it a loop rather than a tree.
   ========================================================================== */

export function GoalTreeFigure() {
  // Layout note: the right third of the canvas is kept empty so the feedback
  // edge has a lane of its own. The first version routed it back across the
  // step row and struck a label — a diagram that collides with its own text
  // is worse than no diagram.
  const node = (
    x: number,
    y: number,
    w: number,
    label: string,
    state: "root" | "done" | "active" | "idle"
  ) => {
    const fill = state === "root" ? INK : state === "active" ? VIOLET : "#ffffff";
    const text = state === "root" || state === "active" ? "#ffffff" : INK;
    return (
      <g key={label + x} opacity={state === "idle" ? 0.5 : 1}>
        {state === "active" && (
          <rect x={x - 7} y={y - 7} width={w + 14} height={58} rx={29} fill={VIOLET} fillOpacity="0.1" />
        )}
        <rect
          x={x}
          y={y}
          width={w}
          height={44}
          rx={22}
          fill={fill}
          stroke={state === "done" || state === "idle" ? INK : "none"}
          strokeOpacity="0.13"
        />
        <text x={x + w / 2} y={y + 27} textAnchor="middle" fill={text} fontSize="15" fontWeight="500">
          {label}
        </text>
      </g>
    );
  };

  const caption = (x: number, label: string, accent = false) => (
    <text
      x={x}
      y={272}
      textAnchor="middle"
      fill={accent ? VIOLET : INK}
      fillOpacity={accent ? 1 : 0.38}
      fontSize="14"
      fontWeight={accent ? 500 : 400}
    >
      {label}
    </text>
  );

  return (
    <Frame
      viewBox="0 0 920 430"
      caption="A goal that keeps failing is restructured rather than retried. That edge is what makes this a loop and not a tree."
    >
      <title>Goal hierarchy with an adaptive mutation edge</title>
      <defs>
        <marker id="gt-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0.5 L7 4 L0 7.5 z" fill={VIOLET} />
        </marker>
      </defs>

      {/* branches: smooth curves, never elbows */}
      <g fill="none" stroke={INK} strokeOpacity="0.15" strokeWidth="1.6">
        <path d="M 400 104 C 400 152, 165 152, 165 200" />
        <path d="M 400 104 C 400 156, 400 156, 400 200" />
        <path d="M 400 104 C 400 152, 785 152, 785 200" />
        <path d="M 400 244 C 400 288, 315 284, 315 320" />
        <path d="M 400 244 C 400 288, 485 284, 485 320" />
      </g>

      {node(300, 60, 200, "Goal", "root")}
      {node(80, 200, 170, "Sub-goal", "done")}
      {node(315, 200, 170, "Sub-goal", "active")}
      {node(700, 200, 170, "Sub-goal", "idle")}
      {node(240, 320, 150, "Step", "idle")}
      {node(410, 320, 150, "Step", "idle")}

      {caption(165, "satisfied")}
      {caption(400, "active", true)}
      {caption(785, "not started")}

      {/* the feedback edge — its own lane, clear of every label */}
      <path
        className="fig-fade"
        d="M 566 342 C 626 348, 656 318, 652 282 C 648 244, 578 226, 506 222"
        fill="none"
        stroke={VIOLET}
        strokeWidth="2.2"
        strokeDasharray="6 7"
        strokeLinecap="round"
        markerEnd="url(#gt-head)"
      />
      <text x="600" y="386" fill={VIOLET} fontSize="15" fontWeight="500">
        restructure
      </text>
      <text x="600" y="408" fill={INK} fillOpacity="0.38" fontSize="14">
        on repeated failure
      </text>
    </Frame>
  );
}

/* ==========================================================================
   CONVERGENCE — three programmes into one objective, for /eunoia.
   Drawn on black so it reads as a sibling of the homepage sequence.
   ========================================================================== */

export function ConvergenceFigure() {
  // Labels sit in their own column on the left, vertically paired with the
  // line they name. The earlier version floated them above the curve starts,
  // which put Omega's label between two lines and made it ambiguous.
  const streams = [
    { y: 96, d: "M 250 96 C 430 96, 520 200, 700 232", label: "Omega", note: "Abstract reasoning" },
    { y: 232, d: "M 250 232 C 430 232, 520 232, 700 232", label: "Sigma", note: "World model" },
    { y: 368, d: "M 250 368 C 430 368, 520 264, 700 232", label: "Zeta", note: "Internal state" },
  ];

  return (
    <Frame
      viewBox="0 0 920 470"
      tone="ink"
      caption="Three programmes today, each able to fail without taking the others with it. The list is not closed."
    >
      <title>Research programmes converging on one objective</title>
      <defs>
        <linearGradient id="cv-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.2" />
          <stop offset="70%" stopColor="#9b8cff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="cv-line-faint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#9b8cff" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="cv-core">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#9b8cff" />
          <stop offset="70%" stopColor={VIOLET} stopOpacity="0.45" />
          <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>

      {streams.map((s, i) => (
        <g key={s.label}>
          <path
            className={`fig-draw fig-draw-${i + 1}`}
            pathLength={1}
            d={s.d}
            fill="none"
            stroke="url(#cv-line)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text x="60" y={s.y - 4} fill="#ffffff" fontSize="17" fontWeight="500">
            {s.label}
          </text>
          <text x="60" y={s.y + 20} fill="#ffffff" fillOpacity="0.4" fontSize="14">
            {s.note}
          </text>
        </g>
      ))}

      {/* the list is open — more programmes will join, and the figure says so */}
      <g className="fig-fade">
        <path
          d="M 250 424 C 430 424, 540 300, 690 244"
          fill="none"
          stroke="url(#cv-line-faint)"
          strokeWidth="2"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <text x="60" y="420" fill="#ffffff" fillOpacity="0.42" fontSize="16">
          and what follows
        </text>
        <text x="60" y="442" fill="#ffffff" fillOpacity="0.25" fontSize="14">
          the list is not closed
        </text>
      </g>

      <circle cx="700" cy="232" r="132" fill="url(#cv-core)" opacity="0.55" />
      <circle cx="700" cy="232" r="7" fill="#ffffff" />
      <text x="758" y="226" fill="#ffffff" fontSize="19" fontWeight="500">
        Eunoia
      </text>
      <text x="758" y="250" fill="#ffffff" fillOpacity="0.45" fontSize="14">
        the objective
      </text>
    </Frame>
  );
}

/* ==========================================================================
   BUOYANCY — the wooden log and the iron bracelet.
   Two scenes across one waterline. Left: dense ring on something too thin to
   displace, below the line. Right: same ring, same weight, riding the line.
   The ring is identical in both — that is the entire argument.
   ========================================================================== */

export function BuoyancyFigure() {
  const WATER = 224;

  const ring = (cx: number, cy: number, rx: number, ry: number, o = 1) => (
    <g opacity={o}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={VIOLET} strokeWidth="9" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
    </g>
  );

  return (
    <Frame
      viewBox="0 0 920 430"
      caption="The bracelet is the same weight in both scenes. Only what it is attached to changes."
    >
      <title>An iron bracelet on a toothpick and on a log</title>
      <defs>
        <linearGradient id="bo-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKY} stopOpacity="0.1" />
          <stop offset="100%" stopColor={SKY} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bo-log" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8d8e2" />
          <stop offset="100%" stopColor="#b9b9c8" />
        </linearGradient>
      </defs>

      {/* water */}
      <rect x="0" y={WATER} width="920" height={430 - WATER} fill="url(#bo-water)" />
      <line x1="0" y1={WATER} x2="920" y2={WATER} stroke={SKY} strokeOpacity="0.4" strokeWidth="1.5" />

      {/* ---------- left: too thin to displace ---------- */}
      <g>
        {/* the toothpick, tilted and sinking */}
        <g transform="rotate(14 230 300)">
          <rect x="150" y="294" width="160" height="10" rx="5" fill="#c4c4d0" />
        </g>
        {ring(232, 306, 30, 30)}
        {/* trail of where it was */}
        {[268, 250, 238].map((y, i) => (
          <ellipse
            key={y}
            cx={232}
            cy={y}
            rx={30 - i * 3}
            ry={30 - i * 3}
            fill="none"
            stroke={VIOLET}
            strokeOpacity={0.1 - i * 0.03}
            strokeWidth="9"
          />
        ))}
        <text x="232" y="190" textAnchor="middle" fill={INK} fontSize="17" fontWeight="500">
          One model, made larger
        </text>
        <text x="232" y="214" textAnchor="middle" fill={INK} fillOpacity="0.4" fontSize="14">
          not enough displacement, at any size
        </text>
      </g>

      {/* ---------- right: displaces enough ---------- */}
      <g>
        <rect x="560" y={WATER - 34} width="300" height="76" rx="38" fill="url(#bo-log)" />
        {/* the part below the line reads as submerged */}
        <path
          d={`M 560 ${WATER} h 300 v 4 a 38 38 0 0 1 -38 38 h -224 a 38 38 0 0 1 -38 -38 z`}
          fill={INK}
          fillOpacity="0.06"
        />
        {ring(710, WATER + 4, 30, 46)}
        <text x="710" y="146" textAnchor="middle" fill={INK} fontSize="17" fontWeight="500">
          Several kinds of system together
        </text>
        <text x="710" y="170" textAnchor="middle" fill={INK} fillOpacity="0.4" fontSize="14">
          enough displacement to carry it
        </text>
      </g>

      <text x="60" y="404" fill={VIOLET} fontSize="15" fontWeight="500">
        the bracelet
      </text>
      <text x="60" y="426" fill={INK} fillOpacity="0.4" fontSize="14">
        generality: dense, and sinks alone
      </text>
    </Frame>
  );
}
