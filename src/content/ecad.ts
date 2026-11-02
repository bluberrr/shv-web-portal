// src/content/ecad.ts
//
// Everything on the ECAD release page. Every number here comes from the
// paper (v1.1, doi:10.5281/zenodo.23883469) and its results files. Change a
// number only if the paper changes.

export const ECAD = {
  doi: "10.5281/zenodo.23883469",
  zenodo: "https://zenodo.org/records/23883469",
  pdf: "/research/ecad/ECAD-Apeiron-SHV-Groups-v1.1.pdf",
  requestAccess:
    "mailto:contact@shvgroups.com?subject=ECAD%20simulation%20access%20request&body=Name%3A%0AInstitution%3A%0AHow%20you%20plan%20to%20use%20the%20simulation%3A%0A",
  published: "2026-11-02",
  title: "Evidence-Carrying Anomaly Discovery",
  lede:
    "Machine learning can now rank every source in a telescope survey by how unusual it looks. A ranking is not a discovery. ECAD is a method for deciding when an unusual object can be claimed, with a stated error rate and an evidence trail anyone can check.",
};

export const ECAD_SPECS = [
  { label: "Published", value: "2 November 2026" },
  { label: "Version", value: "1.1" },
  { label: "Type", value: "Methods paper, simulation study" },
  { label: "Department", value: "Apeiron, DoCA" },
  { label: "Licence", value: "CC BY 4.0" },
  { label: "Simulated sources", value: "116,800" },
];

export const ECAD_GAPS = [
  {
    title: "No error control",
    body: "Searches report how many flagged objects experts later confirmed. None says in advance how many of its claims are expected to be wrong.",
  },
  {
    title: "Artifacts are judged by eye",
    body: "Cosmic rays, ghosts and satellite trails can look unusual. Nothing formally requires a candidate to appear in more than one independent exposure.",
  },
  {
    title: "No evidence standard",
    body: "A flag arrives as an image and a score. The provenance, calibration and review history another team would need to check the claim are rarely attached.",
  },
];

export const ECAD_STEPS = [
  {
    title: "Gate every view the same way",
    body: "One data-quality rule, which never looks at the anomaly score, is applied identically to the reference population and to the sources being tested. A view that fails carries no evidence.",
  },
  {
    title: "Compare like with like",
    body: "Each view is scored and turned into a conformal p-value against reference views taken in the same observing conditions: same instrument, depth and image sharpness.",
  },
  {
    title: "Require replication",
    body: "A partial-conjunction test asks whether a source is unusual in at least two independent groups of observations. An artifact in one exposure cannot pass on its own.",
  },
  {
    title: "Control false discoveries",
    body: "The Benjamini-Hochberg procedure across all sources keeps the expected share of false claims below a level fixed in advance.",
  },
  {
    title: "Separate known from unexplained",
    body: "A class-conditional test checks each candidate against every known class, with a stated rate at which a known object is wrongly called new.",
  },
  {
    title: "Attach the evidence",
    body: "Every candidate carries a hashed, versioned bundle and one of five levels, from statistical flag (L0) to physically confirmed (L4).",
  },
];

export const ECAD_RESULTS = [
  { label: "False discoveries at L2, target 10%", value: "1.5%" },
  { label: "Claims made with no anomalies present", value: "0 in 200 runs" },
  { label: "Single-exposure artifacts reaching L2", value: "0.03%" },
  { label: "Real anomalies in the top 100", value: "95%" },
];

export const ECAD_FAILURES = [
  {
    title: "The reference set was far too small",
    body: "Version 1.0 asked for 1,000 reference views per stratum. That cannot resolve the prevalences real searches face. The new rule sizes the reference to the rarity of the objects sought.",
  },
  {
    title: "Artifacts in the reference cost most of the power",
    body: "With a realistic reference population, recall fell from 0.185 to 0.063. Symmetric data-quality gating restored it to 0.155 without loosening error control.",
  },
  {
    title: "The rule for unexplained objects never fired",
    body: "The original test called nothing unexplained, not even objects built to be new. The replacement flags 35% of them while keeping known classes near the intended 5%.",
  },
];

export const ECAD_REHEARSAL: [string, string, string][] = [
  ["P1 False discovery rate", "0.5%, 1.5%, 3.0% at targets of 5, 10, 20%", "Pass"],
  ["P2 Artifact suppression", "0.03% reach L2, 91% fewer than L1", "Pass"],
  ["P3 Power by class", "Rings 0.51, mergers 0.50, new objects 0.59, lenses 0.12", "Fail for lenses"],
  ["P5 Purity against ECAD-L1", "94.8% against 90.0%, a gain of 4.8 points", "Fail, needs 10"],
  ["P6 Calibration", "No anti-conservative stratum in 50 runs", "Pass, one-sided"],
  ["P7 Known-class error", "At most 5.3% at a 5% target", "Pass"],
];

export const ECAD_NEXT = [
  {
    title: "Register the protocol",
    body: "The evaluation plan, its thresholds and the conditions for abandoning the approach are deposited with a timestamp before any real data are opened.",
  },
  {
    title: "Build and audit the reference",
    body: "Reference populations sized by the design rule, and a random audit of their purity, since that sets the rarest object the search can claim.",
  },
  {
    title: "Run on public archives",
    body: "Hubble, JWST (COSMOS-Web, JADES, CEERS), Euclid Q1 and Rubin Data Preview 1, with Roman added once its data are public.",
  },
  {
    title: "Publish whichever way it goes",
    body: "Every criterion, pass or fail, with full tables. Candidates are called unexplained only after two independent expert reviews.",
  },
];

export const ECAD_DISCLOSURE = {
  released: [
    "The full paper, openly licensed",
    "All figures and the numbers behind them",
    "The method, the two conditions and the protocol",
  ],
  retained: [
    "Simulation code and generator seeds",
    "The 116,800-source simulated catalogue",
    "Rendered sample cutouts",
  ],
  note: "Available to researchers on request, and released openly with the confirmatory study.",
};

export const ECAD_BIBTEX = `@misc{verma2026ecad,
  author    = {Verma, Shaurya},
  title     = {Evidence-Carrying Anomaly Discovery: Error-controlled,
               cross-instrument discovery of unusual objects in
               space telescope imaging},
  year      = {2026},
  version   = {1.1},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.23883469},
  url       = {https://doi.org/10.5281/zenodo.23883469}
}`;
