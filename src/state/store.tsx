import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { FUR_IDS, GRADUATE, HAT_IDS, PLAIN, type Look } from '@/theme/koalaLooks';
import { drawQuiz, findQuestion, isFinished, isPass, scoreOf, type QuizRun } from '@/content/finalQuiz';
import type { Review } from '@/content/review';
import { TOOL_IDS, type ToolId } from '@/content/types';
import { palettes, type Colors } from '@/theme';

export const KEY = 'koalafied-ai.v1';
/** Saved data we could not read is copied here before a fresh start. */
export const UNREADABLE_KEY = `${KEY}.unreadable`;

export type TextSize = 'standard' | 'large' | 'largest';
export type Appearance = 'system' | 'light' | 'dark';
const SCALE: Record<TextSize, number> = { standard: 1, large: 1.15, largest: 1.3 };
const APPEARANCES: Appearance[] = ['system', 'light', 'dark'];

export const TEXT_SIZES: { value: TextSize; label: string }[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'large', label: 'Large' },
  { value: 'largest', label: 'Largest' },
];

/** The optional quiz on the whole course. It never counts toward finished lessons. */
export type FinalQuiz = {
  /** When it was first passed. */
  passed: string | null;
  /** Kept with the length of that quiz, in case the length changes later. */
  best: { score: number; total: number } | null;
  /** The latest run, finished or not. */
  run: QuizRun | null;
};

type Saved = {
  welcomed: boolean;
  tool: ToolId;
  textSize: TextSize;
  appearance: Appearance;
  /** Lesson id to the date it was finished. */
  done: Record<string, string>;
  /** Lesson id to the heading of the step the reader stopped on, so adding or moving steps is safe. */
  place: Record<string, string>;
  /** Lesson id to its quiz questions and the option picked. Cleared when the lesson is finished. */
  answers: Record<string, Record<string, string>>;
  finalQuiz: FinalQuiz;
  /** Final quiz question id to the last time it came up in a quick review. */
  reviews: Record<string, Review>;
  /** The koala's color and hat. Stays plain until the final quiz is passed. */
  look: Look;
};

const initial: Saved = {
  welcomed: false,
  tool: 'claude',
  textSize: 'standard',
  appearance: 'system',
  done: {},
  place: {},
  answers: {},
  finalQuiz: { passed: null, best: null, run: null },
  reviews: {},
  look: PLAIN,
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const oneOf = <T,>(options: T[], v: unknown, fallback: T) => (options.includes(v as T) ? (v as T) : fallback);
const strings = (v: unknown) =>
  Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter((e): e is [string, string] => typeof e[1] === 'string'));

const parseReviews = (v: unknown) =>
  Object.fromEntries(
    Object.entries(isObject(v) ? v : {}).flatMap(([id, r]): [string, Review][] =>
      isObject(r) && typeof r.at === 'string' && !Number.isNaN(Date.parse(r.at)) && typeof r.right === 'boolean' ? [[id, { at: r.at, right: r.right }]] : [],
    ),
  );

function parseFinalQuiz(v: unknown): FinalQuiz {
  if (!isObject(v)) return initial.finalQuiz;
  const saved = isObject(v.run) ? v.run : {};
  // A run with a question that has since been removed can't be finished, so it's dropped.
  const ids = Array.isArray(saved.ids) && saved.ids.length > 0 && saved.ids.every((id) => typeof id === 'string' && findQuestion(id)) ? (saved.ids as string[]) : null;
  const marks = Object.fromEntries(
    Object.entries(strings(saved.marks)).filter((e): e is [string, 'right' | 'wrong'] => e[1] === 'right' || e[1] === 'wrong'),
  );
  const best = isObject(v.best) ? v.best : {};
  return {
    passed: typeof v.passed === 'string' ? v.passed : null,
    best: typeof best.score === 'number' && typeof best.total === 'number' ? { score: best.score, total: best.total } : null,
    run: ids ? { ids, marks } : null,
  };
}

/** Reads saved data, replacing any value this version does not understand. Throws if it is not saved data at all. */
function parse(raw: string): Saved {
  const v: unknown = JSON.parse(raw);
  if (!isObject(v)) throw new Error('Saved data is not an object');
  const finalQuiz = parseFinalQuiz(v.finalQuiz);
  const look = finalQuiz.passed !== null && isObject(v.look) ? v.look : {};
  return {
    welcomed: v.welcomed === true,
    tool: oneOf(TOOL_IDS, v.tool, initial.tool),
    textSize: oneOf(TEXT_SIZES.map((t) => t.value), v.textSize, initial.textSize),
    appearance: oneOf(APPEARANCES, v.appearance, initial.appearance),
    done: strings(v.done),
    place: strings(v.place),
    answers: Object.fromEntries(Object.entries(isObject(v.answers) ? v.answers : {}).map(([id, a]) => [id, strings(a)])),
    finalQuiz,
    reviews: parseReviews(v.reviews),
    look: { fur: oneOf(FUR_IDS, look.fur, PLAIN.fur), hat: oneOf(HAT_IDS, look.hat, PLAIN.hat) },
  };
}

/** `canSave` is false when saving could destroy progress we failed to read. */
async function load(): Promise<{ saved: Saved; canSave: boolean }> {
  let raw: string | null;
  try {
    raw = await AsyncStorage.getItem(KEY).catch(() => AsyncStorage.getItem(KEY));
  } catch {
    return { saved: initial, canSave: false };
  }
  if (raw === null) return { saved: initial, canSave: true };
  try {
    return { saved: parse(raw), canSave: true };
  } catch {
    const backedUp = await AsyncStorage.setItem(UNREADABLE_KEY, raw).then(
      () => true,
      () => false,
    );
    return { saved: initial, canSave: backedUp };
  }
}

type Settings = Pick<Saved, 'welcomed' | 'tool' | 'textSize' | 'appearance' | 'look'> & {
  colors: Colors;
  isDark: boolean;
  scale: number;
  update: (change: Partial<Pick<Saved, 'welcomed' | 'tool' | 'textSize' | 'appearance' | 'look'>>) => void;
};

type Progress = Pick<Saved, 'done' | 'place' | 'answers' | 'finalQuiz' | 'reviews'> & {
  /** Pass null when the reader is back at the start. */
  savePlace: (lessonId: string, heading: string | null) => void;
  saveAnswer: (lessonId: string, question: string, option: string) => void;
  finish: (lessonId: string) => void;
  /** Draws new questions, dropping any run in progress. */
  startFinalQuiz: () => void;
  /** Saves an answer. The last one settles the score, so closing the app early can't lose a pass. */
  markFinalQuiz: (questionId: string, right: boolean) => void;
  /** Saves how a question went in a quick review. */
  markReview: (questionId: string, right: boolean) => void;
  resetProgress: () => void;
};

// Two contexts, so moving through a lesson does not re-render every piece of text in the app.
const SettingsContext = createContext<Settings | null>(null);
const ProgressContext = createContext<Progress | null>(null);

function without<T>(record: Record<string, T>, id: string) {
  const { [id]: _, ...rest } = record;
  return rest;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [saved, setSaved] = useState<Saved | null>(null);
  /** What storage already holds. Null means do not write at all. */
  const stored = useRef<Saved | null>(null);

  useEffect(() => {
    load().then((result) => {
      stored.current = result.canSave ? result.saved : null;
      setSaved(result.saved);
    });
  }, []);

  useEffect(() => {
    if (!saved || !stored.current || saved === stored.current) return;
    stored.current = saved;
    AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(() => {});
  }, [saved]);

  const patch = useCallback((fn: (s: Saved) => Saved) => setSaved((s) => (s ? fn(s) : s)), []);

  const { welcomed, tool, textSize, appearance, done, place, answers, finalQuiz, reviews, look } = saved ?? initial;

  const settings = useMemo<Settings>(() => {
    const isDark = appearance === 'system' ? system === 'dark' : appearance === 'dark';
    return {
      welcomed,
      tool,
      textSize,
      appearance,
      look,
      isDark,
      colors: isDark ? palettes.dark : palettes.light,
      scale: SCALE[textSize],
      // The koala can only change once the final quiz is passed.
      update: (change) => patch((s) => ({ ...s, ...change, look: (s.finalQuiz.passed !== null && change.look) || s.look })),
    };
  }, [welcomed, tool, textSize, appearance, look, system, patch]);

  const progress = useMemo<Progress>(
    () => ({
      done,
      place,
      answers,
      finalQuiz,
      reviews,
      savePlace: (id, heading) =>
        patch((s) => ({ ...s, place: heading === null ? without(s.place, id) : { ...s.place, [id]: heading } })),
      saveAnswer: (id, question, option) =>
        patch((s) => ({ ...s, answers: { ...s.answers, [id]: { ...s.answers[id], [question]: option } } })),
      finish: (id) =>
        patch((s) => ({
          ...s,
          place: without(s.place, id),
          answers: without(s.answers, id),
          done: { ...s.done, [id]: s.done[id] ?? new Date().toISOString() },
        })),
      startFinalQuiz: () => {
        const ids = drawQuiz(finalQuiz.run?.ids);
        patch((s) => ({ ...s, finalQuiz: { ...s.finalQuiz, run: { ids, marks: {} } } }));
      },
      markFinalQuiz: (id, right) =>
        patch((s) => {
          const { passed, best, run } = s.finalQuiz;
          if (!run || !run.ids.includes(id) || run.marks[id]) return s;
          const marked: QuizRun = { ...run, marks: { ...run.marks, [id]: right ? 'right' : 'wrong' } };
          if (!isFinished(marked)) return { ...s, finalQuiz: { passed, best, run: marked } };
          const result = { score: scoreOf(marked), total: marked.ids.length };
          const beaten = !best || result.score / result.total > best.score / best.total;
          const firstPass = !passed && isPass(marked);
          return {
            ...s,
            finalQuiz: { passed: firstPass ? new Date().toISOString() : passed, best: beaten ? result : best, run: marked },
            look: firstPass ? GRADUATE : s.look,
          };
        }),
      markReview: (id, right) => patch((s) => ({ ...s, reviews: { ...s.reviews, [id]: { at: new Date().toISOString(), right } } })),
      resetProgress: () =>
        patch((s) => ({ ...s, done: {}, place: {}, answers: {}, finalQuiz: initial.finalQuiz, reviews: {}, look: PLAIN })),
    }),
    [done, place, answers, finalQuiz, reviews, patch],
  );

  // The splash screen stays up until saved progress is read.
  if (!saved) return null;
  return (
    <SettingsContext value={settings}>
      <ProgressContext value={progress}>{children}</ProgressContext>
    </SettingsContext>
  );
}

/** Text size, colors and other preferences. */
export function useSettings() {
  const settings = use(SettingsContext);
  if (!settings) throw new Error('useSettings must be used inside StoreProvider');
  return settings;
}

/** Finished lessons, and the reader's place in the others. */
export function useProgress() {
  const progress = use(ProgressContext);
  if (!progress) throw new Error('useProgress must be used inside StoreProvider');
  return progress;
}
