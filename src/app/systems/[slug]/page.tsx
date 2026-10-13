// src/app/systems/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryPage } from "../../../components/page/EntryPage";
import {
  Band, SectionTitle, Prose, TwoPaths, Steps, CompareTable,
  Code, Metrics, Points, Citation, NotFor,
} from "../../../components/page/PageKit";
import { SYSTEMS } from "../../../content/catalog";
import { CX } from "../../../lib/shv";
import { GoalTreeFigure } from "../../../components/figures/Figures";
import { pageMeta, breadcrumbs, software } from "../../../lib/seo";
import { JsonLd } from "../../../components/seo/JsonLd";

export function generateStaticParams() {
  return SYSTEMS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SYSTEMS.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.lede, path: `/systems/${s.slug}`, image: s.media });
}

const HF = "https://huggingface.co/shvgroups/Eunoia-4B-mini";
const GH = "https://github.com/SHVGroups";

const QUICKSTART = `from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("shvgroups/Eunoia-4B-mini")
model = AutoModelForCausalLM.from_pretrained("shvgroups/Eunoia-4B-mini")

prompt = "Explain photosynthesis step by step."
inputs = tokenizer(prompt, return_tensors="pt")
outputs = model.generate(**inputs, max_new_tokens=256)

print(tokenizer.decode(outputs[0], skip_special_tokens=True))`;

const BIBTEX = `@misc{eunoia4bmini2025,
  title  = {Eunoia-4B-Mini: Goal-Driven Long-Horizon Reasoning},
  author = {SHV Groups},
  year   = {2025},
  url    = {https://huggingface.co/shvgroups/Eunoia-4B-mini}
}`;

export default async function SystemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = SYSTEMS.find((s) => s.slug === slug);
  if (!entry) notFound();

  const isLayer = entry.slug === "eunoia-4b-mini";

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs({ name: "Systems", path: "/systems" }, { name: entry.name, path: `/systems/${entry.slug}` }),
          ...(entry.slug === "eunoia-4b-mini"
            ? [
                software({
                  name: entry.name,
                  description: entry.lede,
                  path: `/systems/${entry.slug}`,
                  image: entry.media,
                  license: "https://www.apache.org/licenses/LICENSE-2.0",
                }),
              ]
            : []),
        ]}
      />
      <EntryPage
        entry={entry}
        actions={
          isLayer ? (
            <>
              <Link href={HF} className={CX.pill}>Get the model</Link>
              <Link href={GH} className={CX.pillGhost}>Read the code</Link>
            </>
          ) : undefined
        }
      />

      {isLayer && (
        <>
          {/* The control loop is already public in the model card, so nothing
              here discloses more than the release already does. */}
          <Band>
            <SectionTitle>How the control loop works.</SectionTitle>
            <Prose>
              <p>
                A standard model generates in one pass and hopes the instruction
                survives to the end. Eunoia separates what to do from how to write it,
                and runs the deciding part as an explicit loop.
              </p>
            </Prose>
            <Steps
              items={[
                { title: "Goal formation", body: "The instruction is read as a goal and decomposed into sub-goals arranged in a hierarchy rather than a flat list." },
                { title: "Step execution", body: "The base model produces candidate output for whichever goal is currently active." },
                { title: "Semantic evaluation", body: "That output is checked against the goal it was meant to satisfy. Not whether it reads well, but whether it did the thing." },
                { title: "Execution gating", body: "On the result of that check the system advances, retries, or abandons the current goal." },
                { title: "Adaptive goal mutation", body: "When a goal keeps failing, the goal itself is restructured (split, simplified or reframed) instead of the same prompt being run again." },
              ]}
            />
            <GoalTreeFigure />
            <Prose>
              <p>
                The last step is the one that matters most. Repeated failure on the same
                framing usually means the framing is wrong, and regenerating against it
                is how agents end up in loops.
              </p>
            </Prose>
          </Band>

          <Band tone="mist">
            <SectionTitle>What that changes.</SectionTitle>
            <CompareTable
              head={["", "Standard instruction-tuned model", "Eunoia-4B-Mini"]}
              rows={[
                ["Reasoning flow", "Single-pass generation", "Multi-step controlled loop"],
                ["Failure handling", "Regenerate and hope", "Evaluate, retry, restructure"],
                ["Goal awareness", "Implicit in the prompt", "Explicit goal hierarchy"],
                ["Long-horizon stability", "Degrades with length", "Held by the control logic"],
                ["Agent readiness", "Requires scaffolding", "Native"],
              ]}
            />
            <Prose><p>It does not replace the transformer. It orchestrates one.</p></Prose>
          </Band>

          <Band>
            <SectionTitle>Get started.</SectionTitle>
            <Prose>
              <p>
                Works with a standard text-generation pipeline. No special token format
                and no custom runtime.
              </p>
            </Prose>
            <Code code={QUICKSTART} lang="Python" />
            <TwoPaths
              paths={[
                {
                  meta: "Hugging Face",
                  title: "Run the model",
                  body: "The published build, ready to load. Apache 2.0, fine-tuned from Qwen3-4B-Instruct-2507.",
                  href: HF,
                  cta: "Open the model card",
                },
                {
                  meta: "GitHub",
                  title: "Take the controller",
                  body: "Goal tree, evaluator, gate and mutation engine sit outside the model, where they are inspectable, replaceable, and portable to another base.",
                  href: GH,
                  cta: "Read the repository",
                },
              ]}
            />
          </Band>

          <Band tone="mist">
            <SectionTitle>What it is for.</SectionTitle>
            <Points
              items={[
                "Multi-step reasoning where a later step depends on an earlier one holding.",
                "Long-form explanation and structured problem solving.",
                "Planner and executor and tool-augmented agent architectures.",
                "Research on retry, recovery and adaptive reasoning loops.",
              ]}
            />
            <NotFor
              title="Not designed for"
              items={[
                "Safety-critical decision making.",
                "Medical, legal or financial advice.",
                "Fully autonomous control of real-world systems.",
                "Anything requiring formal guarantees or verification.",
                "Correctness. The control system improves structure, not truth. Pair it with external verification where being right matters.",
              ]}
            />
          </Band>

          <Band>
            <SectionTitle>How this gets graded.</SectionTitle>
            <Prose>
              <p>
                Standard benchmarks measure what a model knows. None of them measure
                whether it is still following its instruction six hundred tokens later,
                so we publish against metrics that do. Formal results are not out yet.
              </p>
            </Prose>
            <Metrics
              rows={[
                { metric: "Long-horizon coherence", what: "Does the output hold together across an extended chain?" },
                { metric: "Instruction adherence", what: "Is the original instruction still being followed at the end?" },
                { metric: "Multi-step stability", what: "Does quality hold as the number of dependent steps grows?" },
                { metric: "Recovery behaviour", what: "What happens after a step fails: does it restructure, or loop?" },
              ]}
              note="Benchmark figures are published when measured, not before."
            />
          </Band>

          <Band tone="mist">
            <SectionTitle>Attribution and licence.</SectionTitle>
            <Prose>
              <p>
                Fine-tuned from Qwen3-4B-Instruct-2507. We did not train that base and do
                not present it as ours. The controller is the contribution, and it is
                built to move to another base.
              </p>
              <p>Released under Apache 2.0. No private or user data was used.</p>
            </Prose>
            <Citation
              bibtex={BIBTEX}
              meta={[
                { label: "Developed by", value: "SHV Groups Pvt. Ltd." },
                { label: "Base model", value: "Qwen/Qwen3-4B-Instruct-2507" },
                { label: "Licence", value: "Apache 2.0" },
                { label: "Paper", value: "Coming soon" },
              ]}
            />
          </Band>
        </>
      )}
    </>
  );
}
