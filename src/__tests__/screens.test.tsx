import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import * as Clipboard from 'expo-clipboard';
import { renderRouter } from 'expo-router/testing-library';
import { StyleSheet } from 'react-native';

import { announce } from '@/components/announce';
import { ArtScene } from '@/components/Art';
import { radioKeys } from '@/components/ui';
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
const choose = (name: string) => fireEvent.press(screen.getByRole('radio', { name }));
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
    // Choosing doesn't commit: the reader can change their mind until they check.
    await choose(quiz.options[quiz.answer]);
    await choose(quiz.options[wrong]);
    expect(screen.queryByText('Not quite.')).toBeNull();
    expect(screen.getByRole('radio', { name: quiz.options[wrong] })).toBeChecked();
    expect(screen.getByRole('radio', { name: quiz.options[quiz.answer] })).not.toBeChecked();
    await press('Check answer');
    expect(screen.getByText('Not quite.')).toBeOnTheScreen();
    expect(announce).toHaveBeenLastCalledWith(expect.stringContaining(`Not quite. The answer is: ${quiz.options[quiz.answer]}.`));
    // The first answer stands.
    await choose(`${quiz.options[quiz.answer]}. Correct answer.`);
    expect(screen.getByText('Not quite.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Pick an answer' })).toBeNull();
  });

  it('speaks a correct answer, and a double tap does not skip the explanation', async () => {
    await open(url, { place: { [lesson.id]: quiz.question } });
    await screen.findByRole('button', { name: 'Pick an answer' });
    await choose(quiz.options[quiz.answer]);
    await press('Check answer');
    expect(announce).toHaveBeenLastCalledWith(expect.stringMatching(/^That’s right\. /));
    // renderRouter uses fake timers, so the clock only moves when told to.
    await act(() => jest.advanceTimersByTime(200));
    await press(/^(Continue|Finish)$/);
    expect(screen.getByText('That’s right.')).toBeOnTheScreen();
    await act(() => jest.advanceTimersByTime(400));
    await press(/^(Continue|Finish)$/);
    expect(screen.queryByText('That’s right.')).toBeNull();
  });

  it('forgets an unchecked choice when the reader leaves the step', async () => {
    await open(url, { place: { [lesson.id]: quiz.question } });
    await screen.findByRole('button', { name: 'Pick an answer' });
    await choose(quiz.options[wrong]);
    await press('Back');
    await press('Continue');
    expect(screen.getByRole('button', { name: 'Pick an answer' })).toBeDisabled();
  });

  it('shrinks the picture to fit with the words, but never hides it', async () => {
    const first = lesson.steps[0];
    expect(first).toHaveProperty('art');
    await open(url);
    const words = await screen.findByRole('header', { name: headingOf(first) });
    const layout = (height: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width: 320, height } } });
    // Pictures are 320 by 168.
    const artHeight = () => (StyleSheet.flatten(screen.getByTestId('art-frame').props.style).width * 168) / 320;
    await fireEvent(words, 'layout', layout(100));
    // The gap under the picture takes 24, and the screen's own padding takes 48.
    await fireEvent(screen.getByTestId('lesson-scroll'), 'layout', layout(100 + 168 + 24 + 48));
    expect(artHeight()).toBeCloseTo(168);
    await fireEvent(words, 'layout', layout(120));
    expect(artHeight()).toBeCloseTo(148);
    await fireEvent(words, 'layout', layout(900));
    expect(artHeight()).toBeCloseTo(120);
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

describe('radio keys on the web', () => {
  const pressKey = (key: string, from = 0) => {
    const focus = [jest.fn(), jest.fn(), jest.fn()];
    const choose = jest.fn();
    const preventDefault = jest.fn();
    radioKeys(from, 3, true, choose).onKeyDown({ key, preventDefault, currentTarget: { parentElement: { children: focus.map((f) => ({ focus: f })) } } });
    return { focused: focus.findIndex((f) => f.mock.calls.length > 0), chosen: choose.mock.calls.flat(), stopped: preventDefault.mock.calls.length > 0 };
  };
  it.each([
    [' ', 1, 1],
    ['ArrowDown', 0, 1],
    ['ArrowDown', 2, 0],
    ['ArrowUp', 0, 2],
  ])('%j from %i goes to %i', (key, from, to) => expect(pressKey(key, from)).toEqual({ focused: to, chosen: [to], stopped: true }));
  it('leaves other keys alone', () => expect(pressKey('Tab')).toEqual({ focused: -1, chosen: [], stopped: false }));
});

const pictures = allLessons.flatMap((l) => l.lesson.steps.flatMap((s) => ('art' in s && s.art ? [s.art] : [])));
it.each(pictures)('draws the %s picture, hidden from screen readers', async (name) => {
  await render(<ArtScene name={name} back="#FFFFFF" />);
  expect(screen.queryByTestId('art')).toBeNull();
  expect(screen.getByTestId('art', { includeHiddenElements: true })).toBeOnTheScreen();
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
  await act(async () => {});
  expect((await onDisk()).done).toEqual({});
});

describe('finding a lesson', () => {
  afterEach(() => jest.useRealTimers());

  it('speaks the number of results once typing stops, and can be cleared', async () => {
    await open('/find');
    const box = await screen.findByPlaceholderText('Find a lesson');
    expect(screen.getByRole('header', { name: 'All lessons' })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull();
    jest.useFakeTimers();
    await fireEvent.changeText(box, 'zz');
    await act(() => jest.advanceTimersByTime(500));
    await fireEvent.changeText(box, 'zzz');
    await act(() => jest.advanceTimersByTime(900));
    expect(announce).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(200));
    expect(jest.mocked(announce).mock.calls).toEqual([['No lessons found for zzz.']]);
    expect(screen.getByRole('header', { name: 'No lessons found' })).toBeOnTheScreen();
    await press('Clear search');
    expect(screen.getByRole('header', { name: 'All lessons' })).toBeOnTheScreen();
  });

  it('marks a lesson the reader has started', async () => {
    await open('/find', { place: { [lesson.id]: headingOf(lesson.steps[1]) } });
    expect(await screen.findByRole('button', { name: /^Lesson 1\. What AI actually is\..* Started\.$/ })).toBeOnTheScreen();
  });

  it('goes home when the module does not exist', async () => {
    await open('/module/nope');
    await waitFor(() => expect(screen).toHavePathname('/'));
  });

  it('home opens a module, which opens any of its lessons', async () => {
    await open('/');
    await screen.findByRole('button', { name: /^Excel and Sheets\./ });
    await press(/^Excel and Sheets\./);
    await waitFor(() => expect(screen).toHavePathname('/module/spreadsheets'));
    await press(/^Lesson 2\. Clean up and find answers\./);
    await waitFor(() => expect(screen).toHavePathname('/lesson/excel-analysis'));
  });

  it('home opens the list of every lesson, which can be searched', async () => {
    await open('/', { done: { 'ai-scams': 'x' } });
    await screen.findByRole('button', { name: 'Find a lesson' });
    await press('Find a lesson');
    await waitFor(() => expect(screen).toHavePathname('/find'));
    expect(screen.getAllByRole('button', { name: /^Lesson \d/ })).toHaveLength(allLessons.length);
    const box = screen.getByPlaceholderText('Find a lesson');
    await fireEvent.changeText(box, 'zzz');
    expect(screen.getByText(/No lessons match “zzz”/)).toBeOnTheScreen();
    await fireEvent.changeText(box, 'scams');
    await press(/^Safety and privacy, lesson 4\. Spot AI-powered scams\..* Done\.$/);
    await waitFor(() => expect(screen).toHavePathname('/lesson/ai-scams'));
  });
});
