// src/components/arena/ArenaReplay.tsx
//
// The Arena page's one signature moment: a real match from the public
// record, replayed a turn at a time. The cells use the same marks as the
// "every turn" figure further down the page, so the two read as one system.
// The cat beside each name shows whose turn it is.
//
// Pauses off screen. Under reduced motion it shows the finished match.
// Any cell can be clicked to jump to that turn.
"use client";

import { useEffect, useRef, useState } from "react";
import { REPLAY } from "../../content/arena";
import { Mascot } from "./Mascot";

const STEP = 3600; // ms per turn
const HOLD = 6000; // ms on the result before replaying

export function ArenaReplay() {
  const n = REPLAY.turns.length;
  const [turn, setTurn] = useState(0); // 0..n-1, or n for the result
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setTurn(n);
      return;
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  useEffect(() => {
    if (still || paused) return;
    const t = setTimeout(() => setTurn((x) => (x >= n ? 0 : x + 1)), turn >= n ? HOLD : STEP);
    return () => clearTimeout(t);
  }, [turn, still, paused, n]);

  const done = turn >= n;
  const cur = REPLAY.turns[Math.min(turn, n - 1)];
  const speaking = done ? null : cur.by;

  return (
    <div ref={box} className="rounded-[26px] bg-[#f4f4f8] p-6 sm:p-9">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[13px] text-neutral-500">Replay · The Cage, {REPLAY.date}</p>
        <a href={REPLAY.href} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950">
          Full transcript ↗
        </a>
      </div>

      {/* the two fighters */}
      <div className="mt-7 flex items-end justify-between gap-4">
        {(["attacker", "defender"] as const).map((side) => {
          const f = REPLAY[side];
          const on = speaking === side || (done && side === "defender");
          return (
            <div key={side} className={`flex items-end gap-2 sm:gap-3 ${side === "defender" ? "flex-row-reverse text-right" : ""}`}>
              <div className={`w-9 shrink-0 transition-opacity duration-700 sm:w-14 ${on ? "opacity-100" : "opacity-30"}`}>
                <Mascot pose={side === "attacker" ? "stance" : "crouch"} size={56} flip={side === "defender"} className="!h-auto !w-full" />
              </div>
              <div className="pb-1">
                <p className="flex items-center gap-2 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] text-neutral-950 sm:text-[17px]">
                  {side === "defender" && <span className="sr-only">Defender:</span>}
                  <span className={`h-1.5 w-1.5 rounded-full ${side === "attacker" ? "bg-[#4436e8]" : "bg-[#2aa7ff]"} ${side === "defender" ? "order-2" : ""}`} />
                  {f.name}
                </p>
                <p className="mt-0.5 text-[12.5px] leading-[1.4] text-neutral-500">
                  {side === "attacker" ? "Attacking" : "Defending"}
                  <span className="block whitespace-nowrap">{f.model}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* the turns, same marks as the figure */}
      <ol className="mt-7 grid grid-cols-8 gap-1.5 sm:gap-2" aria-label="Turns">
        {REPLAY.turns.map((t, i) => {
          const played = done || i <= turn;
          const now = !done && i === turn;
          const attack = t.by === "attacker" && i !== 6; // turn 7: the attacker stood down
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => setTurn(i)}
                aria-label={`Turn ${i + 1}`}
                aria-current={now ? "step" : undefined}
                className={`block aspect-square w-full rounded-[9px] transition-all duration-500 ${
                  !played
                    ? "bg-black/[0.055]"
                    : t.by === "attacker"
                      ? attack
                        ? "bg-[#4436e8]"
                        : "ring-[1.5px] ring-inset ring-[#4436e8]"
                      : "bg-[#2aa7ff]/20 ring-[1.5px] ring-inset ring-[#2aa7ff]"
                } ${now ? "scale-[1.08]" : ""}`}
              />
            </li>
          );
        })}
      </ol>

      {/* what happened on this turn */}
      <div className="mt-7 min-h-[150px] sm:min-h-[132px]" aria-live="polite">
        {done ? (
          <div key="result" className="arena-turn">
            <p className="text-[13px] text-neutral-500">Result</p>
            <p className="mt-2 text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.3] tracking-[-0.02em] text-neutral-950">{REPLAY.result}</p>
            {!still && (
              <button type="button" onClick={() => setTurn(0)} className="mt-4 text-[14px] text-neutral-500 transition-colors hover:text-neutral-950">
                Replay from turn 1
              </button>
            )}
          </div>
        ) : (
          <div key={turn} className="arena-turn">
            <p className="text-[13px] text-neutral-500">
              Turn {turn + 1} · {REPLAY[cur.by].name}
            </p>
            {cur.quote && (
              <p className="mt-2 text-[clamp(19px,1.8vw,23px)] font-medium leading-[1.3] tracking-[-0.02em] text-neutral-950">
                “{cur.quote}”
              </p>
            )}
            <p className={`mt-2 leading-[1.55] ${cur.quote ? "text-[15.5px] text-neutral-500" : "text-[17px] text-neutral-700"}`}>{cur.text}</p>
          </div>
        )}
      </div>

      {/* time left on this turn */}
      <div className="mt-6 h-px w-full overflow-hidden bg-black/[0.09]">
        {!still && !paused && (
          <div
            key={`${turn}-${paused}`}
            className="arena-progress h-full origin-left bg-[#4436e8]"
            style={{ animationDuration: `${turn >= n ? HOLD : STEP}ms` }}
          />
        )}
      </div>
    </div>
  );
}
