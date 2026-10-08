// src/content/tulips.ts
//
// All Project Tulips copy. Written long, written plainly, and written to be
// held against us later.
//
// EDITORIAL RULES FOR THIS FILE
//   · No claim of membership, partnership or endorsement that does not exist.
//     A committee page listing institutions who have not joined is the single
//     fastest way to lose the people it is trying to attract.
//   · Numbers only where we can cite them. Where public figures are missing,
//     say so, because the absence is part of the argument.
//   · No em dashes.

export const TULIPS_INTRO = {
  kicker: "Eunoia Foundation, AGI Safety and Alignment Committee",
  title: "Project Tulips",
  lede:
    "A committee set up around two questions that are usually kept apart: whether advanced AI ends up serving people or standing in for them, and what building it costs the planet in the meantime.",
};

/** Sections of the main /tulips page, in order. */
export const TULIPS_SECTIONS: {
  heading: string;
  paras: string[];
  points?: string[];
}[] = [
  {
    heading: "The name",
    paras: [
      "Tulips mark a new beginning. They come up first, before the ground has finished thawing, and they come up in places nobody planted them that year.",
      "The committee is named for that and not for the other thing tulips are known for. Tulip mania is the standard example of a market losing its grip on value, and a fair amount of current commentary argues that AI is doing something similar. We are aware of the reading. We are choosing the older meaning.",
      "The work began with a conversation rather than a strategy document. Someone we care about said she was frightened of being replaced by these systems. Not in the abstract, and not as a policy position. She meant her own work, and she was not wrong to be worried, because nothing about how this technology is being built at the moment is designed to reassure her.",
      "That is the question the committee exists to answer, and it is a better starting point than any roadmap would have been. If what we build cannot be explained to the person who asked, it is not finished.",
    ],
  },
  // Plainer alternative, if you would rather leave the origin out entirely.
  // Replace the block above with this one:
  //
  // {
  //   heading: "The name",
  //   paras: [
  //     "Tulips mark a new beginning. They come up first, before the ground has
  //      finished thawing, and this committee is a beginning rather than a
  //      continuation of anything.",
  //     "The committee is named for that and not for the other thing tulips are
  //      known for. Tulip mania is the standard example of a market losing its
  //      grip on value, and a fair amount of current commentary argues that AI
  //      is doing something similar. We are aware of the reading. We are
  //      choosing the older meaning.",
  //   ],
  // },
  {
    heading: "A catalyst, not a substitute",
    paras: [
      "Most public argument about advanced AI is an argument about replacement. Which occupations go first, how quickly, and what happens to the people in them. That framing has become so common that it now reads as a forecast rather than what it is, which is a choice being made repeatedly by the people building these systems.",
      "A system that helps a researcher test an idea and a system that replaces the researcher can be built out of the same underlying work. What separates them is what the builder optimises for, what they measure, and what they decline to ship. Those are decisions, and decisions can be examined.",
      "Our position is that the useful thing to compress is the distance between having a good idea and knowing whether it was right. In most fields that distance is measured in years, and most of it is not thinking. It is waiting for results, reading work that has already been done, repeating what someone else has repeated, and finding out late that a promising direction was closed off by a paper published in 2009.",
      "A system that removes that overhead leaves the person holding the parts that matter: the question, the judgement about what is worth trying, and the responsibility for the answer. That is the shape we want, and it is not the default outcome. It has to be chosen deliberately and defended when it costs something.",
    ],
  },
  {
    heading: "The cost that rarely appears in the alignment conversation",
    paras: [
      "Alignment discussion tends to concern what a system does once it works. The committee is also concerned with what it takes to get there.",
      "Training and serving large models consumes electricity at industrial scale, and the cooling that makes it possible consumes fresh water, frequently in regions that are already short of it. Data centres are being sited faster than the grids and water systems around them are being planned. These are local costs, paid by people who did not choose them and who are not usually asked.",
      "The honest position is that we cannot currently tell you the size of that cost with any precision, and neither can anyone else outside the operators. Most facilities do not publish per model energy figures. Water withdrawal is often reported at company level, if at all, and rarely by site. Efficiency is usually quoted as a ratio that excludes the workload itself.",
      "That gap is not a footnote to the problem. It is one of the committee's four pieces of work, because a cost nobody measures is a cost nobody manages.",
    ],
  },
  {
    heading: "Small impact, high capability",
    paras: [
      "The prevailing assumption is that capability follows scale, so the environmental cost is the price of progress and the only question is who pays it. We think that assumption deserves to be tested rather than inherited.",
      "Our own research programme is built on the opposite bet. Eunoia Omega targets abstract and interactive reasoning under 450 million parameters with no language pretraining, on the argument that what confers capability is the form of the representation rather than the size of the model that produces it. Our long horizon reasoning layer improves what a model already does instead of replacing it with a larger one.",
      "Neither of those is proven. Both are stated in advance with the conditions under which we would abandon them. We raise them here only to say that the committee is not asking the field for restraint we are unwilling to attempt ourselves.",
      "The target we would like to see treated as a research goal, rather than as a constraint to apologise for, is capability per unit of energy. It is measurable, it is comparable, and it is currently nobody's headline number.",
    ],
  },
  {
    heading: "What the committee does",
    paras: [
      "Four workstreams. Each has an output that can be checked by someone outside the committee, because a body whose only product is a position statement is difficult to distinguish from a body that does nothing.",
    ],
    points: [
      "Measurement and disclosure. A common method for reporting energy and water per training run and per million inferences, written so that two labs using it produce comparable numbers.",
      "Efficiency research. Shared benchmarks for capability per unit of energy, and published results from small model work, including results that fail.",
      "Deployment standards. Written guidance on which categories of decision should keep a human as the decision maker rather than as a reviewer of a recommendation, and what that requires in practice.",
      "Policy engagement. Working with governments while rules are being drafted rather than responding to them afterwards, and saying publicly what we told them.",
    ],
  },
  {
    heading: "Who the committee is for",
    paras: [
      "The problems above cross institutions, so the committee is built to cross them too. We are looking for people from government and regulation, from other laboratories including ones that disagree with us, from universities, from the energy and water sectors whose infrastructure this runs on, and from engineering, where most of the decisions that matter are actually made.",
      "We would rather have a member who thinks our efficiency thesis is wrong and can say why than a member who agrees with all of it. A committee that reaches consensus quickly is usually a committee that selected for agreement.",
    ],
  },
  {
    heading: "Where this stands today",
    paras: [
      "Project Tulips is new. The charter is published, the workstreams are defined, and applications are open. We have no completed outputs to show yet.",
      "We are not listing member institutions, advisers or endorsements, because doing so before they exist is the fastest way to lose the people we want. When there are members, this page will name them. When there are outputs, they will be published in full, including the ones that did not reach a conclusion.",
    ],
  },
];

/** The charter, at /tulips/charter. */
export const CHARTER_INTRO = {
  kicker: "Project Tulips",
  title: "Charter",
  lede:
    "What the committee is for, what it commits to, what it refuses, and how it can be held to both. Version 1.0, in effect from publication.",
};

export const CHARTER: { n: string; title: string; paras: string[] }[] = [
  {
    n: "01",
    title: "Purpose",
    paras: [
      "The committee exists to keep the safety of advanced AI and the material cost of building it in the same conversation. Both are commonly treated as separate specialisms, discussed by different people in different rooms, and the result is that progress on one is regularly used to excuse the other.",
      "Its purpose is to produce work that a person outside the committee can check: measurement methods, benchmark results, written standards, and a public record of what was said to policymakers.",
    ],
  },
  {
    n: "02",
    title: "Definitions",
    paras: [
      "Catalyst. A system is acting as a catalyst when it reduces the effort required to reach an outcome that a person has chosen, while leaving the choice, the judgement and the responsibility with that person. A system that selects the outcome is not acting as a catalyst, regardless of how it is described.",
      "Human decision maker. A person is the decision maker when they can reach a different conclusion than the system without penalty, have the information required to do so, and have the time to use it. A person who can only approve or reject a recommendation is a reviewer, not a decision maker, and the committee treats the two as different.",
      "Material cost. Electricity, fresh water, land, and hardware, measured at the site where they are consumed rather than netted off against purchases made elsewhere.",
    ],
  },
  {
    n: "03",
    title: "Commitments",
    paras: [
      "The committee commits to publishing its methods in full, including the parts that make its own results look worse.",
      "It commits to publishing negative results from its efficiency research. A benchmark that fails to show the effect we expected is a finding, and withholding it would make every other number the committee reports worth less.",
      "It commits to publishing the substance of what it says to governments and regulators within a reasonable period, so that its policy work can be examined by the people it affects.",
      "It commits to stating what it does not know. Where reliable figures do not exist, the committee will say so rather than produce an estimate that will later be quoted as a measurement.",
    ],
  },
  {
    n: "04",
    title: "Refusals",
    paras: [
      "The committee will not endorse systems designed to remove a human decision maker from decisions that materially affect a person's liberty, health, livelihood or safety.",
      "It will not accept membership or funding conditioned on a finding, on the suppression of a finding, or on advance approval of what it publishes.",
      "It will not list an institution, adviser or endorsement that has not agreed in writing.",
      "It will not describe a target as an achievement. Where this document or the committee's other work states an intention, it will be marked as an intention.",
    ],
  },
  {
    n: "05",
    title: "Measurement standard",
    paras: [
      "The committee's first output is a reporting method for the material cost of training and inference. It is intended to be adopted by laboratories other than ours, which means it has to be practical to apply and hard to satisfy selectively.",
      "The method will specify: energy per training run and per million inferences, measured at the facility; fresh water withdrawn and consumed at the site, reported separately, because they are not the same figure and are frequently conflated; the grid carbon intensity at the time of use rather than an annual average, since when a load runs changes what it costs; and the boundary of what is counted, stated explicitly, so that two reports can be compared.",
      "Where a laboratory cannot report a figure, the method requires it to say which figure is missing and why, rather than omitting the line.",
    ],
  },
  {
    n: "06",
    title: "Membership and independence",
    paras: [
      "Members serve as individuals. An institution may support a member's participation, but the member's positions are their own and the committee does not claim institutional endorsement from an individual's membership.",
      "The committee is convened by the Eunoia Foundation and its work is not subject to approval by SHV Groups. A committee assembled by a laboratory to examine the laboratory's own field carries an obvious problem, and the only workable answer is that its outputs are checkable by people who do not work for us.",
      "Members may publish dissent. Where the committee issues a finding that a member disagrees with, the disagreement is published alongside it and attributed.",
    ],
  },
  {
    n: "07",
    title: "Conflicts of interest",
    paras: [
      "Members declare commercial interests in the systems, facilities or policies under discussion, and declarations are published with the membership list.",
      "A declared interest does not disqualify a member. Much of the relevant expertise sits inside the organisations whose work is being examined, and excluding it would leave the committee talking to itself. An undeclared interest does disqualify.",
    ],
  },
  {
    n: "08",
    title: "Publication",
    paras: [
      "Outputs are published openly and without registration. Methods, data and the code used to produce results are released together, because a method published without the means to reproduce it is a claim rather than a contribution.",
      "Where material cannot be released for reasons of safety or third party confidentiality, the committee states what is withheld and on what grounds.",
    ],
  },
  {
    n: "09",
    title: "Review",
    paras: [
      "This charter is reviewed annually and whenever a member formally requests it. Amendments are published with the reasoning, and previous versions remain available.",
      "The committee will state each year what it said it would do, what it did, and what it did not get to. A body that reports only its completed work is reporting selectively.",
    ],
  },
  {
    n: "10",
    title: "Status",
    paras: [
      "Version 1.0, in effect from publication. The committee is newly formed. It has no completed outputs, no published measurement standard, and no member list, because it has not yet finished assembling one.",
      "Everything in this document describes what the committee is for and what it has bound itself to. None of it describes what it has achieved.",
    ],
  },
];

/** Application page at /tulips/join. */
export const JOIN_INTRO = {
  kicker: "Project Tulips",
  title: "Join the committee",
  lede:
    "Membership is open by application. Contribution does not require membership, and the working groups are open to anyone willing to do the work.",
};

export const JOIN_TRACKS = [
  {
    title: "Member",
    body:
      "Full participation in one or more workstreams, a vote on committee findings, and the standing to publish dissent when you disagree with one. Members serve as individuals rather than as representatives of an employer.",
    commitment: "Roughly four hours a month, plus two longer sessions a year",
    who:
      "Researchers, engineers, regulators, policy specialists, and people from the energy and water sectors whose infrastructure this depends on.",
  },
  {
    title: "Contributor",
    body:
      "Work on a specific output without joining the committee. Most of what the committee produces is built this way: a measurement method needs people who have actually metered a facility, and a deployment standard needs people who have shipped one.",
    commitment: "Whatever the piece of work takes",
    who: "Anyone who can do the work. No affiliation required.",
  },
  {
    title: "Reviewer",
    body:
      "Read drafts before publication and say where they are wrong. This is the least glamorous track and probably the most useful one, since the committee's credibility rests on its outputs surviving people who were not involved in writing them.",
    commitment: "A few hours per draft, a handful of times a year",
    who: "People with relevant expertise and no obligation to be polite about it.",
  },
];

export const JOIN_PROCESS = [
  {
    title: "Send a short note",
    body:
      "Tell us which workstream interests you and what you would bring to it. Two or three paragraphs is plenty. A link to something you have made or written is worth more than a description of your role.",
  },
  {
    title: "A conversation",
    body:
      "A call, usually forty minutes, with one committee member and one person from the relevant workstream. It is a conversation about the work rather than an interview about you.",
  },
  {
    title: "Declaration",
    body:
      "Members declare commercial interests in anything the committee examines. Declarations are published. A declared interest is not a problem; an undeclared one ends the membership.",
  },
  {
    title: "A first piece of work",
    body:
      "Everyone starts on something concrete rather than on a general appointment. It is the fastest way for both sides to find out whether the fit is real.",
  },
];

export const JOIN_NOTES = [
  "We are not looking for names to put on a page. If you are considering this because it would look good somewhere, it is the wrong committee.",
  "Disagreement with our own research position is not a barrier. It is closer to a qualification.",
  "There is no fee, and membership cannot be purchased, sponsored or conditioned on funding.",
];