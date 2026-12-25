import { glossary } from './glossary';
import { allLessons, headingOf } from './index';
import type { Lesson, Step } from './types';

/** Words that say little about the topic, so "how do I make a picture" looks for "make" and "picture". */
const FILLER = new Set(
  'a about ai am an and are at be can could did do does for from get how i if im in is it its me my of on or please should so that the there this to want was what whats when where which who why will with would you your'.split(' '),
);

const wordsIn = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/** The singular of a regular plural. Other words come back unchanged, or shortened the same way every time. */
function singular(word: string) {
  if (word.length < 4 || word === 'news' || /(ss|us|is)$/.test(word)) return word;
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  return word.replace(/(ss|x|ch|sh)es$|s$/, '$1');
}

/** The teaching text of a step. Wrong quiz answers are left out because they're often off topic. */
function bodyOf(step: Step): string[] {
  switch (step.kind) {
    case 'read':
      return step.body;
    case 'list':
      return [step.intro ?? '', ...step.items.flatMap((i) => [i.head, i.text])];
    case 'chat':
      return [step.intro ?? '', ...step.turns.map((t) => t.text), step.note ?? ''];
    case 'compare':
      return [step.better, step.why];
    case 'how':
      return [step.intro ?? '', ...Object.values(step.tools).flat(), step.note ?? ''];
    case 'quiz':
      return [step.options[step.answer], step.why];
    case 'try':
      return [step.intro, step.prompt];
  }
}

type Entry = { word: string; singular: string; weight: number; count: number };

/** Every word in a lesson, with the weight of the most prominent place it appears. */
function indexOf(lesson: Lesson, moduleTitle: string) {
  const entries = new Map<string, Entry>();
  const add = (weight: number, texts: string[]) => {
    for (const word of wordsIn(texts.join(' '))) {
      const entry = entries.get(word);
      if (entry) entry.count++;
      else entries.set(word, { word, singular: singular(word), weight, count: 1 });
    }
  };
  // Most prominent first, because a word keeps its first weight.
  add(3, [lesson.title]);
  add(2, [lesson.summary, moduleTitle, ...lesson.steps.map(headingOf), ...glossary.filter((g) => g.lesson === lesson.id).map((g) => g.term)]);
  add(1, [...lesson.steps.flatMap(bodyOf), ...lesson.recap]);
  return [...entries.values()];
}

const indexed = allLessons.map((found) => ({ found, words: indexOf(found.lesson, found.module.title) }));

/**
 * Lessons that contain every word typed, ignoring filler words. A typed word matches the start of a word, or its plural or singular.
 * Words in titles count most, then summaries and headings, then the rest of the lesson. Ties go to the lesson that uses them more.
 */
export function searchLessons(query: string) {
  const typed = wordsIn(query);
  const topic = typed.filter((t) => !FILLER.has(t));
  const wanted = (topic.length ? topic : typed).map((t) => ({ start: t, singular: singular(t) }));
  if (!wanted.length) return [];
  return indexed
    .map(({ found, words }) => {
      let weight = 0;
      let count = 0;
      for (const w of wanted) {
        let best = 0;
        for (const entry of words) {
          if (!entry.word.startsWith(w.start) && entry.singular !== w.singular) continue;
          best = Math.max(best, entry.weight);
          count += entry.count;
        }
        if (!best) return { found, weight: 0, count: 0 };
        weight += best;
      }
      return { found, weight, count };
    })
    .filter((r) => r.weight > 0)
    .sort((a, b) => b.weight - a.weight || b.count - a.count)
    .map((r) => r.found);
}
