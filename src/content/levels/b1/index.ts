import type { LevelSpec } from "../build.ts";
import { GRAMMAR_1 } from "./grammar-1.ts";
import { GRAMMAR_2 } from "./grammar-2.ts";
import { UNITS_1_4 } from "./units-1-4.ts";
import { UNITS_5_8 } from "./units-5-8.ts";
import { UNITS_9_12 } from "./units-9-12.ts";
import { MORE_WORDS } from "./words.ts";

const RELATED = [
  ["tenses/praeteritum", "clauses/time"],
  ["verbs/zu-infinitive", "konjunktiv/present", "verbs/da-wo-words"],
  ["passive-voice/present", "passive-voice/simple-past", "passive-voice/perfect"],
  ["clauses/relative", "cases/genitive"],
  ["clauses/purpose", "verbs/zu-infinitive"],
  ["tenses/past-perfect", "clauses/time"],
  ["clauses/reasons-results", "verbs/da-wo-words"],
  ["clauses/reasons-results", "verbs/lassen"],
  ["verbs/da-wo-words", "verbs/lassen"],
  ["konjunktiv/present", "konjunktiv/past"],
  ["clauses/relative", "konjunktiv/past"],
  ["passive-voice/modal", "passive-voice/future"],
];

export const B1: LevelSpec = {
  id: "b1",
  rubric: {
    writing: ["Content", "Structure and connectors", "Vocabulary", "Grammar"],
    checklist: [
      "Have you covered every point?",
      "Do greeting, register (*du* or *Sie*) and closing fit?",
      "Have you linked ideas with *weil, obwohl, deshalb, trotzdem*?",
      "Is the verb at the end in subordinate clauses?",
      "Have you checked the cases after prepositions?",
      "Roughly the right length?",
    ],
  },
  units: [...UNITS_1_4, ...UNITS_5_8, ...UNITS_9_12].map((unit, k) => ({ ...unit, words: [...unit.words, ...(MORE_WORDS[k] ?? [])], related: RELATED[k] })),
  grammar: [...GRAMMAR_1, ...GRAMMAR_2],
};
