import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import * as Clipboard from 'expo-clipboard';
import { renderRouter } from 'expo-router/testing-library';

import { announce } from '@/components/announce';
import { allLessons, headingOf, nextLesson } from '@/content';
import { prompts } from '@/content/prompts';
import type { Step } from '@/content/types';
import { KEY } from '@/state/store';

const { lesson } = allLessons[0];
const quizAt = lesson.steps.findIndex((s) => s.kind === 'quiz');
const quiz = lesson.steps[quizAt] as Extract<Step, { kind: 'quiz' }>;
const wrong = quiz.options.findIndex((_, i) => i !== quiz.answer);

async function open(url: string, saved: object = {}) {
  await AsyncStorage.setItem(KEY, JSON.stringify({ welcomed: true, ...saved }));
  await renderRouter('./src/app', { initialUrl: url });
}
const press = (name: string | RegExp) => fireEvent.press(screen.getByRole('button', { name }));
const onDisk = async () => JSON.parse((await AsyncStorage.getItem(KEY))!);

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe('lesson', () => {
  const url = `/lesson/${lesson.id}`;

  it('resumes on the saved step, and Back returns to the one before', async () => {
    await open(url, { place: { [lesson.id]: headingOf(lesson.steps[1]) } });
    expect(await screen.findByRole('header', { name: headingOf(lesson.steps[1]) })).toBeOnTheScreen();
    await press('Back');
    expect(screen.getByRole('header', { name: headingOf(lesson.steps[0]) })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
    await waitFor(async () => expect((await onDisk()).place).toEqual({}));
  });

  it('holds the reader at a quiz until they answer, and speaks the result', async () => {
    await open(url, { place: { [lesson.id]: quiz.question } });
    expect(await screen.findByRole('button', { name: 'Pick an answer' })).toBeDisabled();
    await press(quiz.options[wrong]);
    expect(screen.getByText('Not quite.')).toBeOnTheScreen();
    expect(announce).toHaveBeenLastCalledWith(expect.stringContaining(`Not quite. The answer is: ${quiz.options[quiz.answer]}.`));
    // The first answer stands.
    await press(`${quiz.options[quiz.answer]}. Correct answer.`);
    expect(screen.getByText('Not quite.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Pick an answer' })).toBeNull();
  });

  it('remembers a quiz answer when the lesson is reopened', async () => {
    await open(url, { place: { [lesson.id]: quiz.question }, answers: { [lesson.id]: { [quiz.question]: quiz.options[quiz.answer] } } });
    expect(await screen.findByText('That’s right.')).toBeOnTheScreen();
  });

  it('finishing saves the lesson and offers the next one', async () => {
    const last = lesson.steps[lesson.steps.length - 1];
    await open(url, { place: { [lesson.id]: headingOf(last) }, answers: { [lesson.id]: { [quiz.question]: quiz.options[quiz.answer] } } });
    await screen.findByRole('header', { name: headingOf(last) });
    await press('Finish');
    expect(screen.getByText('Nicely done')).toBeOnTheScreen();
    await waitFor(async () => expect(Object.keys((await onDisk()).done)).toEqual([lesson.id]));
    const next = nextLesson({ [lesson.id]: 'x' }, lesson.id)!.lesson;
    await press(`Next: ${next.title}`);
    await waitFor(() => expect(screen).toHavePathname(`/lesson/${next.id}`));
  });

  it('goes home when the lesson does not exist', async () => {
    await open('/lesson/nope');
    await waitFor(() => expect(screen).toHavePathname('/'));
  });
});

describe('copying a prompt', () => {
  const prompt = prompts[0];
  const openPrompt = async () => {
    await open('/prompts');
    await screen.findByRole('button', { name: prompt.title });
    await press(prompt.title);
  };
  afterEach(() => jest.useRealTimers());

  it('confirms the copy, and copying again restarts the message', async () => {
    jest.mocked(Clipboard.setStringAsync).mockResolvedValue(true);
    await openPrompt();
    jest.useFakeTimers();
    await press('Copy this prompt');
    expect(Clipboard.setStringAsync).toHaveBeenCalledWith(prompt.text);
    expect(announce).toHaveBeenLastCalledWith('Copied. Now paste it in.');
    await act(() => jest.advanceTimersByTime(3000));
    await press('Copied. Now paste it in.');
    await act(() => jest.advanceTimersByTime(3000));
    expect(screen.getByRole('button', { name: 'Copied. Now paste it in.' })).toBeOnTheScreen();
    await act(() => jest.advanceTimersByTime(1500));
    expect(screen.getByRole('button', { name: 'Copy this prompt' })).toBeOnTheScreen();
  });

  it.each([
    ['is refused', () => Promise.resolve(false)],
    ['throws', () => Promise.reject(new Error('no'))],
  ])('says how to copy by hand when it %s', async (_, result) => {
    jest.mocked(Clipboard.setStringAsync).mockImplementation(result);
    await openPrompt();
    await press('Copy this prompt');
    expect(await screen.findByRole('button', { name: 'Hold the text to copy it' })).toBeOnTheScreen();
    expect(announce).toHaveBeenLastCalledWith('Hold the text to copy it');
  });
});

it('words: filters, ignores case, and explains an empty result', async () => {
  await open('/words');
  const search = await screen.findByLabelText('Find a word');
  await fireEvent.changeText(search, '  HALLUCIN ');
  expect(screen.getByText('Hallucination')).toBeOnTheScreen();
  expect(screen.queryByText('Deepfake')).toBeNull();
  await fireEvent.changeText(search, 'zzz');
  expect(screen.getByText(/No match for “zzz”/)).toBeOnTheScreen();
});

it('settings: asks before clearing progress, and speaks the question', async () => {
  await open('/settings', { done: { [lesson.id]: 'x' } });
  await screen.findByRole('button', { name: 'Clear my progress' });
  await press('Clear my progress');
  expect(announce).toHaveBeenLastCalledWith(expect.stringContaining('Clear every finished lesson?'));
  await press('Keep my progress');
  expect((await onDisk()).done).toEqual({ [lesson.id]: 'x' });
  await press('Clear my progress');
  await press('Yes, clear my progress');
  await waitFor(async () => expect((await onDisk()).done).toEqual({}));
});
