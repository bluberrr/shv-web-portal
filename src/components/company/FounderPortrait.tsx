// src/components/company/FounderPortrait.tsx
// The founder portrait: black and white by default; the original, purple-tinted
// photograph fades in on hover or keyboard focus (and on tap on touch screens).
import Image from "next/image";

export function FounderPortrait({ className = "" }: { className?: string }) {
  return (
    <figure
      tabIndex={0}
      className={`group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] bg-[#0b0b12] outline-none focus-visible:ring-2 focus-visible:ring-[#4436e8] ${className}`}
    >
      <Image
        src="/founder/shaurya-verma.jpg"
        alt="Shaurya Verma, founder of SHV Groups"
        fill
        priority
        sizes="(min-width: 1024px) 420px, 80vw"
        className="object-cover"
      />
      <Image
        src="/founder/shaurya-verma-tint.jpg"
        alt=""
        aria-hidden
        fill
        loading="eager"
        sizes="(min-width: 1024px) 420px, 80vw"
        className="object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />
    </figure>
  );
}
