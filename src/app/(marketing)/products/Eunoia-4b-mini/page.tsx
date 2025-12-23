import Image from "next/image";
import Link from "next/link";

export default function Eunoia4BMiniPage() {
  return (
    <main className="w-full bg-white text-black">
      {/* Main content container */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Eunoia-4B-Mini
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600">
            An open-source foundation model for long-horizon reasoning.
          </p>

          {/* Hero Image */}
          <div className="w-full mt-6">
            <Image
              src="/products/4b-mini.png"
              alt="Eunoia-4B-Mini model visualization"
              width={1200}
              height={600}
              className="w-full h-auto rounded-xl"
              priority
            />
          </div>

          {/* Overview */}
          <div className="mt-10 flex flex-col gap-6">
            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              <strong>Eunoia-4B-Mini</strong> is the first open-source model released under the
              Eunoia research program by SHV Groups. It is designed to explore how
              reasoning unfolds when intelligence is constrained by efficiency rather
              than scale.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Instead of pursuing parameter count as a proxy for intelligence,
              Eunoia-4B-Mini focuses on <em>reasoning continuity</em> — the ability to
              maintain coherent, multi-step thought across extended contexts.
            </p>
          </div>

          {/* Philosophy */}
          <div className="mt-12 flex flex-col gap-6">
            <h2 className="text-2xl font-semibold">
              Why Eunoia-4B-Mini Exists
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              The modern AI ecosystem is dominated by large models that perform
              exceptionally well on short-horizon tasks, yet often degrade when
              required to plan, reason, or adapt across longer sequences of thought.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Eunoia-4B-Mini challenges this trajectory. It is intentionally compact,
              intentionally constrained, and intentionally open — allowing researchers
              to study where reasoning breaks, where it persists, and how it can be
              improved without brute force scaling.
            </p>
          </div>

          {/* Capabilities */}
          <div className="mt-12 flex flex-col gap-6">
            <h2 className="text-2xl font-semibold">
              Design Intent & Capabilities
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              At approximately four billion parameters, Eunoia-4B-Mini occupies a
              deliberate middle ground. It is large enough to express structured
              reasoning, yet small enough to remain reproducible, inspectable, and
              adaptable by the broader research community.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              The model is well-suited for experimentation in long-context reasoning,
              sequential decision-making, analytical tasks, and agent-based systems
              where persistence of thought matters more than surface fluency.
            </p>
          </div>

          {/* Open Source */}
          <div className="mt-12 flex flex-col gap-6">
            <h2 className="text-2xl font-semibold">
              Open-Source & Responsible by Design
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Eunoia-4B-Mini is released under an Apache-2.0 license as part of SHV
              Groups’ commitment to open research and responsible AI development.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              This model is intended for research, experimentation, and further
              fine-tuning. Outputs should be evaluated critically, and the model
              should not be treated as an authoritative or autonomous decision-maker.
            </p>
          </div>

          {/* Hugging Face Link Box */}
          <div className="mt-14 w-full flex justify-center">
            <Link
              href="https://huggingface.co/shvgroups/Eunoia-4B-mini"
              target="_blank"
              className="flex items-center gap-4 border border-gray-200 rounded-xl px-6 py-4 hover:bg-gray-50 transition"
            >
              <Image
                src="/products/Hugging_Face.jpg"
                alt="Hugging Face logo"
                width={147}
                height={147}
              />
              <p className="text-base md:text-lg leading-relaxed text-gray-800">
                View Eunoia-4B-Mini on Hugging Face
              </p>
            </Link>
          </div>

          {/* Closing */}
          <div className="mt-16 flex flex-col gap-6">
            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              Eunoia-4B-Mini represents the first step in a broader research journey.
              It is not positioned as a final system, but as a foundation for learning
              how intelligence reasons, persists, and evolves under constraint.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              This release marks SHV Groups’ commitment to democratizing AI research
              — not by hiding intelligence behind closed systems, but by building
              openly, carefully, and responsibly.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
