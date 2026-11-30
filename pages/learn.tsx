import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { protect } from "../src/server/protect.ts";
import { Layout } from "../src/components/Layout.tsx";
import { LevelSwitch } from "../src/components/LevelSwitch.tsx";
import { loadCourse, weekSummaries } from "../src/server/load.ts";
import { currentWeek, ROLE_LABEL, weekTitle } from "../src/lib/weeks.ts";
import type { WeekSummary } from "../src/lib/weeks.ts";
import { DEFAULT_LEVEL, parseLevel, rememberLevel, storedLevel } from "../src/lib/levels.ts";
import type { LevelId } from "../src/lib/levels.ts";
import { useProgress } from "../src/state/ProgressContext.tsx";
import { groupScore } from "../src/lib/progress.ts";

interface Props {
  weeks: WeekSummary[];
  roleOrder: string[];
}

const storage = () => window.localStorage;

function A2Home({ weeks, roleOrder }: Props) {
  const { progress, ready } = useProgress();
  const week = currentWeek(weeks, progress);
  const nextRole = week ? roleOrder.find((role) => {
    const ids = week.ids[role] ?? [];
    return ids.length && groupScore(progress, ids).done < ids.length;
  }) : undefined;

  return (
    <>
      {!ready ? <p className="muted">Loading progress …</p> : null}
      {week ? (
        <section className="card highlight">
          <h2>Continue: {weekTitle(week.title).german}</h2>
          <p>{nextRole ? <>Next: <strong>{ROLE_LABEL[nextRole]}</strong></> : "Exercises done – don't forget speaking and writing."}</p>
          <Link className="button" href={`/woche/${week.n}`}>Open topic {week.n}</Link>
          <Link className="button secondary" href="/kurz">Short day, 15 minutes</Link>
        </section>
      ) : null}
      <section className="card">
        <h2>Everyday topics</h2>
        <ol className="weeks">
          {weeks.map((topic) => {
            const ids = Object.values(topic.ids).flat();
            const score = groupScore(progress, ids);
            return (
              <li key={topic.n}>
                <Link href={`/woche/${topic.n}`}>{topic.title.replace(/^Topic \d+: /, "")}</Link>{" "}
                <meter min={0} max={score.total || 1} value={score.done} aria-label={`Topic ${topic.n} done`} /> <span className="muted">{score.done}/{score.total}</span>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

export default function Learn(props: Props) {
  const router = useRouter();
  const requested = parseLevel(router.query.level);
  const level = requested ?? DEFAULT_LEVEL;

  useEffect(() => {
    if (requested) {
      rememberLevel(storage, requested);
      return;
    }
    void router.replace({ pathname: "/learn", query: { level: storedLevel(storage) ?? DEFAULT_LEVEL } }, undefined, { shallow: true, scroll: false });
  }, [requested, router]);

  const choose = (next: LevelId) => {
    void router.replace({ pathname: "/learn", query: { level: next } }, undefined, { shallow: true, scroll: false });
  };

  return (
    <Layout title="Learn">
      <header className="level-head">
        <div>
          <h1 className="accent-heading">Learn German</h1>
          <p className="muted">{level === "b1" ? "B1 · the next step after A2." : "A2 · everyday German at your own pace."}</p>
        </div>
        <LevelSwitch value={level} onChange={choose} />
      </header>
      {level === "b1" ? (
        <section className="card">
          <h2>B1 is being written</h2>
          <p>B1 will add new everyday topics, B1 grammar and practice for the telc Deutsch B1 exam. Until then, all A2 topics stay open.</p>
          <button type="button" className="secondary" onClick={() => { choose("a2"); document.getElementById("level-a2")?.focus(); }}>Continue with A2</button>
        </section>
      ) : <A2Home {...props} />}
    </Layout>
  );
}

export const getServerSideProps = protect<Props>(({ query }) => {
  if (query.level !== undefined && !parseLevel(query.level)) return { redirect: { destination: "/learn", permanent: false } };
  const course = loadCourse();
  return {
    props: {
      weeks: weekSummaries(course),
      roleOrder: ["dialogue", "exercises", "retrieval", "reading", "quiz"],
    },
  };
});