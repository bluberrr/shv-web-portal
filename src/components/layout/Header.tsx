// components/layout/Header.tsx
import Link from "next/link";
import { MainNav } from "../../components/navigation/MainNav";
import { MobileNav } from "../../components/navigation/MobileNav";

export function Header() {
  return (
    <header className="sticky top-3 z-40 px-4">
      {/* this wrapper lets the pill stretch, but keeps a nice max width */}
      <div className="mx-auto w-full max-w-[1320px]">
        <div
          className="
            flex w-full items-center gap-6
            rounded-full border border-neutral-200 bg-white/80
            px-6 py-2.5 shadow-[0_18px_40px_rgba(15,23,42,0.12)]
            backdrop-blur-md
          "
        >
          {/* LEFT — logo + name */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img src="/shv-logo.svg" alt="SHV Groups" className="h-7 w-auto" />
            <span className="text-[0.78rem] font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
              SHV GROUPS
            </span>
          </Link>

          {/* CENTER — nav, takes remaining space and centers itself */}
          <div className="hidden flex-1 justify-center md:flex">
            <MainNav />
          </div>

          {/* RIGHT — auth buttons */}
          <div className="hidden items-center gap-3 shrink-0 md:flex">
            <Link
              href="/login"
              className="text-[0.78rem] font-medium text-neutral-700 hover:text-neutral-950 whitespace-nowrap"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="
                inline-flex items-center justify-center whitespace-nowrap
                rounded-full border border-neutral-900
                px-4 py-1.5 text-[0.78rem] font-medium
                text-neutral-950 transition-colors
                hover:bg-neutral-950 hover:text-white
              "
            >
              Get started
            </Link>
          </div>

          {/* MOBILE — menu button on the far right when screen is small */}
          <div className="ml-auto md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
