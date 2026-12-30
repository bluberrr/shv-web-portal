// src/content/catalyst-photos.ts
//
// The photographs on the Catalyst page. All are from Unsplash, free to use
// under the Unsplash licence, served from Unsplash's own image CDN at the
// size each screen needs. Credits are shown at the foot of the page.

export type Photo = { key: string; w: number; h: number; alt: string; by: string };

export const PHOTOS = {
  earth26: { key: "1663160055679-7b7fecb4468f", w: 1600, h: 667, alt: "The night side of Earth from space, cities lit", by: "Kamran Abdullayev" },
  cock34: { key: "1789375697102-ed5b62db7cf6", w: 1600, h: 2400, alt: "Two pilots working the controls in an airliner cockpit", by: "Benjamin Chambon" },
  chess41: { key: "1571236207041-5fb70cec466e", w: 1600, h: 2400, alt: "A hand moving a chess piece", by: "Mesh" },
  micro0: { key: "1630959305606-3123a081dada", w: 1600, h: 2400, alt: "A researcher at a microscope, in silhouette against blue light", by: "National Cancer Institute" },
  night20: { key: "1766021736652-f6593f02cc7a", w: 1600, h: 1065, alt: "Two people working together at a computer late at night", by: "blue sky" },
  hack39: { key: "1637073849667-91120a924221", w: 1600, h: 1067, alt: "Two developers reading code together", by: "Flipsnack" },
  murm0: { key: "1516434233442-0c69c369b66d", w: 1600, h: 1067, alt: "A murmuration of starlings, thousands of birds moving as one over a reed bed at dusk", by: "James Wainscoat" },
  scope40: { key: "1717228359912-e2f6401df18f", w: 1600, h: 2400, alt: "A telescope on a tripod in a field under the Milky Way", by: "Akbar Nemati" },
  // the partners page
  cables: { key: "1558494949-ef010cbdcc31", w: 1600, h: 2400, alt: "Network cables patched into a server rack", by: "Taylor Vick" },
  chalk: { key: "1758685848697-b5fb55f87407", w: 1600, h: 1067, alt: "A hand writing mathematical formulas on a blackboard in chalk", by: "Vitaly Gariev" },
  shelves: { key: "1577035474912-ea9375d9318d", w: 1600, h: 1067, alt: "Books on shelves in low light", by: "Francesco Ungaro" },
  hall: { key: "1678653021053-33dae7ea8fda", w: 1600, h: 1067, alt: "A large auditorium with rows of empty seats", by: "Andreas Burau" },
} satisfies Record<string, Photo>;

export type PhotoName = keyof typeof PHOTOS;

const WIDTHS = [480, 800, 1200, 1600, 2200];

/** An Unsplash CDN address for a photo at a given width. */
export function photoUrl(p: Photo, w: number, q = 72) {
  return `https://images.unsplash.com/photo-${p.key}?auto=format&fit=max&w=${w}&q=${q}`;
}

/** srcset for a photo, never asking for more pixels than the original has. */
export function photoSrcSet(p: Photo) {
  return WIDTHS.filter((w) => w <= p.w * 2).map((w) => `${photoUrl(p, w)} ${w}w`).join(", ");
}
