// src/content/apeiron.ts
//
// Words for the Apeiron page. Rule for this file: what exists is stated as
// fact, what is planned says "planned" next to it, and the launcher is a
// drawing, not a programme. ECAD numbers come from content/ecad.ts, which
// takes them from the paper.

export const APEIRON = {
  name: "Apeiron",
  department: "Department of Cosmology and Astrophysics",
  lede:
    "Apeiron is SHV's space division. Its first paper gives astronomers a way to claim a discovery in survey data with a stated error rate. Its next goal is to put that kind of judgement on board a satellite.",
  summary: "Cosmology, astrophysics, and AI that can be trusted with the sky.",
};

/** frames for the EO-1 illustration: cut from NASA's Blue Marble, cloud cover measured from the pixels */
export const EO_TILES = [
  { src: "/space/tiles/t0.jpg", cloud: 0.51 },
  { src: "/space/tiles/t1.jpg", cloud: 0.71 },
  { src: "/space/tiles/t2.jpg", cloud: 0.63 },
  { src: "/space/tiles/t3.jpg", cloud: 0.41 },
  { src: "/space/tiles/t4.jpg", cloud: 0.15 },
  { src: "/space/tiles/t5.jpg", cloud: 0.77 },
  { src: "/space/tiles/t6.jpg", cloud: 0.12 },
  { src: "/space/tiles/t7.jpg", cloud: 0.03 },
  { src: "/space/tiles/t8.jpg", cloud: 0.18 },
  { src: "/space/tiles/t9.jpg", cloud: 0.43 },
  { src: "/space/tiles/t10.jpg", cloud: 0.04 },
  { src: "/space/tiles/t11.jpg", cloud: 0.04 },
];
export const EO_THRESHOLD = 0.3;

export const DEEP_NOTES = [
  { x: 42.9, y: 38.2, title: "A star in our own galaxy", body: "Its spikes are made by Webb's mirror and struts, not by the sky. Telling the instrument apart from the sky is the first thing ECAD has to do." },
  { x: 59.8, y: 26.4, title: "Light bent by gravity", body: "Galaxies far behind the cluster, stretched into arcs by its mass. Strong lenses were one of the four kinds of object in our simulation." },
  { x: 71.1, y: 56.8, title: "One of thousands", body: "Most sources in a field like this will never be looked at closely by a person. That is why a ranking needs an error rate before it can become a claim." },
];

export const ROADMAP = [
  {
    when: "Now",
    status: "Active",
    title: "ECAD, version 1.1",
    body: "Published on 2 November 2026 with its full simulation study. The simulation is available to researchers on request.",
    href: "/research/ecad",
  },
  {
    when: "Next",
    status: "Planned",
    title: "ECAD on real survey data",
    body: "Running the method on archival telescope data, with the analysis plan written down and published before we look at the results.",
  },
  {
    when: "Later",
    status: "Planned",
    title: "EO-1 concept study",
    body: "A small Earth-observation satellite that runs a vision model on board and sends home only the frames worth sending, with a record of everything it held back.",
  },
];

export const CREDITS: [string, string][] = [
  ["Night sky: Deep Star Maps 2020", "NASA's Scientific Visualization Studio"],
  ["Earth by day: Blue Marble", "NASA Goddard Space Flight Center, Reto Stöckli"],
  ["Earth at night: Black Marble", "NASA Earth Observatory"],
  ["Webb's first deep field, SMACS 0723", "NASA, ESA, CSA, STScI"],
  ["Observatory, launcher, satellite and launch site", "Modelled by SHV Groups for this page"],
];
