// src/components/media/Media.tsx
//
// Fills its positioned parent. Wrap it in something with `relative`, an
// aspect ratio and `overflow-hidden` — the frame is the caller's job, the
// asset is this component's.
//
//   <div className="relative aspect-[4/5] overflow-hidden rounded-[26px]">
//     <Media id="eunoia-omega" />
//   </div>
//
// Reads everything from the registry in content/media.ts, so changing an
// image anywhere changes it everywhere.
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getMedia, type MediaKey } from "../../content/media";
import { artStyle } from "../../lib/shv";
import { OmegaCardArt } from "../omega/OmegaCardArt";

/** Pictures drawn in code, keyed by `live` in content/media.ts. */
const LIVE = {
  "omega-ascii": OmegaCardArt,
} as const;

export function Media({
  id,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  className = "",
}: {
  id: MediaKey;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const asset = getMedia(id);
  const [failed, setFailed] = useState(false);

  // Image failures used to fall back to the placeholder in silence, which
  // made a missing file look exactly like an unset one. Now it says so.
  const onFail = (why: string) => {
    console.warn(
      `[Media:${id}] ${why} — ${asset.src}\n` +
        `  · the file must be at  public${asset.src}\n` +
        `  · it must open directly at  ${asset.src}\n` +
        `  · check the extension and the capitalisation, both are case-sensitive in production\n` +
        `  Falling back to placeholder art.`
    );
    setFailed(true);
  };
  const [reduced, setReduced] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // A failing <source> does not reliably bubble an error to the <video>, so
  // check whether metadata ever arrived. Putting an <img> inside <video> is
  // NOT a fallback — browsers only render those children if they do not
  // support the element at all, which none do.
  useEffect(() => {
    if (asset.kind !== "video" || failed) return;
    const t = window.setTimeout(() => {
      const v = videoRef.current;
      if (v && v.readyState === 0) {
        onFail("video never loaded (readyState 0)");
      }
    }, 2500);
    return () => window.clearTimeout(t);
  }, [asset, failed, id]);

  const base = `absolute inset-0 h-full w-full object-cover ${
    asset.pixelated ? "[image-rendering:pixelated]" : ""
  } ${className}`;

  /* ---- drawn in code ---- */
  if (asset.kind === "live" && asset.live) {
    const Live = LIVE[asset.live];
    return <Live className={className} />;
  }

  /* ---- nothing set yet: generated placeholder ---- */
  if (!asset.src || (failed && !asset.fallbackSrc)) {
    return <span aria-hidden className="absolute inset-0" style={artStyle(asset.seed)} />;
  }

  /* ---- video ---- */
  if (asset.kind === "video" && !failed) {
    return (
      <video
        ref={videoRef}
        className={base}
        autoPlay={!reduced}
        loop
        muted /* required, or iOS and Chrome refuse to autoplay */
        playsInline /* required, or iOS opens it fullscreen */
        controls={reduced}
        preload="metadata"
        poster={asset.poster}
        onError={() => onFail("video failed to load")}
        aria-label={asset.alt || undefined}
      >
        <source src={asset.src} type="video/mp4" onError={() => onFail("video source failed")} />
      </video>
    );
  }

  const src = failed && asset.fallbackSrc ? asset.fallbackSrc : asset.src;

  /* ---- animated formats skip Next's optimiser, which would flatten them ---- */
  if (asset.animated || src.endsWith(".webp") || src.endsWith(".gif")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={asset.alt} className={base} onError={() => onFail("image failed to load")} />;
  }

  /* ---- still image ---- */
  return (
    <Image
      src={src}
      alt={asset.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${asset.pixelated ? "[image-rendering:pixelated]" : ""} ${className}`}
      onError={() => onFail("image failed to load")}
    />
  );
}