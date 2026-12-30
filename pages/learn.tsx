import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { levelOf, protect } from "../src/server/protect.ts";
import { Layout } from "../src/components/Layout.tsx";
import { LevelSwitch } from "../src/components/LevelSwitch.tsx";
import { loadCourse, weekSummaries } from "../src/server/load.ts";
import { currentWeek, ROLE_LABEL, weekTitle } from "../src/lib/weeks.ts";
import type { WeekSummary } from "../src/lib/weeks.ts";
import { levelCookie, levelInfo, levelPath, parseLevel } from "../src/lib/levels.ts";
import type { LevelId } from "../src/lib/levels.ts";
import { useProgress } from "../src/state/ProgressContext.tsx";
import { groupScore } from "../src/lib/progress.ts";

interface Props {
  level: LevelId;
  base: string;
  weeks: WeekSummary[];
}

const ROLE_ORDER = ["dialogue", "exercises", "retrieval", "reading", "quiz"];

export default function Learn({ level, base, weeks }: Props) {
  const router = useRouter();
  const { progress, ready } = useProgress();
  const [shown, setShown] = useState(level);
  const [synced, setSynced] = useState(level);
  if (synced !== level) {
    setSynced(level);
    setShown(level);
  }
  const info = levelInfo(level);
  const week = currentWeek(weeks, progress);
  const nextRole = week ? ROLE_ORDER.find((role) => {
    const ids = week.ids[role] ?? [];
    return ids.length && groupScore(progress, ids).done < ids.length;
  }) : undefined;

  return (
    <Layout title="Learn">
      <header className="level-head">
        <div>
          <h1 className="accent-heading">Learn German</h1>
          <p className="muted">{info?.label} · {info?.tagline}</p>
        </div>
        <LevelSwitch value={shown} onChange={(next) => { setShown(next); void router.replace({ pathname: "/learn", query: { level: next } }, undefined, { scroll: false }); }} />
      </header>
      {!ready ? <p className="muted">Loading progress …</p> : null}
      {week ? (
        <section className="card highlight">
          <h2>Continue: {weekTitle(week.title).german}</h2>
          <p>{nextRole ? <>Next: <strong>{ROLE_LABEL[nextRole]}</strong></> : "Exercises done – don't forget speaking and writing."}</p>
          <Link className="button" href={`${base}/${week.n}`}>Open topic {week.n}</Link>
          <Link className="button secondary" href="/kurz">Short day, 15 minutes</Link>
        </section>
      ) : null}
      <section className="card">
        <h2>Topics</h2>
        <ol className="topic-list">
          {weeks.map((topic) => {
            const score = groupScore(progress, Object.values(topic.ids).flat());
            const { german, english } = weekTitle(topic.title);
            return (
              <li key={topic.n}>
                <Link href={`${base}/${topic.n}`} className="topic-row">
                  <span className="topic-num">{topic.n}</span>
                  <span className="topic-names">
                    <span lang="de">{german}</span>
                    {english ? <span className="muted">{english}</span> : null}
                  </span>
                  <meter min={0} max={score.total || 1} value={score.done} aria-label={`Topic ${topic.n} done`} />
                  <span className="topic-count">{score.done}/{score.total}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </Layout>
  );
}

export const getServerSideProps = protect<Props>((context) => {
  if (context.query.level !== undefined && !parseLevel(context.query.level)) return { redirect: { destination: "/learn", permanent: false } };
  const level = levelOf(context);
  if (context.query.level) context.res.appendHeader("Set-Cookie", levelCookie(level));
  return { props: { level, base: levelPath(level), weeks: weekSummaries(loadCourse(level)) } };
});