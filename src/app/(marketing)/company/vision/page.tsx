// src/app/(marketing)/company/vision/page.tsx
import Link from "next/link";
import { PageHero, Band, SectionTitle, Prose, Points, Claim, Steps } from "../../../../components/page/PageKit";
import { LinkRows } from "../../../../components/company/CompanyKit";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { CX } from "../../../../lib/shv";
import { pageMeta, breadcrumbs } from "../../../../lib/seo";

export const metadata = pageMeta({
  title: "Vision",
  description:
    "Where SHV Groups is going: general intelligence built from several kinds of model, small enough to run where people are, working alongside people rather than in their place.",
  path: "/company/vision",
});

export default function VisionPage() {
  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Company", path: "/company" }, { name: "Vision", path: "/company/vision" })} />
      <PageHero
        kicker="Company"
        title="Where SHV is going"
        lede="General intelligence that works alongside people and makes them more capable. Built from more than one kind of model, small enough to run where people are, and tested in public before we claim anything."
        actions={
          <>
            <Link href="/eunoia" className={CX.pill}>
              Read about Eunoia
            </Link>
            <Link href="/company/about" className={CX.pillGhost}>
              About SHV
            </Link>
          </>
        }
      />

      <Band>
        <SectionTitle>A catalyst, not a replacement.</SectionTitle>
        <Prose>
          <p>
            Much of the field now measures progress by how much of a person's work a system can take over. We measure
            it differently: by how much more a person can do with it. A researcher who can test ten ideas in the time
            it used to take to test one. A student who gets an explanation that fits how they think. A scientist who
            can search a sky survey that no team could read by eye.
          </p>
          <p>
            That is what we mean by human-centric. It is a design constraint as much as a value: it changes what we
            build, how we test it and who we give it to.
          </p>
        </Prose>
      </Band>

      <Band tone="mist">
        <SectionTitle>General intelligence will not come from one model.</SectionTitle>
        <Prose>
          <p>
            The founder's analogy: general intelligence is a heavy iron bracelet you are trying to keep afloat. Much
            of the field is trying to float it on a toothpick, a language model on its own, and pushing harder each
            year. We think it needs a log: language models together with world models and new architectures, each
            doing the part it is suited to.
          </p>
          <p>
            That is why Eunoia is a programme, not a model. Omega works on abstract and interactive reasoning, Zeta on
            an internal state that keeps changing between inputs, Sigma on predicting what happens next in the world.
            Each is a separate bet with its own test.
          </p>
        </Prose>
        <LinkRows
          items={[
            { title: "A wooden log and an iron bracelet", note: "The argument in full.", href: "/eunoia", meta: "Argument" },
            { title: "Designing Eunoia as a generational engine", note: "Why we want models that keep learning, and how we will check they do not forget.", href: "/resources/blog/designing-eunoia-from-theory-to-architecture", meta: "Essay" },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>Capability per watt.</SectionTitle>
        <Prose>
          <p>
            The most capable general learner we know of, the human brain, runs on roughly twenty watts. Frontier AI
            runs on data centres that are planned like power stations. We build small on purpose, because the cost of
            intelligence decides who gets to use it and where it can run: a hospital that cannot send records off
            site, a robot in a field with no signal, an instrument that needs an answer in milliseconds.
          </p>
          <p>
            So the question we care about is not how large a model can get. It is how much it can do for each unit of
            energy, and how well it copes with something it has never seen.
          </p>
        </Prose>
        <div className="mt-16">
          <Claim>Intelligence should get cheaper the more of it a system does.</Claim>
        </div>
      </Band>

      <Band tone="mist">
        <SectionTitle>Where it applies.</SectionTitle>
        <Prose>
          <p>
            Today we work in AI research and, through Apeiron, in cosmology and astrophysics. Our other divisions are
            a statement of where general intelligence should help next. They are plans, and we label them that way.
          </p>
        </Prose>
        <LinkRows
          items={[
            { title: "Tech and research", note: "The Eunoia models, open tools and evaluation.", href: "/divisions/tech-and-research", meta: "Active" },
            { title: "Cosmology and astrophysics", note: "Apeiron, and an evidence standard for discoveries in survey data.", href: "/divisions/apeiron", meta: "Active" },
            { title: "Bioengineering and neural biology", note: "What learning systems can borrow from the brain, and give back to biology.", href: "/divisions/bioengineering-neural-biology", meta: "Planned" },
            { title: "Robotics", note: "Models that understand the physical world, running on the machines that work in it.", href: "/divisions/robotics", meta: "Planned" },
          ]}
        />
      </Band>

      <Band>
        <SectionTitle>What the next year looks like.</SectionTitle>
        <Prose>
          <p>These are intentions, not results. We will report against them in our next annual report.</p>
        </Prose>
        <Steps
          items={[
            { title: "Publish what we owe", body: "Eunoia Omega's first verified results by January 2027 at the latest, under the protocol we fixed in advance, whichever way they go." },
            { title: "Open models to people", body: "Begin releasing SHV models for public and scientific use, each behind the safety framework we publish." },
            { title: "Take ECAD to real data", body: "Register the protocol, run it on public telescope archives and publish every criterion, pass or fail." },
            { title: "Give Tulips its members", body: "Name the first members of Project Tulips and start its work on the energy and water cost of AI." },
          ]}
        />
      </Band>

      <Band tone="mist">
        <SectionTitle>What would change our mind.</SectionTitle>
        <Points
          items={[
            "If small models cannot reach the capability we expect on the tests we fixed in advance, we will say so and change course.",
            "If systems built to work alongside people end up replacing them in practice, our design is wrong, not the people using it.",
            "If keeping our architectures private stops others from checking our claims, we will publish more.",
          ]}
        />
      </Band>
    </>
  );
}
