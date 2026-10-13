// src/app/models/page.tsx
import Link from "next/link";
import { PageHero, Band, StatusChip } from "../../components/page/PageKit";
import { MODELS } from "../../content/catalog";
import { Media } from "../../components/media/Media";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Models",
  description:
    "Eunoia Omega, Zeta and Sigma: three separate models from SHV Groups, each a different bet about what general intelligence actually needs.",
  path: "/models",
  image: "models",
});

export default function ModelsIndex() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Models", path: "/models" })} />
      <PageHero
        title="Three models. Three different bets."
        lede="Omega, Zeta and Sigma are not versions of one line. They are separate attempts at separate problems, built on different assumptions, and each is expected to succeed or fail on its own terms."
      />
      <Band>
        <div className="grid gap-5 lg:grid-cols-3">
          {MODELS.map((m) => (
            <Link
              key={m.slug}
              href={`/models/${m.slug}`}
              className="group flex flex-col overflow-hidden rounded-[26px] bg-[#f4f4f8]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Media
                  id={m.media}
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <StatusChip status={m.status} />
                <h2 className="mt-4 text-[26px] font-medium tracking-[-0.025em]">{m.name}</h2>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-neutral-600">{m.lede}</p>
              </div>
            </Link>
          ))}
        </div>
      </Band>
    </>
  );
}
