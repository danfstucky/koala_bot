// Checks lesson data for mistakes TypeScript can't see, using the same module list the app shows.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { allLessons, findLesson, headingOf, nextLesson, modules, plain, resumeIndex } from '@/content';
import { LABELS, SAMPLES, blanksIn, choices, fillPrompt, promptParts } from '@/content/blanks';
import { drawQuiz, finalQuestions, findQuestion, PASS_MARK, PER_MODULE, QUIZ_LENGTH, TERMS_PER_RUN } from '@/content/finalQuiz';
import { glossary } from '@/content/glossary';
import { prompts } from '@/content/prompts';
import { dueReview, REVIEW_LENGTH, type Review } from '@/content/review';
import { searchLessons } from '@/content/search';
import { stepSpeech } from '@/content/speech';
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
  it('shows every module file', () => {
    const files = readdirSync(join(__dirname, '../content/modules')).map((f) => f.replace('.ts', ''));
    expect(modules.map((t) => t.id).sort()).toEqual(files.sort());
  });

  it('has no repeated ids or terms', () => {
    expect(repeated(ids)).toEqual([]);
    expect(repeated(prompts.map((p) => p.id))).toEqual([]);
    expect(repeated(glossary.map((g) => g.term))).toEqual([]);
  });

  it('keeps the glossary in alphabetical order', () => {
    const terms = glossary.map((g) => g.term);
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b, 'en')));
  });

  it('links words to lessons that exist', () => {
    expect(glossary.filter((g) => g.lesson && !ids.includes(g.lesson))).toEqual([]);
  });

  it('has no dashes or ** in prompts, glossary words, or module titles and summaries', () => {
    const copy = [
      ...prompts.flatMap((p) => [p.title, p.text]),
      ...glossary.flatMap((g) => [g.term, g.meaning]),
      ...modules.flatMap((m) => [m.title, m.summary]),
    ];
    expect(copy.filter((t) => /[—–]|\*\*/.test(t))).toEqual([]);
  });

  it.each([
    ['lesson', /“([^”]+)” shows you how\b/g, lessons.map((l) => l.title)],
    ['module', /\*\*([^*]+)\*\* module\b/g, modules.map((m) => m.title)],
  ])('only mentions a %s by its real title', (_, mention, titles) => {
    const rich = lessons.flatMap((l) => l.steps.flatMap((s) => texts(s).rich));
    const named = rich.flatMap((t) => [...t.matchAll(mention)].map((m) => m[1]));
    expect(named.length).toBeGreaterThan(0);
    expect(named.filter((n) => !titles.includes(n))).toEqual([]);
  });
});

describe.each(lessons)('lesson $id', (lesson) => {
  it('has a quiz with a valid answer, and a recap', () => {
    const quizzes = lesson.steps.filter((s) => s.kind === 'quiz');
    expect(quizzes.length).toBeGreaterThan(0);
    for (const q of quizzes) expect(q.options[q.answer]).toBeDefined();
    expect(lesson.recap.length).toBeGreaterThan(0);
  });

  it('has a picture', () => {
    expect(lesson.steps.some((s) => 'art' in s && s.art)).toBe(true);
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

describe('final quiz', () => {
  it('has a pool of 80, and draws 20', () => {
    expect(finalQuestions).toHaveLength(80);
    expect(QUIZ_LENGTH).toBe(20);
    expect(drawQuiz()).toHaveLength(QUIZ_LENGTH);
    expect(PASS_MARK).toBeLessThanOrEqual(QUIZ_LENGTH);
  });

  it('has no repeated ids or questions', () => {
    expect(repeated(finalQuestions.map((q) => q.id))).toEqual([]);
    expect(repeated(finalQuestions.map((q) => q.question))).toEqual([]);
  });

  // The quiz would never draw one, but the quick review would still ask it.
  it('has no questions from a module the quiz leaves out', () => {
    expect(finalQuestions.filter((q) => PER_MODULE[q.module] === 0).map((q) => q.id)).toEqual([]);
  });

  it.each(finalQuestions)('$id links to a lesson in its module, and has clean text', (q) => {
    expect(findLesson(q.lesson)?.module.id).toBe(q.module);
    expect(repeated(q.options)).toEqual([]);
    expect(JSON.stringify(q)).not.toMatch(/[—–]|\*\*/);
  });

  it('cannot be passed by always picking the same place, or the longest answer', () => {
    const { length } = finalQuestions;
    for (const place of [0, 1, 2]) expect(finalQuestions.filter((q) => q.answer === place).length / length).toBeLessThan(0.5);
    const longest = finalQuestions.filter((q) => q.options.every((o) => o.length <= q.options[q.answer].length));
    expect(longest.length / length).toBeLessThan(0.5);
  });

  it('draws the right number of terms, and from each module, without repeats', () => {
    for (let i = 0; i < 50; i++) {
      const drawn = drawQuiz();
      expect(repeated(drawn)).toEqual([]);
      expect(drawn.filter((id) => findQuestion(id)!.term)).toHaveLength(TERMS_PER_RUN);
      for (const [module, count] of Object.entries(PER_MODULE)) {
        expect(drawn.filter((id) => !findQuestion(id)!.term && findQuestion(id)!.module === module)).toHaveLength(count);
      }
    }
  });

  it('avoids the questions from the last run', () => {
    for (let i = 0; i < 50; i++) {
      const last = drawQuiz();
      expect(drawQuiz(last).filter((id) => last.includes(id))).toEqual([]);
    }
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

describe('searchLessons', () => {
  const search = (q: string) => searchLessons(q).map((l) => l.lesson.id);
  it('puts title matches first', () => {
    // "AI that takes action" comes earlier in the module, but only the other title says "agents".
    const found = search('agents');
    expect(found).toContain('agents');
    expect(found.indexOf('scheduled-agents')).toBeLessThan(found.indexOf('agents'));
  });
  it.each([
    ['images', 'images'],
    ['password', 'what-not-to-share'],
    ['google sheets', 'excel-formulas'],
    ['connectors', 'connected-apps'],
    ['powerpoint', 'slides'],
    ['how do I make a picture', 'images'],
    ['emails', 'email'],
    ['hooks', 'what-is-a-hook'],
    ['excel formulas', 'excel-formulas'],
    ['what is ai', 'what-is-ai'],
    ['claude code', 'what-are-coding-tools'],
    ['codex', 'what-are-coding-tools'],
    ['cowork', 'inside-claude'],
    ['dots', 'inside-chatgpt'],
    ['notebooklm', 'inside-gemini'],
    ['tools', 'what-are-tools'],
    ['complaint', 'customer-replies'],
    ['resume', 'job-hunting'],
    ['contract', 'long-documents'],
    ['interview', 'job-hunting'],
  ])('%j finds %s near the top', (query, id) => expect(search(query).slice(0, 3)).toContain(id));
  it('ignores filler words', () => expect(search('how do I plan a trip')).toEqual(search('plan trip')));
  it('finds lessons by module name', () => expect(search(' EXCEL ')).toEqual(expect.arrayContaining(['excel-formulas', 'excel-analysis'])));
  it('finds lessons by the glossary words they teach', () => expect(search('hallucination')).toContain('made-up-answers'));
  it('needs every word to match', () => expect(search('trip zzz')).toEqual([]));
  it('matches the start of words only', () => expect(search('mail')).not.toContain('email'));
  it('finds nothing for a blank search', () => expect(search('  ')).toEqual([]));
});

describe('prompt blanks', () => {
  const all = [...prompts.map((p) => p.text), ...lessons.flatMap((l) => l.steps.flatMap((s) => (s.kind === 'try' ? [s.prompt] : [])))];

  it.each(all)('gives every blank its own label, and copies unchanged when nothing is filled in: %s', (text) => {
    const parts = promptParts(text);
    expect(fillPrompt(parts, {})).toBe(text);
    expect(repeated(blanksIn(parts).map((b) => b.label))).toEqual([]);
  });

  it('has no label for a blank that no prompt uses', () => {
    const used = new Set(all.flatMap((text) => blanksIn(promptParts(text)).map((b) => b.key)));
    expect([...Object.keys(SAMPLES), ...Object.keys(LABELS)].filter((key) => !used.has(key))).toEqual([]);
  });

  it('fills in blanks, and leaves the empty ones and [paste] in brackets', () => {
    const parts = promptParts('For [who], [30] minutes, about [topic]: [paste, without names]. Use [brackets]. Again, [who].');
    expect(blanksIn(parts).map((b) => [b.label, b.hint])).toEqual([['Who it’s for', undefined], ['Minutes per meal', '30'], ['Topic', undefined]]);
    expect(fillPrompt(parts, { who: ' $& us ', topic: '  ' })).toBe('For $& us, [30] minutes, about [topic]: [paste, without names]. Use [brackets]. Again, $& us.');
  });
});

it.each([
  ['a / b / c', 'a, b or c'],
  ['a / b', 'a or b'],
  ['budget, dates, must-haves', 'budget, dates, must-haves'],
])('choices reads %j as %j', (text, spoken) => expect(choices(text)).toBe(spoken));

describe('dueReview', () => {
  const now = new Date(2026, 5, 20, 12).getTime();
  const ago = (days: number) => new Date(now - days * 24 * 60 * 60 * 1000).toISOString();
  const everyLesson = (days: number) => Object.fromEntries(ids.map((id) => [id, ago(days)]));
  const seen = (right: boolean, days: number): Record<string, Review> => Object.fromEntries(finalQuestions.map((q) => [q.id, { at: ago(days), right }]));
  const one = finalQuestions[5].id;

  it('waits a day after a lesson', () => {
    expect(dueReview(everyLesson(0.9), {}, now)).toEqual([]);
    expect(dueReview(everyLesson(1), {}, now)).toHaveLength(REVIEW_LENGTH);
  });
  it('only asks about finished lessons', () => {
    const { lesson } = finalQuestions[0];
    const own = finalQuestions.filter((q) => q.lesson === lesson).length;
    expect(dueReview({ [lesson]: ago(9) }, {}, now)).toHaveLength(own >= REVIEW_LENGTH ? REVIEW_LENGTH : 0);
    expect(dueReview({}, {}, now)).toEqual([]);
  });
  it('brings a missed question back after a day, and a right one after two weeks', () => {
    expect(dueReview(everyLesson(60), seen(true, 13), now)).toEqual([]);
    expect(dueReview(everyLesson(60), seen(true, 14), now)).toHaveLength(REVIEW_LENGTH);
    expect(dueReview(everyLesson(60), seen(false, 1), now)).toHaveLength(REVIEW_LENGTH);
  });
  it('puts missed questions first', () => {
    expect(dueReview(everyLesson(60), { ...seen(true, 30), [one]: { at: ago(2), right: false } }, now)[0]).toBe(one);
  });
  it('offers a shorter review for a missed question, but not for a right one', () => {
    const last = (right: boolean) => ({ ...seen(true, 1), [one]: { at: ago(20), right } });
    expect(dueReview(everyLesson(60), last(false), now)).toEqual([one]);
    expect(dueReview(everyLesson(60), last(true), now)).toEqual([]);
  });
  it('then puts the ones that have waited longest first', () => {
    const reviews = { ...seen(true, 20), [finalQuestions[9].id]: { at: ago(40), right: true }, [one]: { at: ago(30), right: true } };
    expect(dueReview(everyLesson(60), reviews, now).slice(0, 2)).toEqual([finalQuestions[9].id, one]);
  });
  it('asks for three a day, and keeps the rest if the reader stops part-way', () => {
    const first = dueReview(everyLesson(60), {}, now);
    const after = (n: number) => Object.fromEntries(first.slice(0, n).map((id) => [id, { at: ago(0), right: true }]));
    expect(dueReview(everyLesson(60), after(1), now)).toEqual(first.slice(1));
    expect(dueReview(everyLesson(60), after(3), now)).toEqual([]);
    expect(dueReview(everyLesson(60), after(3), now + 24 * 60 * 60 * 1000)).toHaveLength(REVIEW_LENGTH);
  });
  it('ignores dates it can’t read', () => expect(dueReview(Object.fromEntries(ids.map((id) => [id, 'x'])), {}, now)).toEqual([]));
});

describe('stepSpeech', () => {
  it.each(lessons)('$id reads every step without marks', (lesson) => {
    for (const step of lesson.steps) {
      const spoken = stepSpeech(step, 'claude');
      expect(spoken[0]).toBe(headingOf(step));
      expect(spoken.length).toBeGreaterThan(1);
      expect(spoken.filter((t) => /\*\*|[[\]]/.test(t) || !t.trim())).toEqual([]);
    }
  });
  it('doesn’t give away a quiz answer until it’s checked', () => {
    const step: Step = { kind: 'quiz', question: 'Q?', options: ['A', 'B'], answer: 1, why: 'Because.' };
    expect(stepSpeech(step, 'claude')).toEqual(['Q?', 'Answer 1: A', 'Answer 2: B']);
    expect(stepSpeech(step, 'claude', true)).toEqual(['Q?', 'The answer is: B', 'Because.']);
  });
});
