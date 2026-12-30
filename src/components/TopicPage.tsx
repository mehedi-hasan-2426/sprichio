import Link from "next/link";
import type { Unit } from "../lib/types.ts";
import type { LevelId } from "../lib/levels.ts";
import { Layout } from "./Layout.tsx";
import { Blocks, InlineText } from "./Blocks.tsx";
import { groupScore } from "../lib/progress.ts";
import { ROLE_LABEL, sectionTitle, weekTitle } from "../lib/weeks.ts";
import { useProgress } from "../state/ProgressContext.tsx";

export interface Neighbour {
  href: string;
  label: string;
}

export interface TopicProps {
  level: LevelId;
  label: string;
  base: string;
  n: number;
  title: string;
  intro: Unit["intro"];
  shortDay: Unit["shortDay"];
  lessons: { id: string; title: string; role: string; itemIds: string[]; writingIds: string[] }[];
  checkpoint: number | null;
  prev: Neighbour | null;
  next: Neighbour | null;
}

export function TopicPage({ label, base, n, title, intro, shortDay, lessons, checkpoint, prev, next }: TopicProps) {
  const { progress, ready } = useProgress();
  const t = weekTitle(title);
  return (
    <Layout title={`Topic ${n}`}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/plan">Topics</Link> <span aria-hidden="true">/</span> <span>Topic {n}</span>
      </nav>
      <header className="week-head">
        <p className="eyebrow">{label} · Topic {n} · At your own pace</p>
        <h1>{t.german}</h1>
        {t.english ? <p className="lede">{t.english}</p> : null}
      </header>
      <div className="intro">
        <Blocks blocks={intro} />
      </div>
      <ol className="lessons">
        {lessons.map((l, k) => {
          const s = groupScore(progress, l.itemIds);
          const soon = l.role === "listening";
          const texts = l.writingIds.length;
          const written = ready ? l.writingIds.filter((id) => progress.writing[id]?.submitted === true).length : 0;
          return (
            <li key={l.id}>
              <Link href={`${base}/${n}/${l.id}`} className={soon ? "lesson soon-card" : "lesson"}>
                <span className="lesson-num">{k + 1}</span>
                <span className="lesson-body">
                  {ROLE_LABEL[l.role] && ROLE_LABEL[l.role] !== sectionTitle(l.title) ? <span className="lesson-role">{ROLE_LABEL[l.role]}</span> : null}
                  <span className="lesson-title">{sectionTitle(l.title)}</span>
                  <span className="lesson-meta">
                    {soon ? "Coming soon" : s.total ? (ready ? `${s.done} of ${s.total} exercises done` : `${s.total} exercises`) : texts ? `${written} of ${texts} texts written` : "Read and practise"}
                  </span>
                </span>
                {!soon && s.total ? (
                  <meter className="lesson-meter" min={0} max={s.total} value={ready ? s.done : 0} aria-label={`${sectionTitle(l.title)} progress`} />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ol>
      {shortDay.length ? (
        <section className="card">
          <h2>Short on time? (15 min)</h2>
          <p>
            <InlineText segs={shortDay} />
          </p>
        </section>
      ) : null}
      {checkpoint ? (
        <p>
          <Link className="button" href={`/checkpoint/${checkpoint}`}>
            Open checkpoint {checkpoint}
          </Link>
        </p>
      ) : null}
      <nav className="pager" aria-label="Topics">
        {prev ? <Link href={prev.href}>← {prev.label}</Link> : <span />}
        {next ? <Link href={next.href}>{next.label} →</Link> : null}
      </nav>
    </Layout>
  );
}
