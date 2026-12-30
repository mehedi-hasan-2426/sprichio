import Link from "next/link";
import type { GrammarTopic } from "../../src/lib/types.ts";
import { LEVELS } from "../../src/lib/levels.ts";
import type { LevelId } from "../../src/lib/levels.ts";
import { Layout } from "../../src/components/Layout.tsx";
import { GrammarPractice } from "../../src/components/GrammarPractice.tsx";
import { GrammarLesson } from "../../src/components/GrammarLesson.tsx";
import { protect } from "../../src/server/protect.ts";
import { loadCourse } from "../../src/server/load.ts";

interface Props {
  topic: GrammarTopic;
  level: LevelId;
  previous: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

export default function GrammarPage({ topic, level, previous, next }: Props) {
  const home = `/material/grammatik?level=${level}`;
  return <Layout title={topic.title}>
    <nav className="crumbs" aria-label="Breadcrumb"><Link href="/material/grammatik">Grammar</Link> / <Link href={home}>{topic.level}</Link> / <span>{topic.group}</span> / <span>{topic.title}</span></nav>
    <p className="eyebrow">{topic.level} · {topic.items.length} exercises</p>
    <h1>{topic.title}</h1>
    <p className="lede">{topic.summary}</p>
    <p className="jump"><a href="#practice">Skip to the {topic.items.length} exercises</a></p>
    {topic.lesson ? <GrammarLesson lesson={topic.lesson} /> : null}
    <section aria-labelledby="practice" className="grammar-practice">
      <h2 id="practice" className="grammar-h2">Practice</h2>
      <GrammarPractice key={topic.slug} topic={topic} />
    </section>
    {topic.source ? <p><a href={topic.source} target="_blank" rel="noopener noreferrer">Further practice on StudyGerman</a></p> : null}
    <nav className="pager" aria-label="Grammar topics">
      {previous ? <Link href={`/grammatik/${previous.slug}`}>← {previous.title}</Link> : <Link href={home}>← {topic.level} grammar</Link>}
      {next ? <Link href={`/grammatik/${next.slug}`}>{next.title} →</Link> : <Link href={home}>All {topic.level} topics →</Link>}
    </nav>
  </Layout>;
}

export const getServerSideProps = protect<Props>(({ params }) => {
  const parts = params?.topic;
  if (!Array.isArray(parts)) return { notFound: true };
  const slug = parts.join("/");
  for (const { id, available } of LEVELS) {
    if (!available) continue;
    const grammar = loadCourse(id).grammar ?? [];
    const index = grammar.findIndex((topic) => topic.slug === slug);
    const topic = grammar[index];
    if (!topic) continue;
    const neighbor = (offset: number) => {
      const entry = grammar[index + offset];
      return entry ? { slug: entry.slug, title: entry.title } : null;
    };
    return { props: { topic, level: id, previous: neighbor(-1), next: neighbor(1) } };
  }
  return { notFound: true };
});