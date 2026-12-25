// The prompt form, reading aloud and the quick review. Kept apart from screens.test.tsx, where one test can upset the ones after it.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import * as Clipboard from 'expo-clipboard';
import * as Speech from 'expo-speech';
import { renderRouter } from 'expo-router/testing-library';
import { AppState, Platform } from 'react-native';

import { allLessons } from '@/content';
import { finalQuestions } from '@/content/finalQuiz';
import { prompts } from '@/content/prompts';
import { stepSpeech } from '@/content/speech';
import { KEY } from '@/state/store';

const { lesson } = allLessons[0];

async function open(url: string, saved: object = {}) {
  await AsyncStorage.setItem(KEY, JSON.stringify({ welcomed: true, ...saved }));
  await renderRouter('./src/app', { initialUrl: url });
}
const press = (name: string | RegExp) => fireEvent.press(screen.getByRole('button', { name }));
const choose = (name: string) => fireEvent.press(screen.getByRole('radio', { name }));
/** Tells the app it moved to the background or came back. */
const appBecomes = (state: 'active' | 'background') =>
  act(() => jest.mocked(AppState.addEventListener).mock.calls.forEach(([event, listener]) => event === 'change' && listener(state)));
const onDisk = async () => JSON.parse((await AsyncStorage.getItem(KEY))!);

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

it('fills in a prompt before copying it', async () => {
  jest.mocked(Clipboard.setStringAsync).mockResolvedValue(true);
  const prompt = prompts.find((p) => p.id === 'fit')!;
  await open('/prompts');
  await screen.findByRole('button', { name: prompt.title });
  await press(prompt.title);
  await fireEvent.changeText(screen.getByLabelText('Your job'), 'nurse');
  expect(screen.getByText('nurse')).toBeOnTheScreen();
  await press('Copy this prompt');
  const filled = prompt.text.replace('[job]', 'nurse');
  expect(Clipboard.setStringAsync).toHaveBeenLastCalledWith(filled);
  expect(screen.getByRole('button', { name: 'Copied. Now paste it in.' })).toBeOnTheScreen();
  // Changing a blank means the copy is out of date.
  await fireEvent.changeText(screen.getByLabelText('Your job'), 'teacher');
  expect(screen.getByRole('button', { name: 'Copy this prompt' })).toBeOnTheScreen();
});

describe('reading aloud', () => {
  const url = `/lesson/${lesson.id}`;
  const spoken = () => jest.mocked(Speech.speak).mock.calls.map(([text]) => text);

  it('reads the step, and can be stopped', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    expect(spoken()).toEqual(stepSpeech(lesson.steps[0], 'claude'));
    await press('Stop reading');
    expect(Speech.stop).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeOnTheScreen();
  });

  it('goes back to Read aloud when it reaches the end', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    await act(() => (jest.mocked(Speech.speak).mock.lastCall![1]!.onDone as () => void)());
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeOnTheScreen();
  });

  it('picks up where it stopped, and starts over after the end or on a new step', async () => {
    const pieces = stepSpeech(lesson.steps[0], 'claude');
    const finishPiece = (i: number) => act(() => (jest.mocked(Speech.speak).mock.calls[i][1]!.onDone as () => void)());
    const readAgain = async () => {
      jest.mocked(Speech.speak).mockClear();
      await press('Read aloud');
    };
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await readAgain();
    await finishPiece(0);
    await press('Stop reading');
    await readAgain();
    expect(spoken()).toEqual(pieces.slice(1));

    for (let i = 0; i < pieces.length - 1; i++) await finishPiece(i);
    await readAgain();
    expect(spoken()).toEqual(pieces);

    await finishPiece(0);
    await press('Continue');
    await readAgain();
    expect(spoken()).toEqual(stepSpeech(lesson.steps[1], 'claude'));
  });

  it('stops when the step changes, and ignores a late callback', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    const late = jest.mocked(Speech.speak).mock.lastCall![1]!.onDone as () => void;
    await press('Continue');
    expect(Speech.stop).toHaveBeenCalledTimes(1);
    await press('Read aloud');
    await act(() => late());
    expect(screen.getByRole('button', { name: 'Stop reading' })).toBeOnTheScreen();
  });

  it('stops when the app goes to the background', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    await appBecomes('background');
    expect(Speech.stop).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeOnTheScreen();
  });

  it('stops when the lesson is closed', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    await press('Close lesson');
    await waitFor(() => expect(Speech.stop).toHaveBeenCalledTimes(1));
  });

  it('drops the rest when a piece fails', async () => {
    await open(url);
    await screen.findByRole('button', { name: 'Read aloud' });
    await press('Read aloud');
    await act(() => (jest.mocked(Speech.speak).mock.calls[0][1]!.onError as () => void)());
    expect(Speech.stop).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Read aloud' })).toBeOnTheScreen();
  });

  describe('on Android', () => {
    let os: { restore: () => void };
    beforeEach(() => {
      os = jest.replaceProperty(Platform, 'OS', 'android');
    });
    afterEach(() => os.restore());

    it('asks for English in the form Android accepts', async () => {
      await open(url);
      await screen.findByRole('button', { name: 'Read aloud' });
      await press('Read aloud');
      expect(jest.mocked(Speech.speak).mock.calls[0][1]!.language).toBe('en');
    });

    it('says nothing if stopped before speech is ready, and reads once if started again', async () => {
      let ready = () => {};
      const starting = new Promise<Speech.Voice[]>((resolve) => (ready = () => resolve([])));
      jest.mocked(Speech.getAvailableVoicesAsync).mockReturnValueOnce(starting).mockReturnValueOnce(starting);
      await open(url);
      await screen.findByRole('button', { name: 'Read aloud' });
      await press('Read aloud');
      await press('Stop reading');
      await press('Read aloud');
      expect(Speech.speak).not.toHaveBeenCalled();
      await act(async () => ready());
      expect(spoken()).toEqual(stepSpeech(lesson.steps[0], 'claude'));
    });
  });
});

describe('quick review', () => {
  afterEach(() => act(() => jest.runOnlyPendingTimers()));
  const longAgo = Object.fromEntries(allLessons.map((l) => [l.lesson.id, '2026-01-01T10:00:00.000Z']));

  it('is not offered until lessons are old enough', async () => {
    await open('/', { done: { [lesson.id]: new Date().toISOString() } });
    await screen.findByRole('button', { name: 'Find a lesson' });
    expect(screen.queryByRole('button', { name: /^Quick review/ })).toBeNull();
  });

  it('is offered when the app is reopened days later', async () => {
    const today = new Date().toISOString();
    await open('/', { done: Object.fromEntries(allLessons.map((l) => [l.lesson.id, today])) });
    await screen.findByRole('button', { name: 'Find a lesson' });
    expect(screen.queryByRole('button', { name: /^Quick review/ })).toBeNull();
    const later = jest.spyOn(Date, 'now').mockReturnValue(Date.parse(today) + 2 * 24 * 60 * 60 * 1000);
    await appBecomes('active');
    later.mockRestore();
    expect(screen.getByRole('button', { name: /^Quick review/ })).toBeOnTheScreen();
  });

  it('asks three questions, saves them, links to a missed lesson and leaves home', async () => {
    await open('/', { done: longAgo });
    await screen.findByRole('button', { name: /^Quick review/ });
    await press('Quick review, 3 questions');
    await waitFor(() => expect(screen).toHavePathname('/review'));
    for (const n of [1, 2, 3]) {
      expect(screen.getByText(`${n} of 3`)).toBeOnTheScreen();
      const question = finalQuestions.find((q) => screen.queryByRole('header', { name: q.question }))!;
      await choose(question.options[n === 1 ? (question.answer + 1) % 3 : question.answer]);
      await press('Check answer');
      await act(() => jest.advanceTimersByTime(600));
      await press(n === 3 ? 'Finish' : 'Continue');
    }
    expect(screen.getByRole('header', { name: 'Review done' })).toBeOnTheScreen();
    expect(screen.getByText('You got 2 of 3.')).toBeOnTheScreen();
    expect(screen.getByText('A lesson worth another look')).toBeOnTheScreen();
    const saved = Object.values<{ right: boolean }>((await onDisk()).reviews);
    expect(saved.map((r) => r.right)).toEqual([false, true, true]);
    await act(() => jest.advanceTimersByTime(600));
    await press('Back to lessons');
    await waitFor(() => expect(screen).toHavePathname('/'));
    expect(screen.queryByRole('button', { name: /^Quick review/ })).toBeNull();
  });

  it('goes home when nothing is due', async () => {
    await open('/review');
    await waitFor(() => expect(screen).toHavePathname('/'));
  });
});
