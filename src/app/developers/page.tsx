// src/app/developers/page.tsx
//
// Rebuilt to lead with the thing that exists. The old page described a console,
// SDKs and API endpoints in future tense, which reads as vapour — and buried
// the one component a developer can actually install today.
import Link from "next/link";
import {
  PageHero,
  Band,
  SectionTitle,
  Prose,
  TwoPaths,
  Command,
  Metrics,
  Points,
  Disclosure,
} from "../../components/page/PageKit";
import { CX } from "../../lib/shv";
import { pageMeta, breadcrumbs } from "../../lib/seo";
import { JsonLd } from "../../components/seo/JsonLd";

export const metadata = pageMeta({
  title: "For developers",
  description:
    "One thing is available today: an open-source layer that keeps any model on task across long generations. Everything else is marked as coming.",
  path: "/developers",
  image: "developers",
});

export default function DevelopersPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "For developers", path: "/developers" })} />
      <PageHero
        kicker="For developers"
        title="One thing you can use today."
        lede="Most of what SHV is building is not ready, and we would rather point you at the part that is than describe endpoints that do not exist yet."
        status="Open"
        actions={
          <>
            <Link href="/systems/eunoia-4b-mini" className={CX.pill}>
              Start with the layer
            </Link>
            <Link href="#roadmap" className={CX.pillGhost}>
              See what is coming
            </Link>
          </>
        }
      />

      <Band>
        <SectionTitle>Available now: the long-horizon layer.</SectionTitle>
        <Prose>
          <p>
            Eunoia-4b-mini is not a model. It sits between your prompt and whatever
            model you already run, and keeps intent, constraints and reasoning
            structure intact as generations get long, which is the point where most agents
            quietly stop following the instruction.
          </p>
          <p>
            It is open source, it works on any base, and the reference build is
            published so you can judge the claim before wiring anything up.
          </p>
        </Prose>

        <TwoPaths
          paths={[
            {
              meta: "GitHub · open source",
              title: "Wrap your own model",
              body:
                "Install it, point it at your model, and measure the difference on your own long-horizon tasks.",
              href: "https://github.com/SHVGroups",
              cta: "Read the repository",
            },
            {
              meta: "Hugging Face · reference build",
              title: "Try it on Qwen 4B",
              body:
                "A prepared build with the layer applied, so you can see whether it holds up before committing an afternoon.",
              href: "https://huggingface.co/SHVGroups",
              cta: "Open the model card",
            },
          ]}
        />

        <Command lines={["pip install eunoia", "eunoia wrap --model <your-model>"]} />
      </Band>

      <Band tone="mist">
        <SectionTitle>Measured on metrics that fit the problem.</SectionTitle>
        <Prose>
          <p>
            No standard benchmark tells you whether a model is still obeying its
            instruction six hundred tokens in. These are the three we publish
            against, and the figures go up when they are measured rather than when
            they would be convenient.
          </p>
        </Prose>
        <Metrics
          rows={[
            {
              metric: "Instruction Fidelity Score",
              what: "Is the original instruction still being followed at the end of a long generation?",
            },
            {
              metric: "Drift Rate",
              what: "How far output moves away from stated intent as length increases.",
            },
            {
              metric: "Constraint Violation %",
              what: "Share of hard constraints broken across a full run.",
            },
          ]}
          note="Empty until measured. We would rather show an empty table than an unverifiable number."
        />
      </Band>

      <Band id="roadmap">
        <SectionTitle>What is not ready, stated plainly.</SectionTitle>
        <Prose>
          <p>
            The rest of the platform is in progress. None of it is available, none of
            it has a date we are confident enough to publish, and we will not put a
            login form in front of something that cannot yet be logged into.
          </p>
        </Prose>
        <Points
          items={[
            "Model APIs for Omega, Zeta and Sigma. None of these models have published results yet, so an API would be premature.",
            "Console and keys. Designed, not built.",
            "JS/TS and Python SDKs. Planned once the API surface stops moving.",
            "Status page and changelog. They arrive when there is something whose status is worth watching.",
          ]}
        />
      </Band>

      <Band tone="mist">
        <SectionTitle>If you are building something serious.</SectionTitle>
        <Prose>
          <p>
            Access to the larger models will roll out in phases, and the first phase
            will be small. If you are working on something where long-horizon
            reliability actually decides whether the product works, we would rather
            hear about it early and shape access around real use than guess.
          </p>
          <p>
            Tell us what you are building and what breaks today. That is more useful
            to us than a waitlist entry.
          </p>
        </Prose>
        <div className="mt-9">
          <Link href="/company/contact" className={CX.pill}>
            Tell us what you are building
          </Link>
        </div>
      </Band>

      <Band>
        <SectionTitle>What we publish, and what we keep.</SectionTitle>
        <Disclosure
          released={[
            "The layer and its full source",
            "Configurations and evaluation benchmark",
            "The reference build and its base model",
            "Results, including negative ones",
          ]}
          retained={[
            "CRSTO, our behaviour-aware compression research",
            "Adapter evolution logic",
            "Routing and control-loop heuristics",
          ]}
          note="Open shell, private recipe. You can run it, change it, and put your own model under it without our internals."
        />
      </Band>
    </>
  );
}
