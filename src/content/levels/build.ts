import type { Block, Category, Course, Dialogue, DialogueLine, GrammarLesson, Inline, Item, Mood, Section, SectionRole, Unit, VocabEntry } from "../../lib/types.ts";
import { buildGrammarTopic } from "../grammar.ts";
import type { ExtraRow, Topic } from "../grammar.ts";

export type Task = [prompt: string, answer: string] | [prompt: string, options: string[], correct: number];
export type Word = [de: string, en: string, forms: string, example: string, exampleEn: string];

export interface Exercise {
  title: string;
  tag: Category;
  hint: string;
  rule: string;
  tasks: Task[];
}

export type Gap = [correct: string, wrong: string, wrong: string, why: string];
export type EvidenceTask = [prompt: string, correct: string, wrong: string, wrong: string, evidence: string];
export type WritingSpec = { prompt: string; points: string[]; min: number; max: number; model: string };

export interface Practice {
  sentences: Exercise;
  cloze: { title: string; text: string[]; gaps: Gap[] };
  words: Task[];
  reading: { title: string; text: string[]; tasks: EvidenceTask[] };
  speaking: { title: string; task: string; taskEn: string; points: string[]; phrases: [de: string, en: string][]; model: string[] };
  writing: WritingSpec[];
}

export interface UnitSpec {
  title: string;
  en: string;
  goals: string[];
  dialogue: Dialogue;
  checks: Task[];
  words: Word[];
  grammar: GrammarLesson;
  related?: string[];
  exercises: Exercise[];
  reading: { title: string; text: string[]; tasks: Task[] };
  speaking: { task: string; phrases: [de: string, en: string][]; model: string[] };
  writing: WritingSpec[];
  practice?: Practice;
  quiz: Exercise;
  shortDay: string;
}

export type GrammarSpec = Topic & { lesson: GrammarLesson; more?: ExtraRow[]; source?: string };

export interface LevelSpec {
  id: string;
  rubric: Course["rubric"];
  units: UnitSpec[];
  grammar?: GrammarSpec[];
}

export const RF = ["richtig", "falsch"];
export const anna = (de: string, en: string, mood?: Mood): DialogueLine => ({ who: "anna", de, en, ...(mood ? { mood } : {}) });
export const max = (de: string, en: string, mood?: Mood): DialogueLine => ({ who: "max", de, en, ...(mood ? { mood } : {}) });
const KEYS = "abcdefgh";
const text = (t: string): Inline[] => [{ t }];
const p = (t: string): Block => ({ kind: "p", text: text(t) });
const h = (t: string): Block => ({ kind: "h", text: text(t) });
const words = (value: string) => value.trim().split(/\s+/).length;
const spin = (id: string) => [...id].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0, 2166136261) >>> 8;
const table = (rows: [string, string][]): Block => ({ kind: "table", header: ["Deutsch", "English"].map(text), rows: rows.map(([de, en]) => [text(de), text(en)]) });
const list = (items: string[]): Block => ({ kind: "list", items: items.map(text) });
const passage = (lines: Inline[][], pair: boolean): Block => ({ kind: "quote", lines, ...(pair ? { pair } : {}) });

function clozeLines({ title, text: lines, gaps }: Practice["cloze"]): Inline[][] {
  const numbers = [...lines.join(" ").matchAll(/\{(\d+)\}/g)].map((match) => Number(match[1]));
  if (numbers.length !== gaps.length || numbers.some((number, k) => number !== k + 1)) throw new Error(`${title}: gaps in the text and answers differ`);
  return lines.map((line) => line.split(/(\{\d+\})/).filter(Boolean).map((part) => (/^\{\d+\}$/.test(part) ? { t: `(${part.slice(1, -1)}) ____`, b: true } : { t: part })));
}

function item(id: string, n: number, group: string, task: Task, tag: Category, hint: string, rule: string): Item {
  const [prompt, answer, correct] = task;
  if (Array.isArray(answer)) {
    const display = answer[correct ?? -1];
    if (display === undefined) throw new Error(`${id}: correct option missing`);
    if (new Set(answer).size !== answer.length) throw new Error(`${id}: duplicate option`);
    const shift = answer.join() === RF.join() ? 0 : spin(id) % answer.length;
    const labels = [...answer.slice(shift), ...answer.slice(0, shift)];
    return { id, n, group, prompt, kind: "choice", blanks: 0, capStart: true, options: labels.map((label) => ({ key: KEYS[answer.indexOf(label)] ?? label, label })), correct: KEYS[correct ?? 0], answers: [], display, tag, hint, rule };
  }
  const blanks = prompt.split("___").length - 1;
  const answers = answer.split("|").map((option) => (blanks > 1 ? option.split(" / ") : [option]));
  if (answers.some((parts) => parts.some((part) => !part.trim()) || (blanks > 1 && parts.length !== blanks))) throw new Error(`${id}: answer does not fit the gaps`);
  return { id, n, group, prompt, kind: "text", blanks, capStart: blanks === 0 || prompt.startsWith("___"), answers, display: answer.split("|")[0] ?? answer, tag, hint, rule };
}

function gapPrompt(lines: string[], n: number): string {
  const [before = "", after = ""] = (lines.find((line) => line.includes(`{${n}}`)) ?? "").split(`{${n}}`);
  const left = (before.split(/\{\d+\}/).pop() ?? "").trim().split(/\s+/).slice(-3).join(" ").replace(/^[.,!?]\s+/, "");
  const right = (after.split(/\{\d+\}/)[0] ?? "").split(/\s+/).slice(0, 4).join(" ").trimEnd();
  return `${left ? `… ${left} ` : ""}____${after.startsWith(" ") ? " " : ""}${right.trimStart()}${/[.!?]$/.test(right) ? "" : " …"}`;
}

export function buildUnit(level: string, n: number, spec: UnitSpec): { unit: Unit; vocab: VocabEntry[] } {
  const id = `${level}-${n}`;
  const items: Record<string, Item> = {};
  const add = (group: string, tasks: Task[], tag: Category, hint: string, rule: string, offset = 0): Block[] =>
    tasks.map((task, index) => {
      const k = index + offset;
      const entry = item(`${id}-${group.toLowerCase()}-${k + 1}`, k + 1, group, task, tag, hint, rule);
      if (items[entry.id]) throw new Error(`${entry.id}: duplicate id`);
      items[entry.id] = entry;
      return { kind: "item", itemId: entry.id };
    });
  const vocab = spec.words.map(([de, en, forms, example, exampleEn], k): VocabEntry => {
    if (![de, en, forms, example, exampleEn].every((value) => value.trim())) throw new Error(`${id}: incomplete word ${de}`);
    const noun = de.match(/^(der|die|das) (.+)$/);
    return { id: `${id}-v${k + 1}`, week: n, term: de, forms, example, meaning: en, exampleEn, ...(noun ? { article: noun[1] as "der" | "die" | "das", noun: noun[2], ...(forms.startsWith("die ") ? { plural: forms.slice(4) } : {}) } : {}) };
  });
  const extra = spec.practice;
  const gaps = extra?.cloze.gaps.flatMap(([correct, wrong, other, why], k) => add("B", [[gapPrompt(extra.cloze.text, k + 1), [correct, wrong, other], 0]], "VP", "Read the whole sentence, then look at the words before and after the gap.", why, k)) ?? [];
  const longReading = extra?.reading.tasks.flatMap(([prompt, correct, wrong, other, evidence], k) => {
    if (!extra.reading.text.join(" ").includes(evidence)) throw new Error(`${id}: evidence not in the text: ${evidence}`);
    return add("T", [[prompt, [correct, wrong, other], 0]], "WS", "The text says it in other words. Read the matching paragraph again.", `Text: „${evidence}“`, k);
  }) ?? [];
  const recall: Task[] = spec.words.slice(0, 6).map(([de, en]) => [`*${en}* → ___`, de.replace(/·/g, "")]);
  const writing = [...spec.writing, ...(extra?.writing ?? [])].map((task, k) => {
    const count = words(task.model);
    if (count < task.min || count > task.max + 10) throw new Error(`${id}: writing model ${k + 1} has ${count} words`);
    return { id: `${id}-wr-${k + 1}`, prompt: text(`${task.prompt}. Schreib ${task.min}–${task.max} Wörter und geh auf alle Punkte ein:`), points: task.points, min: task.min, max: task.max, model: task.model };
  });
  const section = (sid: string, title: string, role: SectionRole, blocks: Block[]): Section => ({ id: sid, title, role, blocks });
  const sections: Section[] = [
    section("gespraech", "Conversation", "dialogue", [h("Did you understand?"), ...add("D", spec.checks, "WS", "Read the conversation again.", "Look for names, times and reasons.")]),
    section("wortschatz", "Vocabulary", "vocab", [{ kind: "table", variant: "vocabulary", header: ["Deutsch", "English meaning", "Forms / plural", "Example / translation"].map(text), rows: spec.words.map(([de, en, forms, example, exampleEn]) => [text(de), text(en), text(forms), text(`${example}\n${exampleEn}`)]) }]),
    section("grammatik", "Grammar", "grammar", []),
    section("uebungen", "Grammar practice", "exercises", spec.exercises.flatMap((exercise, k) => [h(exercise.title), ...add(`G${k + 1}`, exercise.tasks, exercise.tag, exercise.hint, exercise.rule)]).concat(extra ? [
      h(extra.sentences.title), ...add("S", extra.sentences.tasks, extra.sentences.tag, extra.sentences.hint, extra.sentences.rule),
      h(`Sprachbausteine: ${extra.cloze.title}`), passage(clozeLines(extra.cloze), true), p("Which word fits each gap?"), ...gaps,
    ] : [])),
    section("abrufen", "Word recall", "retrieval", [p("Write the German word without looking. Nouns with der, die or das."), ...add("R", recall, "WS", "Check the vocabulary list, then try again tomorrow.", "Nouns always with their article."), ...(extra ? [h("Words in context"), p("Write the missing word. Check its ending."), ...add("W", extra.words, "WS", "Look at the English word in brackets, then find it in the vocabulary list.", "Check the ending: plural, case or verb form.")] : [])]),
    section("lesen", "Reading", "reading", [h(spec.reading.title), passage(spec.reading.text.map(text), Boolean(extra)), extra ? p("Aufgaben") : h("Questions"), ...add("L", spec.reading.tasks, "WS", "Find the sentence in the text that answers the question.", "Read the question first, then the text."), ...(extra ? [h(extra.reading.title), passage(extra.reading.text.map(text), true), p("Aufgaben"), ...longReading] : [])]),
    section("hoeren", "Listening", "listening", []),
    section("sprechen", "Speaking", "speaking", [
      ...(extra ? [h("Talk about yourself")] : []), p(spec.speaking.task), table(spec.speaking.phrases), p("Speak for about one minute, record yourself and rate your answer."),
      ...(extra ? [h(extra.speaking.title), p(extra.speaking.task), p(extra.speaking.taskEn), list(extra.speaking.points), table(extra.speaking.phrases)] : []),
    ]),
    section("schreiben", "Writing", "writing", [p("Write the text, submit it and compare it with the model text.")]),
    section("quiz", "Review quiz", "quiz", [p("Mixed review of this topic."), ...add("Q", spec.quiz.tasks, spec.quiz.tag, spec.quiz.hint, spec.quiz.rule)]),
  ];
  const unit: Unit = {
    id,
    title: `Topic ${n}: ${spec.title} (${spec.en})`,
    intro: [{ kind: "p", text: [{ t: "Goals – by the end of the topic I can …", b: true }] }, { kind: "list", items: spec.goals.map(text) }],
    sections,
    items,
    script: [],
    writing,
    notes: { speaking: extra ? [h("Talk about yourself"), ...spec.speaking.model.map(p), h(extra.speaking.title), ...extra.speaking.model.map(p)] : spec.speaking.model.map(p) },
    shortDay: text(spec.shortDay),
    grammarLesson: spec.grammar,
    dialogue: spec.dialogue,
  };
  return { unit, vocab };
}

export function buildLevel(spec: LevelSpec): Course {
  const label = spec.id.toUpperCase();
  const grammar = (spec.grammar ?? []).map((topic) => buildGrammarTopic(topic, label, topic.lesson, topic.more, topic.source ?? null));
  const titles = new Map(grammar.map((topic) => [topic.slug, topic.title]));
  const built = spec.units.map((unit, k) => buildUnit(spec.id, k + 1, unit));
  built.forEach(({ unit }, k) => {
    const related = spec.units[k]?.related ?? [];
    unit.grammarLinks = related.map((slug) => {
      const title = titles.get(slug);
      if (!title) throw new Error(`${unit.id}: unknown grammar topic ${slug}`);
      return { slug, title };
    });
  });
  const docs = grammar.length ? [{ slug: "grammatik", title: "Grammar exercises", blocks: [p(`Choose a ${label} grammar topic and practise at your own pace. Each topic explains the rule in English with translated examples, shows it in a table or diagram, lists common mistakes and ends with 15 exercises from easy to hard.`)] }] : [];
  const empty: Unit = { id: `${spec.id}-start`, title: "", intro: [], sections: [], items: {}, script: [], writing: [], notes: {}, shortDay: [] };
  return { placement: empty, weeks: built.map((b) => b.unit), vocab: built.flatMap((b) => b.vocab), checkpoints: [], docs, rubric: spec.rubric, grammar };
}
