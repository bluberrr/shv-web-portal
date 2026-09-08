// src/components/home/ArenaMedia.tsx
//
// FALLBACK NOTE: putting an <img> inside <video> is NOT a fallback. Browsers
// only render children of <video> when they do not support the element at
// all, which none currently do. If the source 404s or the codec is
// unsupported you get a black rectangle and the child never renders. The
// fallback has to be driven by the element's own error event, which is what
// this does.
//
// Reduced motion: autoplay off, controls on, so the person gets a still frame
// and the choice to start it.
"use client";

import { useEffect, useRef, useState } from "react";

type State = "video" | "image" | "failed";

export function ArenaMedia() {
  const [state, setState] = useState<State>("video");
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // A <source> that fails fires its error on the source element, not always
  // on the video, so check readyState once metadata should have arrived.
  useEffect(() => {
    if (state !== "video") return;
    const t = window.setTimeout(() => {
      const v = ref.current;
      if (v && v.readyState === 0) {
        console.warn(
          "[ArenaMedia] /video/arena.mp4 did not load. Check that the file is at " +
            "public/video/arena.mp4 and that it opens at /video/arena.mp4 directly. " +
            "Falling back to the WebP."
        );
        setState("image");
      }
    }, 2500);
    return () => window.clearTimeout(t);
  }, [state]);

  const shared =
    "absolute inset-0 h-full w-full object-cover [image-rendering:pixelated] " +
    "transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] " +
    "group-hover:scale-[1.02]";

  if (state === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/video/arena.webm"
        alt="Two agents facing each other in The Cage, drawn as pixel art"
        className={shared}
        onError={() => setState("failed")}
      />
    );
  }

  if (state === "failed") {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#06060a] px-6 text-center">
        <p className="text-[14px] text-white/40">
          Arena match animation unavailable
        </p>
      </div>
    );
  }

  return (
    <video
      ref={ref}
      className={shared}
      autoPlay={!reduced}
      loop
      muted /* required, or iOS and Chrome refuse to autoplay */
      playsInline /* required, or iOS opens it fullscreen */
      controls={reduced}
      preload="metadata"
      onError={() => setState("image")}
      aria-label="Two agents facing each other in The Cage, drawn as pixel art"
    >
      <source
        src="/video/arena.mp4"
        type="video/mp4"
        onError={() => setState("image")}
      />
    </video>
  );
}