import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import type { Course } from "../src/lib/types.ts";
import { DEFAULT_LEVEL, LEVEL_COOKIE, LEVELS, levelCookie, levelPath, parseLevel } from "../src/lib/levels.ts";
import { LEVEL_CONTENT } from "../src/content/levels/index.ts";
import { buildLevel } from "../src/content/levels/build.ts";
import type { UnitSpec } from "../src/content/levels/build.ts";
import { B1 } from "../src/content/levels/b1/index.ts";
import { weekSummaries } from "../src/server/load.ts";

const generated = (file: string) => JSON.parse(readFileSync(new URL(`../content/generated/${file}`, import.meta.url), "utf8")) as Course;

test("levels run A1 to B2 with A1 and B2 marked as coming soon", () => {
  assert.deepEqual(LEVELS.map((level) => level.label), ["A1", "A2", "B1", "B2"]);
  assert.deepEqual(LEVELS.filter((level) => level.available).map((level) => level.id), ["a2", "b1"]);
  assert.equal(DEFAULT_LEVEL, "a2");
});

test("only available levels parse from the URL or cookie", () => {
  assert.equal(parseLevel("a2"), "a2");
  assert.equal(parseLevel("b1"), "b1");
  for (const value of ["a1", "b2", "A2", "c1", "", undefined, null, ["a2"], 2]) assert.equal(parseLevel(value), null, String(value));
});

test("the remembered level cookie holds only an allowlisted preference", () => {
  assert.equal(levelCookie("b1"), `${LEVEL_COOKIE}=b1; Path=/; Max-Age=31536000; SameSite=Lax`);
  assert.equal(levelPath("a2"), "/woche");
  assert.equal(levelPath("b1"), "/stufe/b1");
});

test("every available level except A2 has registered content and a generated file", () => {
  for (const level of LEVELS.filter((option) => option.available && option.id !== "a2")) {
    assert.ok(LEVEL_CONTENT[level.id], `${level.id} has no content`);
    assert.ok(existsSync(new URL(`../content/generated/${level.id}.json`, import.meta.url)), `${level.id}.json missing`);
  }
});

test("B1 has 12 topics with every skill, unique b1 ids and complete vocabulary", () => {
  const b1 = generated("b1.json");
  assert.equal(b1.weeks.length, 12);
  const ids = new Set<string>();
  for (const unit of b1.weeks) {
    assert.deepEqual(unit.sections.map((s) => s.role), ["dialogue", "vocab", "grammar", "exercises", "retrieval", "reading", "listening", "speaking", "writing", "quiz"]);
    assert.ok(unit.dialogue && unit.grammarLesson && unit.writing.length && unit.notes.speaking?.length, unit.id);
    for (const id of [...Object.keys(unit.items), ...unit.writing.map((w) => w.id)]) {
      assert.match(id, /^b1-\d+-/);
      assert.ok(!ids.has(id), `duplicate ${id}`);
      ids.add(id);
    }
  }
  assert.ok(b1.vocab.every((v) => v.id.startsWith("b1-") && v.meaning && v.exampleEn));
  for (const unit of b1.weeks) assert.equal(b1.vocab.filter((v) => v.id.startsWith(`${unit.id}-v`)).length, 30, `${unit.id} words`);
  const terms = b1.vocab.map((v) => v.term);
  assert.equal(new Set(terms).size, terms.length, "duplicate B1 word");
  assert.equal(b1.vocab.find((v) => v.id === "b1-1-v1")?.term, "die Freizeit");
  assert.equal(b1.vocab.find((v) => v.id === "b1-12-v10")?.term, "freiwillig");
  assert.deepEqual(b1.checkpoints, []);
  const choices = b1.weeks.flatMap((unit) => Object.values(unit.items)).filter((entry) => entry.kind === "choice" && entry.options?.map((option) => option.label).join() !== "richtig,falsch");
  for (const entry of choices) assert.equal(entry.options?.find((option) => option.key === entry.correct)?.label, entry.display, entry.id);
  const first = choices.filter((entry) => entry.options?.[0]?.key === entry.correct).length;
  assert.ok(first < choices.length / 2, `${first} of ${choices.length} B1 choice items show the answer first`);
  const grammar = new Set((b1.grammar ?? []).map((topic) => topic.slug));
  assert.equal(grammar.size, 17);
  assert.ok(b1.docs.some((doc) => doc.slug === "grammatik"));
  for (const unit of b1.weeks) assert.ok(unit.grammarLinks?.length && unit.grammarLinks.every((link) => grammar.has(link.slug)), `${unit.id} grammar links`);
});

test("A2 ids and the learning path are unchanged by the level setup", () => {
  const a2 = generated("course.json");
  assert.ok(a2.weeks.every((unit, k) => unit.id === `w${k + 1}`));
  assert.doesNotMatch(JSON.stringify(a2.docs), /\/einstufung|placement test/i);
});

test("a new level needs only content: a synthetic level builds through the same pipeline", () => {
  const [unit] = B1.units as [UnitSpec];
  const first: UnitSpec = { ...unit, related: [] };
  const [task] = first.writing as [UnitSpec["writing"][number]];
  const course = buildLevel({ id: "zz", rubric: B1.rubric, units: [{ ...first, title: "Testthema", en: "Test topic" }] });
  assert.equal(course.weeks[0]?.id, "zz-1");
  assert.equal(course.weeks[0]?.title, "Topic 1: Testthema (Test topic)");
  assert.ok(Object.keys(course.weeks[0]?.items ?? {}).every((id) => id.startsWith("zz-1-")));
  assert.equal(weekSummaries(course)[0]?.n, 1);
  assert.throws(() => buildLevel({ id: "zz", rubric: B1.rubric, units: [{ ...first, quiz: { ...first.quiz, tasks: [["Frage?", ["a", "b"], 5]] } }] }), /correct option/);
  assert.throws(() => buildLevel({ id: "zz", rubric: B1.rubric, units: [{ ...first, writing: [{ ...task, model: "Zu kurz." }] }] }), /writing model/);
  assert.throws(() => buildLevel({ id: "zz", rubric: B1.rubric, units: [unit] }), /unknown grammar topic/);
});
