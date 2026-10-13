// src/components/arena/Mascot.tsx
//
// Arena's pixel-art cat. Where the files come from is set in lib/mascot.ts.
//
// If a pose file is missing the cat falls back to "stance" rather than
// showing a broken image.
"use client";

import { useState } from "react";
import type { MascotPose } from "../../content/notebook";
import { mascotSrc } from "../../lib/mascot";

export function Mascot({
  pose = "stance",
  size = 160,
  flip = false,
  className = "",
}: {
  pose?: MascotPose;
  size?: number;
  /** Face the other way. */
  flip?: boolean;
  className?: string;
}) {
  const [src, setSrc] = useState(mascotSrc(pose));
  const [gone, setGone] = useState(false);
  // if even the fallback pose fails (Arena unreachable), draw nothing
  if (gone) return null;
  return (
    // a plain img: pixel art must not go through the image optimiser, which
    // would smooth it
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => (src !== mascotSrc("stance") ? setSrc(mascotSrc("stance")) : setGone(true))}
      className={`select-none object-contain ${className}`}
      style={{ imageRendering: "pixelated", transform: flip ? "scaleX(-1)" : undefined, width: size, height: size }}
    />
  );
}
