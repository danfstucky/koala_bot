import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, render, waitFor } from '@testing-library/react-native';
import { useEffect } from 'react';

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

it('does not re-render text when only progress changes', async () => {
  await open();
  const before = settingsRenders;
  await act(() => store!.savePlace('a', 'Step'));
  expect(settingsRenders).toBe(before);
  await act(() => store!.update({ textSize: 'large' }));
  expect(settingsRenders).toBeGreaterThan(before);
});
