import Link from "next/link";
import type { Section, Unit } from "../lib/types.ts";
import type { LevelId } from "../lib/levels.ts";
import { Layout } from "./Layout.tsx";
import { SectionView } from "./SectionView.tsx";
import type { WritingRubric } from "./SectionView.tsx";
import type { Neighbour } from "./TopicPage.tsx";
import { isPaired } from "./Blocks.tsx";
import { sectionTitle, weekTitle } from "../lib/weeks.ts";

export interface LessonProps {
  level: LevelId;
  label: string;
  base: string;
  n: number;
  unit: Unit;
  section: Section;
  rubric: WritingRubric;
  prev: Neighbour | null;
  next: Neighbour | null;
  index: number;
  total: number;
}

export function LessonPage({ label, base, n, unit, section, rubric, prev, next, index, total }: LessonProps) {
  const outline = section.blocks.flatMap((b, k) => (b.kind === "h" ? [{ id: `h-${k}`, label: b.text.map((s) => s.t).join("") }] : []));
  const paired = isPaired(section.blocks);
  const side = outline.length > 1 && !paired;
  const week = weekTitle(unit.title).german;
  const title = sectionTitle(section.title);
  return (
    <Layout title={`${title} · Topic ${n}`}>
      <div className={side ? "lesson-grid" : paired ? "lesson-wide" : undefined}>
        <article>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/plan">Topics</Link> <span aria-hidden="true">/</span> <Link href={`${base}/${n}`}>Topic {n}: {week}</Link>{" "}
            <span aria-hidden="true">/</span> <span>{title}</span>
          </nav>
          <p className="eyebrow">{label} · Topic {n} · Lesson {index + 1} of {total}</p>
          <h1>{title}</h1>
          {paired && outline.length > 1 ? (
            <nav className="toc" aria-label="On this page">
              {outline.map((h) => <a key={h.id} href={`#${h.id}`}>{h.label}</a>)}
            </nav>
          ) : null}
          <div className={`lesson-content role-${section.role}`}>
            <SectionView key={`${unit.id}-${section.id}`} unit={unit} section={section} rubric={rubric} idPrefix="h" />
          </div>
          <nav className="pager" aria-label="Lessons">
            {prev ? <Link href={prev.href}>← {prev.label}</Link> : <span />}
            {next ? <Link href={next.href}>{next.label} →</Link> : null}
          </nav>
        </article>
        {side ? (
          <nav className="outline" aria-label="On this page">
            <p className="eyebrow">On this page</p>
            <ul>
              {outline.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </Layout>
  );
}
