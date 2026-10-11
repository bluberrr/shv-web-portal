// src/components/omega/OmegaCardArt.tsx
//
// Omega's card picture: the same live ASCII mark as the Omega hero (SHV logo
// forms, dissolves, becomes Ω), on the hero's blue. Fills its parent like
// <Media> does, so it drops into any card frame.
"use client";

import { AsciiMorph } from "./AsciiMorph";

export function OmegaCardArt({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden bg-[#05060c] ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 50% 0%, rgba(72,132,255,.75), rgba(68,54,232,.35) 50%, transparent 80%), radial-gradient(60% 50% at 100% 10%, rgba(110,200,255,.35), transparent 70%)",
        }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#05060c]" />
      {/* fills the card whatever its shape; the mark stays centred and
          sized to the shorter side, characters scale with the card */}
      <AsciiMorph fill className="[filter:drop-shadow(0_0_10px_rgba(140,170,255,.35))]" />
    </div>
  );
}