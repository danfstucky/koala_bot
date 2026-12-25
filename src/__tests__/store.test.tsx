import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, render, waitFor } from '@testing-library/react-native';
import { useEffect } from 'react';

import { finalQuestions, PASS_MARK, QUIZ_LENGTH } from '@/content/finalQuiz';
import { KEY, StoreProvider, UNREADABLE_KEY, useProgress, useSettings } from '@/state/store';

type Store = ReturnType<typeof useSettings> & ReturnType<typeof useProgress>;

let store: Store | null;
let settingsRenders: number;

function ReadBoth() {
  const settings = useSettings();
  const progress = useProgress();
  useEffect(() => {
    store = { ...settings, ...progress };
  });
  return null;
}
function ReadSettings() {
  const settings = useSettings();
  // Runs once per new settings value, which is what makes text re-render.
  useEffect(() => {
    settingsRenders++;
  }, [settings]);
  return null;
}

async function open() {
  store = null;
  settingsRenders = 0;
  const view = await render(
    <StoreProvider>
      <ReadBoth />
      <ReadSettings />
    </StoreProvider>,
  );
  await waitFor(() => expect(store).not.toBeNull());
  return view;
}
const onDisk = async () => JSON.parse((await AsyncStorage.getItem(KEY))!);

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});
afterEach(() => jest.restoreAllMocks());

it('starts fresh on first run, without writing', async () => {
  await open();
  expect(store).toMatchObject({ welcomed: false, tool: 'claude', textSize: 'standard', appearance: 'system', done: {}, place: {} });
  expect(AsyncStorage.setItem).not.toHaveBeenCalled();
});

it('fills in anything missing from saved data', async () => {
  await AsyncStorage.setItem(KEY, JSON.stringify({ welcomed: true, done: { a: 'x' } }));
  await open();
  expect(store).toMatchObject({ welcomed: true, tool: 'claude', done: { a: 'x' }, place: {}, answers: {} });
});

it('replaces values it does not understand, and keeps the rest', async () => {
  const saved = { tool: 'old-tool', textSize: 9, appearance: null, done: { a: 'x', b: 4 }, place: { a: 3, b: 'Step' }, answers: { a: 'no', b: { q: 'o' } } };
  await AsyncStorage.setItem(KEY, JSON.stringify(saved));
  await open();
  expect(store).toMatchObject({ tool: 'claude', textSize: 'standard', scale: 1, appearance: 'system' });
  expect(store!.done).toEqual({ a: 'x' });
  expect(store!.place).toEqual({ b: 'Step' });
  expect(store!.answers).toEqual({ a: {}, b: { q: 'o' } });
});

it.each(['{broken', '[]', 'null'])('backs up unreadable data (%s) before saving over it', async (raw) => {
  await AsyncStorage.setItem(KEY, raw);
  await open();
  expect(await AsyncStorage.getItem(KEY)).toBe(raw);
  expect(await AsyncStorage.getItem(UNREADABLE_KEY)).toBe(raw);
  await act(() => store!.finish('a'));
  expect(Object.keys((await onDisk()).done)).toEqual(['a']);
});

it('never writes over unreadable data if the backup fails', async () => {
  await AsyncStorage.setItem(KEY, '{broken');
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('full'));
  await open();
  await act(() => store!.finish('a'));
  expect(await AsyncStorage.getItem(KEY)).toBe('{broken');
});

it('keeps saved progress when storage cannot be read', async () => {
  const raw = JSON.stringify({ welcomed: true, done: { a: 'x' } });
  await AsyncStorage.setItem(KEY, raw);
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('busy')).mockRejectedValueOnce(new Error('busy'));
  await open();
  await act(() => store!.finish('b'));
  expect(store!.done).toHaveProperty('b');
  expect(await AsyncStorage.getItem(KEY)).toBe(raw);
});

it('tries a second time before giving up on a read', async () => {
  await AsyncStorage.setItem(KEY, JSON.stringify({ done: { a: 'x' } }));
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('busy'));
  await open();
  expect(store!.done).toEqual({ a: 'x' });
});

it('finishing clears the place and answers, and keeps the first finish date', async () => {
  await open();
  await act(() => {
    store!.savePlace('a', 'Step');
    store!.saveAnswer('a', 'Q', 'Yes');
    store!.savePlace('b', 'Other');
  });
  expect(await onDisk()).toMatchObject({ place: { a: 'Step', b: 'Other' }, answers: { a: { Q: 'Yes' } } });

  await act(() => store!.finish('a'));
  const first = store!.done.a;
  expect(await onDisk()).toMatchObject({ place: { b: 'Other' }, answers: {}, done: { a: first } });
  expect(store!.place).toEqual({ b: 'Other' });

  jest.spyOn(Date.prototype, 'toISOString').mockReturnValue('later');
  await act(() => store!.finish('a'));
  expect(store!.done.a).toBe(first);
});

it('clearing progress keeps settings', async () => {
  await open();
  await act(() => {
    store!.update({ welcomed: true, tool: 'gemini' });
    store!.finish('a');
    store!.savePlace('b', 'Step');
    store!.saveAnswer('b', 'Q', 'Yes');
  });
  await act(() => store!.resetProgress());
  expect(await onDisk()).toMatchObject({ welcomed: true, tool: 'gemini', done: {}, place: {}, answers: {} });
});

describe('final quiz', () => {
  const play = async (right: number) => {
    await act(() => store!.startFinalQuiz());
    for (const [i, id] of store!.finalQuiz.run!.ids.entries()) await act(() => store!.markFinalQuiz(id, i < right));
  };

  it('does not pass one short of the mark, or count toward lessons', async () => {
    await open();
    await play(PASS_MARK - 1);
    expect(store!.finalQuiz).toMatchObject({ passed: null, best: { score: PASS_MARK - 1, total: QUIZ_LENGTH } });
    expect(store!.look).toEqual({ fur: 'gray', hat: 'none' });
    expect(store!.done).toEqual({});
  });

  it('gives a graduation cap on the first pass only, and keeps the best score', async () => {
    await open();
    await play(PASS_MARK);
    const { passed } = store!.finalQuiz;
    expect(passed).not.toBeNull();
    expect(store!.look.hat).toBe('cap');
    await act(() => store!.update({ look: { fur: 'sky', hat: 'crown' } }));
    await play(PASS_MARK + 2);
    await play(3);
    expect(store!.finalQuiz).toMatchObject({ passed, best: { score: PASS_MARK + 2, total: QUIZ_LENGTH } });
    expect(store!.look).toEqual({ fur: 'sky', hat: 'crown' });
    expect(await onDisk()).toMatchObject({ look: { fur: 'sky', hat: 'crown' }, finalQuiz: { passed } });
  });

  it('keeps the first answer to a question', async () => {
    await open();
    await act(() => store!.startFinalQuiz());
    const [id] = store!.finalQuiz.run!.ids;
    await act(() => store!.markFinalQuiz(id, false));
    await act(() => store!.markFinalQuiz(id, true));
    expect(store!.finalQuiz.run!.marks).toEqual({ [id]: 'wrong' });
  });

  it('drops a run with a question that no longer exists, and an unknown look, but keeps the pass', async () => {
    const finalQuiz = { passed: 'x', best: { score: 17, total: 20 }, run: { ids: [...finalQuestions.slice(0, 19).map((q) => q.id), 'gone'], marks: {} } };
    await AsyncStorage.setItem(KEY, JSON.stringify({ finalQuiz, look: { fur: 'plaid', hat: 'crown' } }));
    await open();
    expect(store!.finalQuiz).toEqual({ passed: 'x', best: { score: 17, total: 20 }, run: null });
    expect(store!.look).toEqual({ fur: 'gray', hat: 'crown' });
  });

  it('ignores saved marks it does not understand, so those questions are asked again', async () => {
    const ids = finalQuestions.slice(0, 4).map((q) => q.id);
    const marks = { [ids[0]]: 'right', [ids[1]]: 'maybe', [ids[2]]: 1, [ids[3]]: 'wrong' };
    await AsyncStorage.setItem(KEY, JSON.stringify({ finalQuiz: { passed: null, best: null, run: { ids, marks } } }));
    await open();
    expect(store!.finalQuiz.run).toEqual({ ids, marks: { [ids[0]]: 'right', [ids[3]]: 'wrong' } });
  });

  it('judges a saved run by its own length, not the current one', async () => {
    const ids = finalQuestions.slice(0, 10).map((q) => q.id);
    const marks = Object.fromEntries(ids.slice(0, -1).map((id, i) => [id, i < 7 ? 'right' : 'wrong']));
    await AsyncStorage.setItem(KEY, JSON.stringify({ finalQuiz: { passed: null, best: null, run: { ids, marks } } }));
    await open();
    await act(() => store!.markFinalQuiz(ids[9], true));
    expect(store!.finalQuiz.passed).not.toBeNull();
    expect(store!.finalQuiz.best).toEqual({ score: 8, total: 10 });
  });

  it('keeps the koala plain until the quiz is passed', async () => {
    await AsyncStorage.setItem(KEY, JSON.stringify({ look: { fur: 'sky', hat: 'crown' } }));
    await open();
    expect(store!.look).toEqual({ fur: 'gray', hat: 'none' });
    await act(() => store!.update({ textSize: 'large', look: { fur: 'sky', hat: 'crown' } }));
    expect(store!.look).toEqual({ fur: 'gray', hat: 'none' });
    expect(store!.textSize).toBe('large');
  });

  it('is cleared with the rest of the progress', async () => {
    await open();
    await play(PASS_MARK);
    await act(() => store!.resetProgress());
    expect(store!.finalQuiz).toEqual({ passed: null, best: null, run: null });
    expect(store!.look).toEqual({ fur: 'gray', hat: 'none' });
  });
});

it('does not re-render text when only progress changes', async () => {
  await open();
  const before = settingsRenders;
  await act(() => store!.savePlace('a', 'Step'));
  expect(settingsRenders).toBe(before);
  await act(() => store!.update({ textSize: 'large' }));
  expect(settingsRenders).toBeGreaterThan(before);
});

it('saves reviews, drops ones it does not understand, and clears them with progress', async () => {
  const at = '2026-06-01T10:00:00.000Z';
  await AsyncStorage.setItem(KEY, JSON.stringify({ reviews: { a: { at, right: true }, b: { at: 'x', right: true }, c: { at }, d: 4 } }));
  await open();
  expect(store!.reviews).toEqual({ a: { at, right: true } });
  const before = Date.now();
  await act(() => store!.markReview('a', false));
  const { a } = (await onDisk()).reviews;
  expect(a.right).toBe(false);
  expect(Date.parse(a.at)).toBeGreaterThanOrEqual(before);
  await act(() => store!.resetProgress());
  expect((await onDisk()).reviews).toEqual({});
});
