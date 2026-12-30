import Link from "next/link";
import { protect } from "../../src/server/protect.ts";
import { Layout } from "../../src/components/Layout.tsx";
import { Blocks } from "../../src/components/Blocks.tsx";
import { GrammarCatalogue } from "../../src/components/GrammarCatalogue.tsx";
import type { GrammarSummary } from "../../src/components/GrammarCatalogue.tsx";
import { loadCourse } from "../../src/server/load.ts";
import { LEVELS, levelInfo, parseLevel } from "../../src/lib/levels.ts";
import type { LevelId } from "../../src/lib/levels.ts";
import type { Block } from "../../src/lib/types.ts";
import { groupScore } from "../../src/lib/progress.ts";
import { useProgress } from "../../src/state/ProgressContext.tsx";

interface Choice {
  id: LevelId;
  label: string;
  count: number;
  groups: string[];
  ids: string[];
}

type Props =
  | { level: null; choices: Choice[]; soon: string[] }
  | { level: LevelId; label: string; intro: Block[]; topics: GrammarSummary[] };

function LevelChoice({ choices, soon }: { choices: Choice[]; soon: string[] }) {
  const { progress, ready } = useProgress();
  return (
    <Layout title="Grammar">
      <h1>Grammar</h1>
      <p className="lede">Which level do you want to practise? Each topic explains the rule in English with examples, a table and common mistakes, then gives you 15 exercises.</p>
      <ul className="lessons" aria-label="Grammar levels">
        {choices.map((choice) => {
          const score = groupScore(progress, choice.ids);
          return <li key={choice.id}>
            <Link className="lesson" href={`/material/grammatik?level=${choice.id}`}>
              <span className="lesson-num" aria-hidden="true">{choice.label}</span>
              <span className="lesson-body">
                <span className="lesson-title">{choice.label} grammar</span>
                <span className="lesson-meta">{choice.count} topics: {choice.groups.join(", ")}</span>
                <span className="lesson-meta">{ready ? `${score.done} / ${score.total} exercises done` : `${score.total} exercises`}</span>
              </span>
            </Link>
          </li>;
        })}
      </ul>
      {soon.length ? <p className="muted">{soon.join(" and ")} grammar is coming soon.</p> : null}
    </Layout>
  );
}

export default function GrammarPage(props: Props) {
  if (props.level === null) return <LevelChoice choices={props.choices} soon={props.soon} />;
  return (
    <Layout title={`${props.label} grammar`}>
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/material/grammatik">Grammar</Link> / <span>{props.label}</span></nav>
      <h1>{props.label} grammar</h1>
      <article className="doc"><Blocks blocks={props.intro} /></article>
      <GrammarCatalogue key={props.level} topics={props.topics} />
    </Layout>
  );
}

export const getServerSideProps = protect<Props>(({ query }) => {
  if (query.level === undefined) {
    const choices = LEVELS.filter((option) => option.available).map(({ id, label }) => {
      const grammar = loadCourse(id).grammar ?? [];
      return { id, label, count: grammar.length, groups: [...new Set(grammar.map((topic) => topic.group))], ids: grammar.flatMap((topic) => topic.items.map((item) => item.id)) };
    }).filter((choice) => choice.count > 0);
    return { props: { level: null, choices, soon: LEVELS.filter((option) => !option.available).map((option) => option.label) } };
  }
  const level = parseLevel(query.level);
  const course = level ? loadCourse(level) : null;
  if (!level || !course?.grammar?.length) return { redirect: { destination: "/material/grammatik", permanent: false } };
  const intro = course.docs.find((doc) => doc.slug === "grammatik")?.blocks ?? [];
  const topics = course.grammar.map(({ slug, title, group, level: label, summary, items }) => ({ slug, title, group, level: label, summary, ids: items.map((item) => item.id) }));
  return { props: { level, label: levelInfo(level)?.label ?? level, intro, topics } };
});
