// Checks lesson data for mistakes TypeScript can't see, using the same track list the app shows.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { allLessons, findLesson, headingOf, nextLesson, plain, resumeIndex, tracks } from '@/content';
import { glossary } from '@/content/glossary';
import { prompts } from '@/content/prompts';
import type { Step } from '@/content/types';

const lessons = allLessons.map((l) => l.lesson);
const ids = lessons.map((l) => l.id);
const repeated = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);
const defined = (list: (string | undefined)[]) => list.filter((x) => x !== undefined);

/** Lists whose entries are used as React keys. */
function keyLists(step: Step): string[][] {
  switch (step.kind) {
    case 'read':
      return [step.body];
    case 'list':
      return [step.items.map((i) => i.head)];
    case 'chat':
      return [step.turns.map((t) => t.text)];
    case 'how':
      return Object.values(step.tools);
    case 'quiz':
      return [step.options];
    default:
      return [];
  }
}

/** Splits a step's text by whether the app turns ** into bold. */
function texts(step: Step): { rich: string[]; literal: string[] } {
  const heading = headingOf(step);
  switch (step.kind) {
    case 'read':
      return { rich: step.body, literal: [heading] };
    case 'list':
      return { rich: defined([step.intro, ...step.items.map((i) => i.text)]), literal: [heading, ...step.items.map((i) => i.head)] };
    case 'chat':
      return { rich: defined([step.intro, step.note]), literal: [heading, ...step.turns.map((t) => t.text)] };
    case 'compare':
      return { rich: [step.why], literal: [heading, step.weak, step.better] };
    case 'how':
      return { rich: defined([step.intro, step.note, ...Object.values(step.tools).flat()]), literal: [heading] };
    case 'quiz':
      return { rich: [step.why], literal: [heading, ...step.options] };
    case 'try':
      return { rich: [step.intro], literal: [heading, step.prompt] };
  }
}

describe('app-wide lists', () => {
  it('shows every track file', () => {
    const files = readdirSync(join(__dirname, '../content/tracks')).map((f) => f.replace('.ts', ''));
    expect(tracks.map((t) => t.id).sort()).toEqual(files.sort());
  });

  it('has no repeated ids or terms', () => {
    expect(repeated(ids)).toEqual([]);
    expect(repeated(prompts.map((p) => p.id))).toEqual([]);
    expect(repeated(glossary.map((g) => g.term))).toEqual([]);
  });

  it('links words to lessons that exist', () => {
    expect(glossary.filter((g) => g.lesson && !ids.includes(g.lesson))).toEqual([]);
  });
});

describe.each(lessons)('lesson $id', (lesson) => {
  it('has a quiz with a valid answer, and a recap', () => {
    const quizzes = lesson.steps.filter((s) => s.kind === 'quiz');
    expect(quizzes.length).toBeGreaterThan(0);
    for (const q of quizzes) expect(q.options[q.answer]).toBeDefined();
    expect(lesson.recap.length).toBeGreaterThan(0);
  });

  it('has no repeated text where it must be unique', () => {
    for (const list of [lesson.steps.map(headingOf), lesson.recap, ...lesson.steps.flatMap(keyLists)]) {
      expect(repeated(list)).toEqual([]);
    }
  });

  it('has no em or en dashes', () => {
    expect(JSON.stringify(lesson)).not.toMatch(/[—–]/);
  });

  it('closes every ** and only uses it where it shows as bold', () => {
    const all = lesson.steps.map(texts);
    expect(all.flatMap((t) => t.rich).filter((t) => t.split('**').length % 2 === 0)).toEqual([]);
    const literal = [lesson.title, lesson.summary, ...lesson.recap, ...all.flatMap((t) => t.literal)];
    expect(literal.filter((t) => t.includes('**'))).toEqual([]);
  });
});

describe('nextLesson', () => {
  const allDone = Object.fromEntries(ids.map((id) => [id, 'x']));
  const last = ids[ids.length - 1];

  it('starts with the first lesson', () => expect(nextLesson({})?.lesson.id).toBe(ids[0]));
  it('skips finished lessons', () => expect(nextLesson({ [ids[0]]: 'x', [ids[1]]: 'x' })?.lesson.id).toBe(ids[2]));
  it('continues from the given lesson', () => expect(nextLesson({}, ids[4])?.lesson.id).toBe(ids[5]));
  it('wraps round to an earlier unfinished lesson', () => expect(nextLesson({ [last]: 'x' }, last)?.lesson.id).toBe(ids[0]));
  it('returns nothing when all are finished', () => expect(nextLesson(allDone, ids[3])).toBeUndefined());
});

describe('resumeIndex', () => {
  const lesson = findLesson(ids[0])!.lesson;
  it('finds the saved step', () => expect(resumeIndex(lesson, headingOf(lesson.steps[2]))).toBe(2));
  it('still finds it after a step is added before it', () => {
    const longer = { ...lesson, steps: [{ kind: 'read' as const, title: 'New', body: [] }, ...lesson.steps] };
    expect(resumeIndex(longer, headingOf(lesson.steps[2]))).toBe(3);
  });
  it('starts over when there is no saved step, or it is gone', () => {
    expect(resumeIndex(lesson, undefined)).toBe(0);
    expect(resumeIndex(lesson, 'Removed step')).toBe(0);
  });
});

it('plain removes bold marks', () => expect(plain('a **b** c **d**')).toBe('a b c d'));
