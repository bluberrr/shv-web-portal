// src/content/legal/types.ts
// The shape every legal document is written in. The page template renders
// any document in this shape, so a new policy is a new content file only.

export type LegalBlock =
  | { kind: "p"; text: string }
  /** Sub-heading inside a section, numbered automatically (4.1, 4.2 ...). */
  | { kind: "h"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "table"; head: string[]; rows: string[][] }
  /** Set apart and emphasised. Use for disclaimers that must be conspicuous. */
  | { kind: "notice"; text: string };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  kicker: string;
  title: string;
  intro: string;
  effective: string;
  /** Plain-language summary shown before the document. Not binding. */
  summary: string[];
  sections: LegalSection[];
};