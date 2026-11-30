// src/app/divisions/apeiron/page.tsx
//
// Apeiron, SHV's space division. The top of the page is a scroll film
// (components/space/ApeironFilm.tsx); below it, the plain record: what is
// running, what is planned, and where every image came from.
import Link from "next/link";
import { ApeironFilm } from "../../../components/space/ApeironFilm";
import { JsonLd } from "../../../components/seo/JsonLd";
import { breadcrumbs, pageMeta } from "../../../lib/seo";
import { APEIRON, CREDITS, ROADMAP } from "../../../content/apeiron";

export const metadata = pageMeta({
  title: "Apeiron, Department of Cosmology and Astrophysics",
  description: APEIRON.lede,
  path: "/divisions/apeiron",
  image: "division-apeiron",
});

const wrap = "mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-[72px]";

export default function ApeironPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Divisions", path: "/divisions" }, { name: "Apeiron", path: "/divisions/apeiron" })} />
      <ApeironFilm>
        <section className="bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.82)_22%,rgba(0,0,0,0.92))] pb-[clamp(72px,10vw,140px)] pt-[clamp(120px,16vw,220px)] text-white">
          <div className={wrap}>
            <h2 className="max-w-[18ch] text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.04em]">What Apeiron is doing, and what comes next.</h2>
            <ol className="mt-[clamp(40px,5vw,64px)] border-t border-white/15">
              {ROADMAP.map((r) => (
                <li key={r.title} className="grid gap-3 border-b border-white/15 py-8 md:grid-cols-[140px_1fr_120px] md:gap-10">
                  <span className="text-[14px] text-white/55">{r.when}</span>
                  <div>
                    <h3 className="text-[clamp(20px,1.8vw,26px)] font-medium tracking-[-0.02em]">
                      {r.href ? (
                        <Link href={r.href} className="transition-opacity hover:opacity-70">
                          {r.title}
                        </Link>
                      ) : (
                        r.title
                      )}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-white/70">{r.body}</p>
                  </div>
                  <span className="md:text-right">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] text-white/85">
                      <span className={`h-1.5 w-1.5 rounded-full ${r.status === "Active" ? "bg-[#9b8cff]" : "bg-white/45"}`} />
                      {r.status}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-black/90 py-[clamp(64px,8vw,120px)] text-white">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_1fr]`}>
            <div>
              <h2 className="text-[clamp(28px,3.2vw,44px)] font-medium leading-[1.05] tracking-[-0.03em]">Work with Apeiron.</h2>
              <p className="mt-5 max-w-[52ch] text-[16.5px] leading-[1.6] text-white/70">
                If you work on survey data, anomaly detection or onboard processing and want to test ECAD, request the simulation, or talk about
                EO-1, write to us. We answer every message from a researcher.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:contact@shvgroups.com?subject=Apeiron"
                  className="inline-flex items-center rounded-full bg-[#fefefe] px-7 py-3.5 text-[15.5px] font-medium text-[#0b0b12] transition hover:bg-white/85"
                >
                  contact@shvgroups.com
                </a>
                <Link href="/research/ecad" className="inline-flex items-center rounded-full px-6 py-3.5 text-[15.5px] text-white ring-1 ring-white/25 transition hover:ring-white/50">
                  The ECAD release
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-[15px] font-medium">About the images</h3>
              <dl className="mt-4 border-t border-white/[0.12]">
                {CREDITS.map(([what, who]) => (
                  <div key={what} className="grid gap-1 border-b border-white/[0.12] py-3 text-[14px] sm:grid-cols-[1.2fr_1fr] sm:gap-6">
                    <dt className="text-white/80">{what}</dt>
                    <dd className="text-white/50">{who}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[13px] leading-[1.55] text-white/50">
                The sky is placed for a real latitude and sidereal time, and the telescope tracks the true position of SMACS 0723. NASA images
                are in the public domain; their use here does not imply endorsement by NASA, ESA, CSA or STScI.
              </p>
            </div>
          </div>
        </section>
      </ApeironFilm>
    </>
  );
}
