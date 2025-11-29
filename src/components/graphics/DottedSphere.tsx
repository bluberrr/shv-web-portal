// components/graphics/DottedSphere.tsx
"use client";

import type { HTMLAttributes } from "react";

type DottedSphereProps = HTMLAttributes<HTMLDivElement> & {
  size?: number; // in rem, default 18
};

export function DottedSphere({ className, size = 18, ...props }: DottedSphereProps) {
  const dimension = `${size}rem`;

  return (
    <div
      className={[
        "relative overflow-visible",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ width: dimension, height: dimension }}
      {...props}
    >
      {/* Soft blurred core */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(15,23,42,0.35), transparent 55%), radial-gradient(circle at 70% 80%, rgba(15,23,42,0.25), transparent 55%)",
          filter: "blur(4px)",
        }}
      />

      {/* Dotted grid clipped to circle */}
      <div
        className="absolute inset-[10%] rounded-full border border-neutral-200"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(148,163,184,0.9) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
          maskImage: "radial-gradient(circle, black 60%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle, black 60%, transparent 75%)",
        }}
      />

      {/* Outline ring */}
      <div className="absolute inset-[6%] rounded-full border border-neutral-300/70" />

      {/* Tiny glow orbits */}
      <div className="absolute -top-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-neutral-900" />
      <div className="absolute bottom-0 left-3 h-2 w-2 rounded-full bg-neutral-500/60" />
      <div className="absolute top-5 right-2 h-2 w-2 rounded-full bg-neutral-300" />
    </div>
  );
}
