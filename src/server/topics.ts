import type { GetServerSidePropsResult } from "next";
import { loadCourse } from "./load.ts";
import { levelInfo, levelPath, parseLevel } from "../lib/levels.ts";
import { sectionTitle } from "../lib/weeks.ts";
import type { TopicProps } from "../components/TopicPage.tsx";
import type { LessonProps } from "../components/LessonPage.tsx";

function find(level: unknown, n: unknown) {
  const id = parseLevel(level);
  if (!id) return null;
  const course = loadCourse(id);
  const number = Number(n);
  const unit = Number.isInteger(number) ? course.weeks[number - 1] : undefined;
  if (!unit) return null;
  const base = levelPath(id);
  const topic = (k: number) => ({ href: `${base}/${k}`, label: `Topic ${k}` });
  return { level: id, label: levelInfo(id)?.label ?? "", base, n: number, course, unit, topic, checkpoint: course.checkpoints.find((c) => c.week === number)?.n ?? null };
}

export function topicProps(level: unknown, n: unknown): GetServerSidePropsResult<TopicProps> {
  const found = find(level, n);
  if (!found) return { notFound: true };
  const { course, unit, topic, ...rest } = found;
  const last = course.checkpoints[course.checkpoints.length - 1]?.n;
  const lessons = unit.sections.map((s) => ({
    id: s.id,
    title: s.title,
    role: s.role,
    itemIds: s.role === "listening" ? [] : s.blocks.flatMap((b) => (b.kind === "item" ? [b.itemId] : [])),
    writingIds: s.role === "writing" ? unit.writing.map((task) => task.id) : [],
  }));
  const next = rest.n < course.weeks.length ? topic(rest.n + 1) : last ? { href: `/checkpoint/${last}`, label: `Checkpoint ${last}` } : null;
  return { props: { ...rest, title: unit.title, intro: unit.intro, shortDay: unit.shortDay, lessons, prev: rest.n > 1 ? topic(rest.n - 1) : null, next } };
}

export function lessonProps(level: unknown, n: unknown, sectionId: unknown): GetServerSidePropsResult<LessonProps> {
  const found = find(level, n);
  const index = found?.unit.sections.findIndex((s) => s.id === sectionId) ?? -1;
  const section = found?.unit.sections[index];
  if (!found || !section) return { notFound: true };
  const { course, unit, topic, checkpoint, ...rest } = found;
  const before = unit.sections[index - 1];
  const after = unit.sections[index + 1];
  const prev = before ? { href: `${rest.base}/${rest.n}/${before.id}`, label: sectionTitle(before.title) } : rest.n > 1 ? topic(rest.n - 1) : null;
  const next = after
    ? { href: `${rest.base}/${rest.n}/${after.id}`, label: sectionTitle(after.title) }
    : checkpoint ? { href: `/checkpoint/${checkpoint}`, label: `Checkpoint ${checkpoint}` } : rest.n < course.weeks.length ? topic(rest.n + 1) : null;
  const rubric = { criteria: course.rubric.writing, max: 2, checklist: course.rubric.checklist };
  return { props: { ...rest, unit, section, rubric, prev, next, index, total: unit.sections.length } };
}
