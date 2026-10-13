// src/app/eunoia/page.tsx
//
// Not a product page. Eunoia is the objective the models ladder toward, and
// putting an aspiration in the product list makes the real products look
// speculative. This page is the spine that explains how they connect.
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, Claim, Points, NotFor } from "../../components/page/PageKit";
import { MODELS } from "../../content/catalog";
import { Media } from "../../components/media/Media";
import { ConvergenceFigure, BuoyancyFigure } from "../../components/figures/Figures";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Eunoia",
  description:
    "Eunoia is not a model. It is the objective that Omega, Zeta and Sigma are separate attempts at reaching, and the programme behind SHV Groups' research.",
  path: "/eunoia",
  image: "eunoia",
});

export default function EunoiaPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Eunoia", path: "/eunoia" })} />
      <PageHero
        kicker="The programme"
        title="Eunoia is not a model."
        lede="It is the objective. Omega, Zeta and Sigma are three separate attempts at parts of it, built on different assumptions, and Eunoia is what they add up to if they work."
        status="Goal"
      />

      <Band>
        <SectionTitle>Why it is not one system.</SectionTitle>
        <Prose>
          <p>
            The pieces missing from current systems are not variations of one
            problem. Abstract reasoning that improves with experience, a state that
            evolves on its own, and a grounded model of the world are three different
            gaps, and we do not think one architecture gets all three by being
            scaled up.
          </p>
          <p>
            So they are being attacked separately, by systems that make different
            assumptions and can fail independently. If one of them dies, it should
            die on its own and not take the others with it.
          </p>
        </Prose>
        <ConvergenceFigure />
      </Band>


      {/* ------------------------------------------------------------------
          The essay. Argument, in order: setup, the wrong answer, the
          objection, the right answer. The objection is answered head-on
          because a reader who spots it and finds it unaddressed stops
          trusting everything after it.
         ------------------------------------------------------------------ */}
      <Band tone="mist">
        <span className="text-[14px] text-neutral-400">An argument</span>
        <h2 className="mt-4 max-w-[18ch] text-[clamp(32px,4.2vw,60px)] font-medium leading-[1.04] tracking-[-0.035em]">
          A wooden log and an iron bracelet.
        </h2>

        <div className="mt-10 max-w-[62ch] space-y-6 text-[18px] leading-[1.65] text-neutral-700">
          <p>
            Suppose someone hands you an iron bracelet and a wooden log, and asks you
            to make the bracelet float.
          </p>
          <p>
            The bracelet will not float on its own. Iron is denser than water and
            nothing you do to the bracelet changes that. You cannot polish it into
            floating. You cannot make it thinner until it floats. You cannot throw it
            harder and hope.
          </p>
          <p>
            You fit it onto the log.
          </p>
        </div>

        <BuoyancyFigure />

        <div className="mt-12 max-w-[62ch] space-y-6 text-[18px] leading-[1.65] text-neutral-700">
          <p>
            The trick is that flotation was never a property of the bracelet. It is a
            property of the whole system the bracelet is part of. What matters is
            displacement, not strength: how much water the thing pushes aside, not
            how hard any one part of it is working.
          </p>
          <p>
            We think general intelligence behaves the same way. It is the bracelet:
            dense, valuable, and sinking on its own.
          </p>
        </div>
      </Band>

      <Band>
        <SectionTitle>The current answer is a toothpick.</SectionTitle>
        <div className="mt-8 max-w-[62ch] space-y-6 text-[18px] leading-[1.65] text-neutral-700">
          <p>
            Almost every serious attempt at general intelligence today is an attempt to
            float the bracelet on a language model, and to make up the shortfall with
            force. More parameters, more data, more compute. Brute strength applied to
            a shape that does not displace enough water.
          </p>
          <p>
            This is not a criticism of language models. A toothpick is not badly made.
            It is extremely good at being a toothpick, and we build on one ourselves.
            The problem is the job, not the object.
          </p>
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>Why you cannot just use more toothpicks.</SectionTitle>
        <div className="mt-8 max-w-[62ch] space-y-6 text-[18px] leading-[1.65] text-neutral-700">
          <p>
            The obvious objection: lash enough toothpicks together and you have a raft.
            If the answer is more displacement, why is scale not the answer?
          </p>
          <p>
            Because the raft is not available. You cannot stack language models inside a
            single model. You can route between them, ensemble them, mix them, and what
            you get back is still a language-model-shaped system with language-model-shaped
            limits. Generality does not appear because you placed more of the same thing
            next to itself.
          </p>
          <p>
            A log is not a quantity of wood. It is wood with structure: grain,
            continuity, a shape that was grown rather than assembled. That distinction
            is the whole of our position: architecture, not amount.
          </p>
        </div>
      </Band>

      <Band>
        <SectionTitle>So we are building the log.</SectionTitle>
        <div className="mt-8 max-w-[62ch] space-y-6 text-[18px] leading-[1.65] text-neutral-700">
          <p>
            A language model is part of it. So is a model of the world, so is a state
            that persists and evolves, so is a way of reasoning that gets cheaper with
            experience instead of starting over. None of those is sufficient. Our claim
            is that together they displace enough water.
          </p>
          <p>
            That is why there are several programmes here rather than one, why they
            make different assumptions, and why each is allowed to fail without ending
            the others. We are not building a bigger toothpick.
          </p>
          <p className="text-neutral-500">
            This is an argument, not a result. Nothing on this page has been
            demonstrated, and the honest version of our position is that we think this
            is right and intend to find out.
          </p>
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>The programmes.</SectionTitle>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {MODELS.map((m) => (
            <Link key={m.slug} href={`/models/${m.slug}`} className="group flex flex-col overflow-hidden rounded-[26px] bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* MEDIA SLOT */}
                <Media
                  id={m.media}
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="p-7">
                <span className="text-[13px] text-neutral-400">{m.kicker}</span>
                <h3 className="mt-2 text-[24px] font-medium tracking-[-0.025em]">{m.name}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-neutral-600">{m.lede}</p>
              </div>
            </Link>
          ))}
        </div>
      </Band>

      <Band>
        <Claim>Nothing here is finished, and we would rather say so.</Claim>
        <Prose>
          <p>
            No model on this site has published results. Every programme states in
            advance what would count as failure, and each carries a threshold at
            which we stop rather than continue on hope.
          </p>
          <p>
            We would rather be a lab that publishes a negative result than one that
            publishes a number nobody can check.
          </p>
        </Prose>
      </Band>

      <Band tone="mist">
        <SectionTitle>What would count as progress.</SectionTitle>
        <Points
          items={[
            "Cost that falls with experience rather than staying flat across problems.",
            "Continuity that survives between sessions instead of resetting each time.",
            "Plans that can be rejected internally before anything acts on them.",
            "Behaviour that holds across a long task instead of degrading with length.",
          ]}
        />
      </Band>

      <Band>
        <NotFor
          title="What Eunoia is not"
          items={[
            "It is not a product, and there is nothing to request access to.",
            "It is not a single model, a single architecture, or a single paper.",
            "It is not a timeline. We plan around generations rather than releases.",
          ]}
        />
      </Band>
    </>
  );
}
