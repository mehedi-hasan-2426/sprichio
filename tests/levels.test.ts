import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { Course } from "../src/lib/types.ts";
import { DEFAULT_LEVEL, LEVEL_KEY, LEVELS, parseLevel, rememberLevel, storedLevel } from "../src/lib/levels.ts";

test("levels run A1 to B2 with A1 and B2 marked as coming soon", () => {
  assert.deepEqual(LEVELS.map((level) => level.label), ["A1", "A2", "B1", "B2"]);
  assert.deepEqual(LEVELS.filter((level) => level.available).map((level) => level.id), ["a2", "b1"]);
  assert.equal(DEFAULT_LEVEL, "a2");
});

test("only available levels parse from the URL", () => {
  assert.equal(parseLevel("a2"), "a2");
  assert.equal(parseLevel("b1"), "b1");
  for (const value of ["a1", "b2", "A2", "c1", "", undefined, null, ["a2"], 2]) assert.equal(parseLevel(value), null, String(value));
});

test("the remembered level survives reloads and blocked storage", () => {
  const values = new Map<string, string>();
  const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
  assert.equal(storedLevel(() => storage), null);
  rememberLevel(() => storage, "b1");
  assert.equal(values.get(LEVEL_KEY), "b1");
  assert.equal(storedLevel(() => storage), "b1");
  values.set(LEVEL_KEY, "b2");
  assert.equal(storedLevel(() => storage), null);
  const blocked = () => { throw new Error("Storage disabled"); };
  assert.equal(storedLevel(blocked), null);
  assert.doesNotThrow(() => rememberLevel(blocked, "a2"));
});

test("the learning path no longer links to the removed placement test", () => {
  const course = JSON.parse(readFileSync(new URL("../content/generated/course.json", import.meta.url), "utf8")) as Course;
  assert.doesNotMatch(JSON.stringify(course.docs), /\/einstufung|placement test/i);
});
