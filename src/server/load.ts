import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Course } from "../lib/types.ts";
import type { CourseNav, WeekSummary } from "../lib/weeks.ts";
import { DEFAULT_LEVEL, levelPath } from "../lib/levels.ts";
import type { LevelId } from "../lib/levels.ts";

const cache = new Map<LevelId, Course>();

export function loadCourse(level: LevelId = DEFAULT_LEVEL): Course {
  const known = cache.get(level);
  if (known) return known;
  const course = JSON.parse(readFileSync(join(process.cwd(), "content", "generated", level === "a2" ? "course.json" : `${level}.json`), "utf8")) as Course;
  cache.set(level, course);
  return course;
}

export function courseNav(level: LevelId): CourseNav {
  const course = loadCourse(level);
  return {
    base: levelPath(level),
    checkpoints: course.checkpoints.length > 0,
    weeks: course.weeks.map((unit, index) => ({ n: index + 1, id: unit.id, title: unit.title, total: Object.keys(unit.items).length, sections: unit.sections.map(({ id, title, role }) => ({ id, title, role })) })),
  };
}

export function weekSummaries(course: Course): WeekSummary[] {
  return course.weeks.map((w, k) => {
    const ids: Record<string, string[]> = {};
    const practice: Record<string, string[]> = {};
    for (const section of w.sections) {
      if (section.role === "listening") continue;
      for (const block of section.blocks) {
        if (block.kind !== "item") continue;
        const difficulty = w.items[block.itemId]?.difficulty;
        if (difficulty) (practice[difficulty] ??= []).push(block.itemId);
        else (ids[section.role] ??= []).push(block.itemId);
      }
    }
    return { n: k + 1, title: w.title, ids, writing: w.writing.map((t) => t.id), practice };
  });
}
