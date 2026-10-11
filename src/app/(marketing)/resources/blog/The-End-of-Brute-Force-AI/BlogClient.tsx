// D:\shv-groups-website\src\app\(marketing)\resources\blog\The-End-of-Brute-Force-AI\BlogClient.tsx

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Moon, Sun } from "lucide-react";

export default function AIFutureBlogPage() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  const authorName = "Shaurya Verma";
  const authorTitle = "Founder, SHV Groups";
  const dateStr = "New Delhi, India · March 13, 2026";

  useEffect(() => {
    const saved = localStorage.getItem("blog-theme");
    if (saved) {
      setDark(saved === "dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDark(prefersDark);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("blog-theme", dark ? "dark" : "light");
    }
  }, [dark, mounted]);

  if (!mounted) return null;

  return (
    <main className={`${dark ? "bg-neutral-950 text-neutral-200" : "bg-white text-neutral-900"} font-sans transition-colors duration-300`}>

      {/* Toggle */}
      <div className="max-w-3xl mx-auto pt-6 flex justify-end px-6">
        <button
          onClick={() => setDark(!dark)}
          className={`p-2 rounded-full border transition ${
            dark ? "border-neutral-700 hover:bg-neutral-800" : "border-neutral-300 hover:bg-neutral-100"
          }`}
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          <div className="flex flex-col gap-4">
            <h1 className={`text-2xl font-semibold ${dark ? "text-white" : "text-neutral-900"}`}>
              The End of Brute Force: Why the Future of AI Isn't Bigger Models
            </h1>

            <p className={dark ? "text-neutral-400" : "text-neutral-500"}>
              (And Why We're Betting on 25.2 Million Parameters)
            </p>

            <div>
              <p className={`text-sm font-medium ${dark ? "text-neutral-200" : "text-neutral-900"}`}>
                {authorName}
              </p>

              <p className={dark ? "text-neutral-400" : "text-neutral-500"}>
                {authorTitle}
              </p>
            </div>

            <p className="text-sm text-neutral-500">{dateStr}</p>
          </div>

          <div className="flex justify-end">
            <Image
              src="/graphics/IMG_20260313_213907_279.png"
              alt="AI architecture vs brute force compute"
              width={360}
              height={420}
              className={`object-contain ${dark ? "brightness-90" : ""}`}
            />
          </div>

        </div>
      </section>

      {/* Blog Content */}
      <section className="px-6 pb-24">
        <div className={`max-w-2xl mx-auto flex flex-col gap-7 leading-relaxed text-[17px] ${dark ? "text-neutral-300" : "text-neutral-700"}`}>

          <p>
            It was around 2 AM a few nights ago. I was staring at my terminal, waiting for some bare-metal Rust code to compile for Eunoia Raiden's execution sandbox, and to kill time, I had a tab open pinging the API of one of the current "frontier" massive language models.
          </p>

          <p>
            Just for fun, I fed it a deceptively simple spatial logic puzzle from the ARC-AGI dataset. You know the type: a 2D grid where a few colored pixels move according to a hidden underlying rule. A sharp ten-year-old can figure it out with a pencil and paper in about three minutes.
          </p>

          <p>
            I hit enter. Somewhere in a massive, liquid-cooled data center, thousands of H100 GPUs spun up. The model guzzled enough electricity to run a small neighborhood, crunched through hundreds of billions of parameters, and confidently spat out a beautifully formatted, grammatically flawless... completely wrong answer.
          </p>

          <p>
            It was like watching a Shakespearean actor confidently walk full-speed into a glass door.
          </p>

          <p>
            I just sat there laughing in the blue light of my monitor. But it was one of those quiet moments where the sheer absurdity of the current AI industry suddenly hits you over the head. We are living in an era where everyone is utterly obsessed with size. The dogma right now is simple: just throw more data at it, build a bigger cluster, and eventually, the model will magically wake up and understand the universe.
          </p>

          <p>
            But here's the reality nobody likes to talk about when they're raising billions of dollars: we are currently just brute-forcing intelligence.
          </p>

          <h2 className={`text-2xl font-semibold mt-8 ${dark ? "text-white" : "text-neutral-900"}`}>
            The Illusion of Scaling Laws
          </h2>

          <p>
            Don't get me wrong, next-token prediction is a beautiful piece of statistical engineering. When you scale a Transformer from 100 billion to a trillion parameters, you get a system that has essentially achieved lossy compression of the entire internet. It can write boilerplate code, draft emails, and simulate a conversation flawlessly.
          </p>

          <p>
            But we are mistaking a model's ability to pattern-match its way through the latent space for actual reasoning.
          </p>

          <p>
            Large Language Models are the ultimate System 1 thinkers. They are fast, instinctive, and rely entirely on what they've seen before. But the second you give them a truly novel problem, an Out-of-Distribution task that requires System 2 thinking, genuine logical synthesis, and deliberative search, the trillion-parameter giants fall flat on their faces. They haven't learned how to think; they've just memorized the answers to the test.
          </p>

          <p>
            A model that needs a localized nuclear reactor to fail a basic spatial reasoning task isn't intelligent. It's a statistical mirror, vast, impressive, and completely hollow at its core.
          </p>

          <h2 className={`text-2xl font-semibold mt-8 ${dark ? "text-white" : "text-neutral-900"}`}>
            The SHV Groups Approach: Architecture Over Compute
          </h2>

          <p>
            Look, I'm 19. I am building SHV Groups because I genuinely believe the current trajectory of deep learning is a dead end for true general intelligence. I don't have a billion-dollar supercomputer cluster sitting in a warehouse somewhere. But honestly? I wouldn't want to build that way even if I could.
          </p>

          <p>
            The future of AGI isn't going to come from bloated, energy-hungry monoliths. It's going to come from algorithmic elegance and perfect wiring.
          </p>

          <p>
            Right now, we are building Eunoia Raiden, our Universal Inductive Engine, aimed squarely at achieving the highest score on the ARC-AGI benchmark.
          </p>

          <p>
            Do you know how many parameters it has? 25.2 million.
          </p>

          <p>
            To the big AI labs, 25 million parameters is a rounding error. They accidentally zero out 25 million parameters during distributed training before their morning coffee. But for us, it is entirely intentional. It's the difference between buying a massive, gas-guzzling monster truck to get through traffic, and engineering a perfectly tuned Formula 1 car.
          </p>

          <p>
            Here is why we can punch so far above our weight class:
          </p>

          <h3 className={`text-xl font-semibold mt-6 ${dark ? "text-white" : "text-neutral-900"}`}>
            1. GNN Perception Over Flattened Tokens
          </h3>

          <p>
            If you want a model to understand a 2D grid, flattening it into a 1D sequence of tokens and praying the attention mechanism figures out the spatial geometry is mathematically masochistic. We use Graph Neural Networks for our perception layer. We treat objects as nodes and their relationships as edges. We are building the inductive bias of spatial reality directly into the architecture.
          </p>

          <h3 className={`text-xl font-semibold mt-6 ${dark ? "text-white" : "text-neutral-900"}`}>
            2. The Slot Bottleneck
          </h3>

          <p>
            If you give a neural network infinite bandwidth, it gets lazy and memorizes. If you constrain it, it is forced to abstract. By using a Slot Bottleneck, we force the network to compress incoming information into distinct, object-centric representations. It learns what an object actually is, rather than just seeing a sea of pixels.
          </p>

          <h3 className={`text-xl font-semibold mt-6 ${dark ? "text-white" : "text-neutral-900"}`}>
            3. The Inductive Core & Deliberative Search
          </h3>

          <p>
            This is the holy grail. LLMs fail at ARC because they don't search for an answer; they just predict it in a single forward pass. Eunoia Raiden uses an Inductive Core paired with Monte Carlo Tree Search rollouts. When faced with a novel problem, the model actively searches through a tree of possible logical operations to find the rule that fits. AlphaGo proved this works for Go. We are proving it works for logic itself.
          </p>

          <h3 className={`text-xl font-semibold mt-6 ${dark ? "text-white" : "text-neutral-900"}`}>
            4. The Bare-Metal Rust Sandbox
          </h3>

          <p>
            Here is where the engineering gets brutal. If you try to run thousands of Monte Carlo Tree Search rollouts per second in Python, the Global Interpreter Lock is going to laugh in your face. The overhead will kill you. To make Eunoia Raiden work, we had to build a custom, bare-metal Rust execution sandbox. Zero-cost abstractions aren't just a meme; they are a survival requirement when you are operating in microseconds, not milliseconds.
          </p>

          <h2 className={`text-2xl font-semibold mt-8 ${dark ? "text-white" : "text-neutral-900"}`}>
            The Bigger Picture
          </h2>

          <p>
            Eunoia Raiden is our proof of concept. But the philosophy doesn't stop there.
          </p>

          <p>
            We are also developing Apeiron, a 4.2 billion parameter foundational research language model. Even at that scale, the principle holds: every architectural decision is made with surgical intent. We are not scaling Apeiron because we believe size is the answer. We are scaling it because certain research tasks demand a larger representational canvas, and we intend to fill that canvas precisely, not wastefully.
          </p>

          <p>
            When Eunoia Raiden goes into training, it won't require a data center for six months. We are prepping a highly targeted run on a single A100 GPU for 4 to 5 days, using highly curated synthetic and official ARC-AGI datasets. Because if your architecture is mathematically sound, and your wiring is perfect down to the microscopic level, you don't need petabytes of noise to teach it how to think.
          </p>

          <p>
            The human brain runs on roughly 20 watts of power. It doesn't win because it's the biggest thing in the room. It wins because it is wired correctly.
          </p>

          <p>
            The era of throwing compute at problems and calling it progress is drawing to a close. The researchers who will define the next decade of AI aren't the ones with the biggest clusters; they're the ones asking the harder question: what is the minimum elegant structure required for a machine to genuinely reason?
          </p>

          <p>
            That question is what gets me out of bed in the morning. That question is what SHV Groups is built on.
          </p>

          <p>
            Now, if you'll excuse me, my Rust code finally finished compiling.
          </p>

          <p className={`font-medium ${dark ? "text-white" : "text-neutral-900"}`}>
            Time to get back to work.
          </p>

           <p className={`text-sm font-medium ${dark ? "text-neutral-200" : "text-neutral-900"}`}>
                bluberr signing out
              </p>

        </div>
      </section>

    </main>
  );
}