import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { TOOL_IDS, type ToolId } from '@/content/types';
import { palettes, type Colors } from '@/theme';

export const KEY = 'koala-bot.v1';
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
};

const initial: Saved = {
  welcomed: false,
  tool: 'claude',
  textSize: 'standard',
  appearance: 'system',
  done: {},
  place: {},
  answers: {},
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const oneOf = <T,>(options: T[], v: unknown, fallback: T) => (options.includes(v as T) ? (v as T) : fallback);
const strings = (v: unknown) =>
  Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter((e): e is [string, string] => typeof e[1] === 'string'));

/** Reads saved data, replacing any value this version does not understand. Throws if it is not saved data at all. */
function parse(raw: string): Saved {
  const v: unknown = JSON.parse(raw);
  if (!isObject(v)) throw new Error('Saved data is not an object');
  return {
    welcomed: v.welcomed === true,
    tool: oneOf(TOOL_IDS, v.tool, initial.tool),
    textSize: oneOf(TEXT_SIZES.map((t) => t.value), v.textSize, initial.textSize),
    appearance: oneOf(APPEARANCES, v.appearance, initial.appearance),
    done: strings(v.done),
    place: strings(v.place),
    answers: Object.fromEntries(Object.entries(isObject(v.answers) ? v.answers : {}).map(([id, a]) => [id, strings(a)])),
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

type Settings = Pick<Saved, 'welcomed' | 'tool' | 'textSize' | 'appearance'> & {
  colors: Colors;
  isDark: boolean;
  scale: number;
  update: (change: Partial<Pick<Saved, 'welcomed' | 'tool' | 'textSize' | 'appearance'>>) => void;
};

type Progress = Pick<Saved, 'done' | 'place' | 'answers'> & {
  /** Pass null when the reader is back at the start. */
  savePlace: (lessonId: string, heading: string | null) => void;
  saveAnswer: (lessonId: string, question: string, option: string) => void;
  finish: (lessonId: string) => void;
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

  const { welcomed, tool, textSize, appearance, done, place, answers } = saved ?? initial;

  const settings = useMemo<Settings>(() => {
    const isDark = appearance === 'system' ? system === 'dark' : appearance === 'dark';
    return {
      welcomed,
      tool,
      textSize,
      appearance,
      isDark,
      colors: isDark ? palettes.dark : palettes.light,
      scale: SCALE[textSize],
      update: (change) => patch((s) => ({ ...s, ...change })),
    };
  }, [welcomed, tool, textSize, appearance, system, patch]);

  const progress = useMemo<Progress>(
    () => ({
      done,
      place,
      answers,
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
      resetProgress: () => patch((s) => ({ ...s, done: {}, place: {}, answers: {} })),
    }),
    [done, place, answers, patch],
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
