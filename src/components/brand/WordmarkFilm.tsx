// src/components/brand/WordmarkFilm.tsx
//
// The footer wordmark, with a film playing inside the letters.
//
// The film (public/video/wordmark-film*.mp4) is five shots joined by match
// cuts: ocean at dawn, Earth from orbit, the Milky Way, a black hole seen
// edge-on, and threads of light collapsing to a line. Every shot keeps one
// horizon on the same row and one bright point on the same column, so each
// cut lands on the same line. It loops back to the ocean seamlessly.
//
// How it is built:
//   · base layer: the normal wordmark at low opacity, so the letters always
//     read, even on the darkest frames and before the video has loaded
//   · film layer: the <video>, masked by the wordmark SVG, so it only shows
//     through the letters. On dark grounds it is screen-blended, so black in
//     the film falls back to the base layer instead of punching holes
//   · nothing downloads until the footer is near the screen, it pauses when
//     scrolled away, and under reduced motion only the poster frame shows
"use client";

import { useEffect, useRef } from "react";
import { Logo } from "./Logo";

const MASK = "url(/brand/shv-groups-wordmark-white.svg)";

export function WordmarkFilm() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wm-film relative w-full" style={{ aspectRatio: "3400.26 / 856.87" }} role="img" aria-label="SHV Groups">
      <div className="absolute inset-0 opacity-[0.14]" aria-hidden>
        <Logo kind="wordmark" fluid label="" />
      </div>
      <div
        className="wm-film-layer absolute inset-0"
        aria-hidden
        style={{
          WebkitMaskImage: MASK,
          maskImage: MASK,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <video
          ref={ref}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="none"
          poster="/video/wordmark-film-poster.jpg"
        >
          <source src="/video/wordmark-film-960.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/video/wordmark-film.mp4" type="video/mp4" />
          <source src="/video/wordmark-film.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
}
