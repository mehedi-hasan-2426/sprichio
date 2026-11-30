import type { LevelSpec } from "../build.ts";
import { UNITS_1_4 } from "./units-1-4.ts";
import { UNITS_5_8 } from "./units-5-8.ts";
import { UNITS_9_12 } from "./units-9-12.ts";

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
  units: [...UNITS_1_4, ...UNITS_5_8, ...UNITS_9_12],
};
