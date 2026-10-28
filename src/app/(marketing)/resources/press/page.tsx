// app/(marketing)/resources/press/page.tsx
//
// Latest item as a large featured card, the rest in a grid. No grey boxes
// around the media: the image is the card and the text sits under it, the
// same treatment as research and notebook on the homepage.
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose } from "../../../../components/page/PageKit";
import { Media } from "../../../../components/media/Media";
import { PRESS, pressHref, formatDate } from "../../../../content/press";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { BrandAssets } from "../../../../components/brand/BrandAssets";

export const metadata = pageMeta({
  title: "Press",
  description:
    "Announcements and statements from SHV Groups, press contacts, and our logo files with the rules for using them.",
  path: "/resources/press",
  image: "press",
});

export default function PressPage() {
  const [featured, ...rest] = PRESS;

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Press", path: "/resources/press" })} />
      <PageHero
        kicker="Resources · Press"
        title="Announcements and statements."
        lede="Everything we have said publicly, in one place, with the date we said it. A starting point for anyone who wants to understand or cover SHV."
      />

      {featured && (
        <section className={CX.wrap}>
          <Link href={pressHref(featured)} className="group grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px]">
              <Media
                id={featured.media}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={CX.chip}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4436e8]" />
                  {featured.type}
                </span>
                <span className="text-[14px] text-neutral-500">{formatDate(featured.date)}</span>
              </div>
              <h2 className="mt-5 max-w-[18ch] text-[clamp(30px,3.4vw,48px)] font-medium leading-[1.05] tracking-[-0.03em]">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.6] text-neutral-600">{featured.dek}</p>
              <span className="mt-7 inline-block pb-1 text-[15px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.18)] transition-shadow duration-500 group-hover:shadow-[inset_0_-1px_0_rgba(11,11,18,1)]">
                Read the announcement
              </span>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <Band>
          <SectionTitle>Earlier</SectionTitle>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} href={pressHref(p)} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                  <Media
                    id={p.media}
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[13.5px] text-neutral-500">
                  <span>{p.type}</span>
                  <span aria-hidden>·</span>
                  <span>{formatDate(p.date)}</span>
                </div>
                <h3 className="mt-2 text-[21px] font-medium leading-[1.25] tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-neutral-600">{p.dek}</p>
              </Link>
            ))}
          </div>
        </Band>
      )}

      <Band tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <SectionTitle>Writing about SHV?</SectionTitle>
            <Prose>
              <p>
                For interviews, quotes or background, write to us directly. We answer
                press questions ourselves, and we would rather you check a detail with
                us than guess at it.
              </p>
            </Prose>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="mailto:contact@shvgroups.com" className={CX.pill}>
              contact@shvgroups.com
            </a>
            <Link href="/company/contact" className={CX.pillGhost}>
              Contact form
            </Link>
          </div>
        </div>
      </Band>

      <BrandAssets />
    </>
  );
}
