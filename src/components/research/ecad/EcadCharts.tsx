"use client";
// src/components/research/ecad/EcadCharts.tsx
//
// Native charts for /research/ecad, drawn from the simulation results in
// content/ecadData.ts. Each chart renders at the real pixel width of its
// container, so type stays at 12px on every screen. Colours come from the
// --ec* tokens in globals.css (light) and theme.css (dark), validated for
// colour-vision deficiency against both surfaces.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ECAD_DATA as D } from "../../../content/ecadData";

/* ------------------------------------------------------------ tokens */
const C1 = "var(--ec1)"; // v1.1, L2, the result
const C2 = "var(--ec2)"; // comparison, L1
const C0 = "var(--ec0)"; // baseline, neutral
const RING = "var(--ec-surface)";

const T1 = "fill-[var(--ink)]";
const T2 = "fill-[var(--ink-2)]";
const T3 = "fill-[var(--ink-3)]";

/* ------------------------------------------------------------ scales */
const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
const lg = (d0: number, d1: number, r0: number, r1: number) => {
  const a = Math.log(d0), b = Math.log(d1);
  return (v: number) => r0 + ((Math.log(v) - a) / (b - a)) * (r1 - r0);
};
const pct = (v: number, d = 1) => `${(v * 100).toFixed(d)}%`;

/* ------------------------------------------------------------ plot shell */
type Tip = { x: number; y: number; lines: string[] } | null;

/** Measures its width, renders the SVG at that width, and shows a tooltip for
 *  any element carrying data-tip ("line one|line two"). */
function Plot({
  height,
  label,
  minWidth = 0,
  children,
}: {
  height: number;
  label: string;
  minWidth?: number;
  children: (w: number) => ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [tip, setTip] = useState<Tip>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = Math.max(w, minWidth);

  const move = (e: React.PointerEvent) => {
    const t = (e.target as Element).closest("[data-tip]");
    const box = inner.current?.getBoundingClientRect();
    if (!t || !box) return setTip(null);
    const b = t.getBoundingClientRect();
    const x = Math.min(Math.max(b.left + b.width / 2 - box.left, 70), width - 70);
    setTip({ x, y: b.top - box.top, lines: (t.getAttribute("data-tip") || "").split("|") });
  };

  return (
    <div ref={outer} className={minWidth ? "overflow-x-auto" : ""}>
      <div
        ref={inner}
        className="relative"
        style={{ width: width || "100%", height }}
        onPointerMove={move}
        onPointerLeave={() => setTip(null)}
      >
        {w > 0 && (
          <svg width={width} height={height} role="img" aria-label={label} className="block overflow-visible text-[12px]">
            {children(width)}
          </svg>
        )}
        {tip && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[10px] px-3 py-2 text-[12.5px] leading-[1.45] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]"
            style={{ left: tip.x, top: tip.y - 10, background: "var(--ink)", color: "var(--paper)" }}
          >
            <div className="font-medium">{tip.lines[0]}</div>
            {tip.lines.slice(1).map((l) => (
              <div key={l} className="opacity-75">{l}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ pieces */
function YGrid({ ticks, y, x0, x1, fmt }: { ticks: number[]; y: (v: number) => number; x0: number; x1: number; fmt: (v: number) => string }) {
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x0} x2={x1} y1={y(t)} y2={y(t)} className="stroke-[var(--line)]" />
          <text x={x0 - 8} y={y(t)} dy="0.32em" textAnchor="end" className={T3}>{fmt(t)}</text>
        </g>
      ))}
    </g>
  );
}

function XTicks({ ticks, x, y0, fmt }: { ticks: number[]; x: (v: number) => number; y0: number; fmt: (v: number) => string }) {
  return (
    <g>
      {ticks.map((t) => (
        <text key={t} x={x(t)} y={y0 + 18} textAnchor="middle" className={T3}>{fmt(t)}</text>
      ))}
    </g>
  );
}

function AxisTitle({ x, y, children, anchor = "middle" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} textAnchor={anchor} className={T3}>{children}</text>;
}

/** Line with 8px markers ringed in the surface colour, and generous hit areas. */
function Series({
  pts,
  color,
  dashed,
  tips,
}: {
  pts: ([number, number] | null)[];
  color: string;
  dashed?: boolean;
  tips: (string | null)[];
}) {
  const segs: [number, number][][] = [[]];
  pts.forEach((p) => (p ? segs[segs.length - 1].push(p) : segs.push([])));
  return (
    <g>
      {segs.filter((s) => s.length > 1).map((s, i) => (
        <polyline key={i} points={s.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={2}
          strokeDasharray={dashed ? "5 4" : undefined} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {pts.map((p, i) =>
        p ? (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r={4} fill={color} stroke={RING} strokeWidth={2} />
            {tips[i] && <circle cx={p[0]} cy={p[1]} r={13} fill="transparent" data-tip={tips[i]!} />}
          </g>
        ) : null,
      )}
    </g>
  );
}

/** Bar rising from the baseline, 4px rounded at the data end only. */
function VBar({ x, w, y0, y1, color, tip }: { x: number; w: number; y0: number; y1: number; color: string; tip: string }) {
  const h = Math.max(y0 - y1, 1.5);
  const r = Math.min(4, h / 2, w / 2);
  const top = y0 - h;
  const d = `M${x},${y0} V${top + r} Q${x},${top} ${x + r},${top} H${x + w - r} Q${x + w},${top} ${x + w},${top + r} V${y0} Z`;
  return (
    <g>
      <path d={d} fill={color} />
      <rect x={x - 3} y={Math.min(top, y0 - 24)} width={w + 6} height={Math.max(h, 24)} fill="transparent" data-tip={tip} />
    </g>
  );
}

function HBar({ x0, x1, y, h, color, tip }: { x0: number; x1: number; y: number; h: number; color: string; tip: string }) {
  const w = Math.max(x1 - x0, 1.5);
  const r = Math.min(4, h / 2, w / 2);
  const right = x0 + w;
  const d = `M${x0},${y} H${right - r} Q${right},${y} ${right},${y + r} V${y + h - r} Q${right},${y + h} ${right - r},${y + h} H${x0} Z`;
  return (
    <g>
      <path d={d} fill={color} />
      <rect x={x0} y={y - 8} width={Math.max(w, 40)} height={h + 16} fill="transparent" data-tip={tip} />
    </g>
  );
}

/* ================================================== 1. false discovery rate */
const CFG = ["v1.0-ideal", "v1.0-real", "v1.1"] as const;
const CFG_NAME: Record<(typeof CFG)[number], string> = {
  "v1.0-ideal": "v1.0, artifact-free reference",
  "v1.0-real": "v1.0, realistic reference",
  "v1.1": "v1.1",
};
const CFG_COLOR = { "v1.0-ideal": C2, "v1.0-real": C0, "v1.1": C1 };
const QS = [0.05, 0.1, 0.2];

export function FdrPanel({ level }: { level: "L1" | "L2" }) {
  const title = level === "L1" ? "L1, unusual in at least one group" : "L2, unusual in at least two groups";
  return (
    <div>
      <p className="mb-3 text-[14px] font-medium">{title}</p>
      <Plot height={250} label={`Observed against target false discovery rate, ${title}`}>
        {(w) => {
          const m = { l: 40, r: 14, t: 10, b: 44 };
          const x = lin(0, 0.25, m.l, w - m.r);
          const y = lin(0, 0.7, 250 - m.b, m.t);
          return (
            <>
              <YGrid ticks={[0, 0.2, 0.4, 0.6]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => `${v * 100}%`} />
              <XTicks ticks={QS} x={x} y0={250 - m.b} fmt={(v) => `${v * 100}%`} />
              <AxisTitle x={(m.l + w - m.r) / 2} y={250 - 4}>Target false discovery rate</AxisTitle>
              <line x1={x(0)} y1={y(0)} x2={x(0.25)} y2={y(0.25)} className="stroke-[var(--ink-3)]" strokeDasharray="3 4" />
              <text x={x(0.25)} y={y(0.25) - 8} textAnchor="end" className={T3}>target</text>
              {CFG.map((c) => (
                <Series
                  key={c}
                  color={CFG_COLOR[c]}
                  dashed={c === "v1.0-real"}
                  pts={QS.map((q, i) => [x(q), y(D.fdr[level][c][i])])}
                  tips={QS.map((q, i) => `${CFG_NAME[c]}|Target ${q * 100}%, observed ${pct(D.fdr[level][c][i])}`)}
                />
              ))}
            </>
          );
        }}
      </Plot>
    </div>
  );
}

export const FDR_TABLE = {
  head: ["Configuration", "Level", "q = 5%", "q = 10%", "q = 20%"],
  rows: (["L1", "L2"] as const).flatMap((lvl) => CFG.map((c) => [CFG_NAME[c], lvl, ...D.fdr[lvl][c].map((v) => pct(v))])),
};
export const FDR_LEGEND = CFG.map((c) => ({ label: CFG_NAME[c], color: CFG_COLOR[c], dashed: c === "v1.0-real" }));

/* ================================================== 2. artifacts */
export function ArtifactsChart() {
  const H = 270;
  return (
    <Plot height={H} label="Share of single-group artifacts reaching L1 and L2">
      {(w) => {
        const m = { l: 40, r: 8, t: 22, b: 52 };
        const y = lin(0, 12, H - m.b, m.t);
        const gw = (w - m.l - m.r) / 3;
        const bw = Math.min(44, gw * 0.26);
        return (
          <>
            <YGrid ticks={[0, 4, 8, 12]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => `${v}%`} />
            {CFG.map((c, i) => {
              const cx = m.l + gw * i + gw / 2;
              const v = D.artifacts[c];
              const short = gw < 150;
              const name = c === "v1.1" ? ["v1.1", ""] : ["v1.0", c === "v1.0-ideal" ? (short ? "artifact-free" : "artifact-free reference") : (short ? "realistic" : "realistic reference")];
              return (
                <g key={c}>
                  {(["L1", "L2"] as const).map((lvl, k) => {
                    const bx = cx + (k === 0 ? -bw - 1 : 1);
                    const val = v[lvl];
                    const lab = val >= 0.1 ? `${val.toFixed(1)}%` : `${val.toFixed(2)}%`;
                    return (
                      <g key={lvl}>
                        <VBar x={bx} w={bw} y0={y(0)} y1={y(val)} color={lvl === "L1" ? C2 : C1}
                          tip={`${CFG_NAME[c]}, ${lvl}|${lab} of single-group artifacts pass`} />
                        <text x={bx + bw / 2} y={y(val) - 7} textAnchor="middle" className={T2}>{lab}</text>
                      </g>
                    );
                  })}
                  <text x={cx} y={H - m.b + 20} textAnchor="middle" className={T2}>{name[0]}</text>
                  <text x={cx} y={H - m.b + 36} textAnchor="middle" className={T3}>{name[1]}</text>
                </g>
              );
            })}
          </>
        );
      }}
    </Plot>
  );
}

export const ARTIFACTS_TABLE = {
  head: ["Configuration", "Reach L1", "Reach L2"],
  rows: CFG.map((c) => [CFG_NAME[c], `${D.artifacts[c].L1}%`, `${D.artifacts[c].L2}%`]),
};

/* ================================================== 3. recall by brightness */
const CLS = ["ring", "lens", "merger", "novel"] as const;
const CLS_SHORT = { ring: "Ring", lens: "Lens", merger: "Merger", novel: "New" };
const CLS_NAME = { ring: "Ring galaxy", lens: "Strong lens", merger: "Merger", novel: "Out-of-library" };

export function PowerPanel({ cls }: { cls: (typeof CLS)[number] }) {
  const H = 220;
  return (
    <div>
      <p className="mb-3 text-[14px] font-medium">{CLS_NAME[cls]}</p>
      <Plot height={H} label={`Recall against signal-to-noise, ${CLS_NAME[cls]}`}>
        {(w) => {
          const m = { l: 36, r: 10, t: 8, b: 42 };
          const x = lg(15, 1000, m.l, w - m.r);
          const y = lin(0, 1, H - m.b, m.t);
          const snr = D.power.snr as readonly number[];
          return (
            <>
              <YGrid ticks={[0, 0.5, 1]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => v.toFixed(1)} />
              <XTicks ticks={[20, 100, 500]} x={x} y0={H - m.b} fmt={(v) => `${v}`} />
              <AxisTitle x={(m.l + w - m.r) / 2} y={H - 4}>Signal-to-noise, deep visit</AxisTitle>
              {(["L1", "L2"] as const).map((lvl) => {
                const vals = D.power.classes[cls][lvl] as readonly (number | null)[];
                return (
                  <Series
                    key={lvl}
                    color={lvl === "L1" ? C2 : C1}
                    pts={vals.map((v, i) => (v === null ? null : [x(snr[i]), y(v)]))}
                    tips={vals.map((v, i) => (v === null ? null : `${CLS_NAME[cls]}, ${lvl}|S/N about ${Math.round(snr[i])}, recall ${v.toFixed(2)}`))}
                  />
                );
              })}
            </>
          );
        }}
      </Plot>
    </div>
  );
}

export const POWER_TABLE = {
  head: ["S/N (bin centre)", ...CLS.flatMap((c) => [`${CLS_NAME[c]} L1`, `${CLS_NAME[c]} L2`])],
  rows: (D.power.snr as readonly number[]).map((s, i) => [
    `${Math.round(s)}`,
    ...CLS.flatMap((c) => (["L1", "L2"] as const).map((l) => {
      const v = (D.power.classes[c][l] as readonly (number | null)[])[i];
      return v === null ? "n/a" : v.toFixed(2);
    })),
  ]),
};

/* ================================================== 4. condition shift */
// Tail rates of deep-exposure null p-values, from Section 5 of the paper.
const SHIFT = [
  { tail: "p below 0.001", nominal: 0.1, pooled: 0.28, stratified: 0.08 },
  { tail: "p below 0.01", nominal: 1, pooled: 2.1, stratified: 0.93 },
];

export function ShiftChart() {
  const H = 260;
  return (
    <Plot height={H} label="Null p-value tail rates relative to nominal, pooled against stratified reference">
      {(w) => {
        const m = { l: 40, r: 8, t: 22, b: 40 };
        const y = lin(0, 3, H - m.b, m.t);
        const gw = (w - m.l - m.r) / 2;
        const bw = Math.min(52, gw * 0.24);
        return (
          <>
            <YGrid ticks={[0, 1, 2, 3]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => `${v}×`} />
            <line x1={m.l} x2={w - m.r} y1={y(1)} y2={y(1)} className="stroke-[var(--ink-3)]" strokeDasharray="3 4" />
            {SHIFT.map((s, i) => {
              const cx = m.l + gw * i + gw / 2;
              return (
                <g key={s.tail}>
                  {(["pooled", "stratified"] as const).map((k, j) => {
                    const r = s[k] / s.nominal;
                    const bx = cx + (j === 0 ? -bw - 1 : 1);
                    return (
                      <g key={k}>
                        <VBar x={bx} w={bw} y0={y(0)} y1={y(r)} color={k === "pooled" ? C0 : C1}
                          tip={`${k === "pooled" ? "Pooled" : "Stratified"} reference|${s[k]}% with ${s.tail} (nominal ${s.nominal}%)`} />
                        <text x={bx + bw / 2} y={y(r) - 7} textAnchor="middle" className={T2}>{`${r.toFixed(r < 1 ? 2 : 1)}×`}</text>
                      </g>
                    );
                  })}
                  <text x={cx} y={H - m.b + 20} textAnchor="middle" className={T2}>{s.tail}</text>
                </g>
              );
            })}
          </>
        );
      }}
    </Plot>
  );
}

export const SHIFT_TABLE = {
  head: ["Tail", "Nominal", "Pooled reference", "Stratified reference"],
  rows: SHIFT.map((s) => [s.tail, `${s.nominal}%`, `${s.pooled}%`, `${s.stratified}%`]),
};

/* ================================================== 5. resolution */
export function ResolutionChart() {
  const caps = D.resolution.caps as readonly number[];
  const pis = D.resolution.pi as readonly number[];
  const rec = D.resolution.recall as readonly (readonly number[])[];
  const rowH = 46;
  const H = rowH * pis.length + 70;
  return (
    <Plot height={H} minWidth={620} label="L2 recall by reference size and anomaly prevalence, with the predicted floor">
      {(w) => {
        const m = { l: 64, r: 4, t: 26, b: 44 };
        const cw = (w - m.l - m.r) / caps.length;
        const rows = [...pis.keys()].reverse(); // highest prevalence on top
        const colPos = (n: number) => {
          // fractional column centre for a reference size, log-interpolated
          const L = caps.map((c) => Math.log(c));
          const v = Math.log(n);
          if (v <= L[0]) return m.l + cw * (0.5 - (L[0] - v) / (L[1] - L[0]));
          for (let i = 0; i < L.length - 1; i++)
            if (v <= L[i + 1]) return m.l + cw * (i + 0.5 + (v - L[i]) / (L[i + 1] - L[i]));
          return w - m.r;
        };
        const floor = rows.map((ri) => colPos(2 / (0.1 * pis[ri]) - 1));
        return (
          <>
            {rows.map((ri, r) => (
              <g key={ri}>
                <text x={m.l - 10} y={m.t + r * rowH + rowH / 2} dy="0.32em" textAnchor="end" className={T2}>{`${(pis[ri] * 100).toFixed(1)}%`}</text>
                {caps.map((c, j) => {
                  const v = rec[ri][j];
                  const share = Math.round(Math.min(v / 0.32, 1) * 100);
                  const cx = m.l + j * cw;
                  const cy = m.t + r * rowH;
                  return (
                    <g key={c}>
                      <rect x={cx + 1} y={cy + 1} width={cw - 2} height={rowH - 2} rx={6}
                        style={{ fill: v > 0 ? `color-mix(in oklab, var(--ec1) ${Math.max(share, 8)}%, var(--ec-cell))` : "var(--ec-cell)" }}
                        data-tip={`Prevalence ${(pis[ri] * 100).toFixed(1)}%, ${c.toLocaleString("en-US")} views|L2 recall ${v.toFixed(2)}`} />
                      <text x={cx + cw / 2} y={cy + rowH / 2} dy="0.32em" textAnchor="middle"
                        className={v > 0.15 ? "fill-white" : v > 0 ? T1 : T3} style={{ pointerEvents: "none" }}>
                        {v > 0 ? v.toFixed(2) : "0"}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}
            <polyline
              points={floor.flatMap((fx, r) => [`${fx},${m.t + r * rowH + 3}`, `${fx},${m.t + (r + 1) * rowH - 3}`]).join(" ")}
              fill="none" className="stroke-[var(--ink)]" strokeWidth={1.5} strokeDasharray="4 3" style={{ pointerEvents: "none" }} />
            <text x={floor[0] + 6} y={m.t - 9} className={T1}>predicted floor, κ/(qπ)</text>
            {caps.map((c, j) => (
              <text key={c} x={m.l + j * cw + cw / 2} y={H - m.b + 20} textAnchor="middle" className={T3}>{c.toLocaleString("en-US")}</text>
            ))}
            <AxisTitle x={m.l + (w - m.l - m.r) / 2} y={H - 4}>Reference views per stratum</AxisTitle>
            <text x={4} y={m.t - 9} className={T3}>Prevalence</text>
          </>
        );
      }}
    </Plot>
  );
}

export const RESOLUTION_TABLE = {
  head: ["Prevalence", ...(D.resolution.caps as readonly number[]).map((c) => c.toLocaleString("en-US"))],
  rows: (D.resolution.pi as readonly number[]).map((p, i) => [`${(p * 100).toFixed(1)}%`, ...(D.resolution.recall[i] as readonly number[]).map((v) => v.toFixed(2))]),
};

/* ================================================== 6. reference population */
const REF_NAMES = ["Artifact-free reference", "Realistic reference, no gating", "Realistic reference, with gating", "Gating, Bonferroni within groups"];
const REF_COLORS = [C0, C0, C1, C1];

/** Labelled rows of horizontal bars: label above, bar below, value at the end. */
function RowBars({ items, max, fmt, label }: { items: { name: string; v: number; color: string; tip: string }[]; max: number; fmt: (v: number) => string; label: string }) {
  const rowH = 50;
  const H = items.length * rowH + 8;
  return (
    <Plot height={H} label={label}>
      {(w) => {
        const x = lin(0, max, 0, w - 56);
        return items.map((it, i) => {
          const top = i * rowH;
          return (
            <g key={it.name}>
              <text x={0} y={top + 14} className={T2}>{it.name}</text>
              <rect x={0} y={top + 24} width={w - 56} height={14} rx={4} className="fill-[var(--ec-track)]" />
              <HBar x0={0} x1={x(it.v)} y={top + 24} h={14} color={it.color} tip={it.tip} />
              <text x={x(it.v) + 8} y={top + 31} dy="0.32em" className={T1}>{fmt(it.v)}</text>
            </g>
          );
        });
      }}
    </Plot>
  );
}

export function ReferenceChart() {
  return (
    <RowBars
      label="L2 recall for four reference populations"
      max={0.24}
      fmt={(v) => v.toFixed(3)}
      items={(D.reference as readonly number[]).map((v, i) => ({ name: REF_NAMES[i], v, color: REF_COLORS[i], tip: `${REF_NAMES[i]}|L2 recall ${v.toFixed(3)} at q = 10%` }))}
    />
  );
}

export function ContaminationChart() {
  const H = 250;
  const bound = (0.1 * 300) / 10300 / 2;
  const pts = D.contamination as readonly (readonly number[])[];
  const pos = (e: number) => (e === 0 ? 3e-5 : e);
  const name = (e: number) => (e === 0 ? "none" : `${+(e * 100).toPrecision(2)}%`);
  return (
    <Plot height={H} label="L2 recall as anomalies contaminate the reference population">
      {(w) => {
        const m = { l: 40, r: 14, t: 26, b: 44 };
        const x = lg(2e-5, 1.5e-2, m.l, w - m.r);
        const y = lin(0, 0.21, H - m.b, m.t);
        return (
          <>
            <YGrid ticks={[0, 0.1, 0.2]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => v.toFixed(1)} />
            {[3e-5, 1e-4, 1e-3, 1e-2].map((t) => (
              <text key={t} x={x(t)} y={H - m.b + 18} textAnchor="middle" className={T3}>{t === 3e-5 ? "None" : t === 1e-4 ? "0.01%" : t === 1e-3 ? "0.1%" : "1%"}</text>
            ))}
            <AxisTitle x={(m.l + w - m.r) / 2} y={H - 4}>Anomalies in the reference population</AxisTitle>
            <line x1={x(bound)} x2={x(bound)} y1={m.t - 4} y2={H - m.b} className="stroke-[var(--ink)]" strokeWidth={1.5} strokeDasharray="4 3" />
            <text x={x(bound) + 6} y={m.t - 10} className={T1}>qπ/κ</text>
            <Series
              color={C1}
              pts={pts.map(([e, r]) => [x(pos(e)), y(r)])}
              tips={pts.map(([e, r]) => `Contamination ${name(e)}|L2 recall ${r.toFixed(3)}`)}
            />
          </>
        );
      }}
    </Plot>
  );
}

export const REFERENCE_TABLE = {
  head: ["Reference population", "L2 recall at q = 10%"],
  rows: [
    ...(D.reference as readonly number[]).map((v, i) => [REF_NAMES[i], v.toFixed(3)]),
    ...(D.contamination as readonly (readonly number[])[]).map(([e, r]) => [`Anomalies at ${e === 0 ? "0" : `${+(e * 100).toPrecision(2)}%`} of the reference`, r.toFixed(3)]),
  ],
};

/* ================================================== 7. known or unexplained */
export function KnownChart() {
  const H = 260;
  return (
    <Plot height={H} label="Share of each class called unexplained by the class-conditional test">
      {(w) => {
        const m = { l: 40, r: 8, t: 22, b: 40 };
        const y = lin(0, 40, H - m.b, m.t);
        const gw = (w - m.l - m.r) / 4;
        const bw = Math.min(56, gw * 0.42);
        return (
          <>
            <YGrid ticks={[0, 10, 20, 30, 40]} y={y} x0={m.l} x1={w - m.r} fmt={(v) => `${v}%`} />
            <line x1={m.l} x2={w - m.r} y1={y(5)} y2={y(5)} className="stroke-[var(--ink-3)]" strokeDasharray="3 4" />
            {CLS.map((c, i) => {
              const v = D.known[c].v11;
              const cx = m.l + gw * i + gw / 2;
              return (
                <g key={c}>
                  <VBar x={cx - bw / 2} w={bw} y0={y(0)} y1={y(v)} color={c === "novel" ? C1 : C0}
                    tip={`${CLS_NAME[c]}|${v}% called unexplained (v1.0 rule: ${D.known[c].v10}%)`} />
                  <text x={cx} y={y(v) - 7} textAnchor="middle" className={T1}>{`${Math.round(v)}%`}</text>
                  <text x={cx} y={H - m.b + 20} textAnchor="middle" className={T2}>{gw < 100 ? CLS_SHORT[c] : CLS_NAME[c]}</text>
                </g>
              );
            })}
          </>
        );
      }}
    </Plot>
  );
}

export const KNOWN_TABLE = {
  head: ["Class", "v1.0 rule", "v1.1 test"],
  rows: CLS.map((c) => [CLS_NAME[c], `${D.known[c].v10}%`, `${D.known[c].v11}%`]),
};

/* ================================================== 8. purity */
const PURITY_NAME: Record<string, string> = {
  "Isolation forest (one view)": "Isolation forest, one view",
  "LOF (one view)": "Local outlier factor, one view",
  "kNN, best view, no replication": "Same score, best single view",
  "ECAD L1 (v1.1)": "ECAD, L1",
  "ECAD L2 (v1.1)": "ECAD, L2",
};

export function PurityChart() {
  const items = (D.purity as readonly (readonly [string, number])[]).map(([n, v]) => ({
    name: PURITY_NAME[n] ?? n,
    v,
    color: n.startsWith("ECAD") ? C1 : C0,
    tip: `${PURITY_NAME[n] ?? n}|${Math.round(v * 100)} of the top 100 are real anomalies`,
  }));
  return <RowBars label="Share of real anomalies among the 100 top-ranked sources" max={1} fmt={(v) => `${Math.round(v * 100)}%`} items={items} />;
}

export const PURITY_TABLE = {
  head: ["Method", "Real anomalies in the top 100"],
  rows: (D.purity as readonly (readonly [string, number])[]).map(([n, v]) => [PURITY_NAME[n] ?? n, pct(v)]),
};


/* ================================================== figure shell */
type Legend = { label: string; color: string; dashed?: boolean }[];
type Table = { head: string[]; rows: string[][] };

function Key({ items }: { items: Legend }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-neutral-600">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2.5">
          <svg width="22" height="10" aria-hidden className="shrink-0">
            <line x1="1" x2="21" y1="5" y2="5" stroke={it.color} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={it.dashed ? "4 3" : undefined} />
          </svg>
          {it.label}
        </li>
      ))}
    </ul>
  );
}

function Numbers({ table }: { table: Table }) {
  return (
    <details className="group mt-4">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-[13.5px] text-neutral-500 hover:text-neutral-950">
        <span className="transition-transform group-open:rotate-90">›</span> Show the numbers
      </summary>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-black/[0.14]">
              {table.head.map((h) => <th key={h} className="pb-2.5 pr-5 font-medium text-neutral-400">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i} className="border-b border-black/[0.08]">
                {r.map((c, j) => <td key={j} className={`py-2.5 pr-5 tabular-nums ${j === 0 ? "text-neutral-600" : "text-neutral-950"}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function Figure({ title, caption, legend, table, narrow, children }: {
  title: string; caption: string; legend?: Legend; table: Table; narrow?: boolean; children: ReactNode;
}) {
  return (
    <figure className="mt-[clamp(56px,7vw,88px)]">
      <h3 className="max-w-[40ch] text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.025em]">{title}</h3>
      <div className={`ecad-chart mt-6 rounded-[26px] bg-[#f4f4f8] p-[clamp(18px,3vw,36px)] ${narrow ? "max-w-[760px]" : ""}`}>
        {legend && <div className="mb-6"><Key items={legend} /></div>}
        {children}
      </div>
      <figcaption className="mt-4 max-w-[80ch] text-[14.5px] leading-[1.55] text-neutral-500">{caption}</figcaption>
      <Numbers table={table} />
    </figure>
  );
}

type FigText = { title: string; caption: string };
const L12: Legend = [{ label: "L1, one group", color: C2 }, { label: "L2, two groups", color: C1 }];

export function FdrFigure(t: FigText) {
  return (
    <Figure {...t} legend={FDR_LEGEND} table={FDR_TABLE}>
      <div className="grid gap-10 md:grid-cols-2 md:gap-12"><FdrPanel level="L1" /><FdrPanel level="L2" /></div>
    </Figure>
  );
}
export function ArtifactsFigure(t: FigText) {
  return <Figure {...t} narrow legend={L12} table={ARTIFACTS_TABLE}><ArtifactsChart /></Figure>;
}
export function PowerFigure(t: FigText) {
  return (
    <Figure {...t} legend={L12} table={POWER_TABLE}>
      <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">{CLS.map((c) => <PowerPanel key={c} cls={c} />)}</div>
    </Figure>
  );
}
export function ShiftFigure(t: FigText) {
  return (
    <Figure {...t} narrow table={SHIFT_TABLE}
      legend={[{ label: "Pooled reference", color: C0 }, { label: "Stratified by observing conditions", color: C1 }, { label: "Nominal rate", color: "var(--ink-3)", dashed: true }]}>
      <ShiftChart />
    </Figure>
  );
}
export function ResolutionFigure(t: FigText) {
  return (
    <Figure {...t} table={RESOLUTION_TABLE}>
      <ResolutionChart />
      <p className="mt-3 text-[13px] text-neutral-400 md:hidden">Scroll sideways to see every reference size.</p>
    </Figure>
  );
}
export function ReferenceFigure(t: FigText) {
  return (
    <Figure {...t} table={REFERENCE_TABLE}
      legend={[{ label: "No gating", color: C0 }, { label: "Symmetric gating", color: C1 }, { label: "Contamination limit", color: "var(--ink)", dashed: true }]}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div><p className="mb-5 text-[14px] font-medium">Artifacts in the reference, L2 recall</p><ReferenceChart /></div>
        <div><p className="mb-3 text-[14px] font-medium">Anomalies in the reference, L2 recall</p><ContaminationChart /></div>
      </div>
    </Figure>
  );
}
export function KnownFigure(t: FigText) {
  return (
    <Figure {...t} narrow table={KNOWN_TABLE}
      legend={[{ label: "Known classes", color: C0 }, { label: "Built to be new", color: C1 }, { label: "5% target", color: "var(--ink-3)", dashed: true }]}>
      <KnownChart />
    </Figure>
  );
}
export function PurityFigure(t: FigText) {
  return (
    <Figure {...t} narrow table={PURITY_TABLE} legend={[{ label: "Single-view baselines", color: C0 }, { label: "ECAD", color: C1 }]}>
      <PurityChart />
    </Figure>
  );
}
