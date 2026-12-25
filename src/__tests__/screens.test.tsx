import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import * as Clipboard from 'expo-clipboard';
import { renderRouter } from 'expo-router/testing-library';
import { StyleSheet } from 'react-native';

import { announce } from '@/components/announce';
import { ArtScene } from '@/components/Art';
import { radioKeys } from '@/components/ui';
import { allLessons, headingOf, modules, nextLesson } from '@/content';
import { finalQuestions, findQuestion, PASS_MARK, PER_MODULE, TERMS_PER_RUN } from '@/content/finalQuiz';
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
    await fireEvent(screen.getByTestId('player-scroll'), 'layout', layout(100 + 168 + 24 + 48));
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
    // The second half of a double tap lands on this button, which is where Finish was.
    await press('That’s enough for now');
    expect(screen).toHavePathname(url);
    await act(() => jest.advanceTimersByTime(600));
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
  expect(announce).toHaveBeenLastCalledWith(expect.stringContaining('Clear every finished lesson, your quiz result'));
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

  it('home shrinks a module once every lesson is done, and it still opens', async () => {
    const [, first, second] = modules;
    const done = Object.fromEntries([...first.lessons, ...second.lessons.slice(1)].map((l) => [l.id, 'x']));
    await open('/', { done });
    const row = await screen.findByRole('button', { name: `${first.title}. Done.` });
    // One lesson short, so it keeps its full card.
    expect(screen.getByRole('button', { name: `${second.title}. ${second.summary} ${second.lessons.length - 1} of ${second.lessons.length} lessons done.` })).toBeOnTheScreen();
    expect(screen.getAllByRole('button', { name: /\. Done\.$/ })).toHaveLength(1);
    await fireEvent.press(row);
    await waitFor(() => expect(screen).toHavePathname(`/module/${first.id}`));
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

describe('final quiz', () => {
  // The same 20 every time, made up like a real draw, so a failure can be repeated.
  const ids = [
    ...finalQuestions.filter((q) => q.term).slice(0, TERMS_PER_RUN),
    ...Object.entries(PER_MODULE).flatMap(([module, count]) => finalQuestions.filter((q) => !q.term && q.module === module).slice(0, count)),
  ].map((q) => q.id);
  const last = findQuestion(ids[ids.length - 1])!;
  /** Every question but the last answered, with this many right. */
  const almostDone = (right: number, passed: string | null = null) => ({
    finalQuiz: { passed, best: null, run: { ids, marks: Object.fromEntries(ids.slice(0, -1).map((id, i) => [id, i < right ? 'right' : 'wrong'])) } },
  });
  // Lets screen changes settle, so one test's navigation can't run into the next.
  afterEach(() => act(() => jest.runOnlyPendingTimers()));
  const answerLast = async () => {
    await press(`Continue from question ${ids.length}`);
    await screen.findByRole('button', { name: 'Pick an answer' });
    await choose(last.options[last.answer]);
    await press('Check answer');
    expect(screen.getByText('That’s right.')).toBeOnTheScreen();
    await act(() => jest.advanceTimersByTime(600));
    await press('See your score');
    // The second half of a double tap lands on this button, which is where See your score was.
    await press('That’s enough for now');
    expect(screen).toHavePathname('/quiz');
    await act(() => jest.advanceTimersByTime(600));
  };

  it('starts, holds the result through a double tap, then moves to the next question', async () => {
    await open('/quiz');
    await press('Start the quiz');
    expect(await screen.findByText('1 of 20')).toBeOnTheScreen();
    const { ids: drawn } = (await onDisk()).finalQuiz.run;
    const [first, second] = drawn.map((id: string) => findQuestion(id)!);
    expect(screen.getByRole('header', { name: first.question })).toBeOnTheScreen();
    await choose(first.options[first.answer]);
    await press('Check answer');
    await act(() => jest.advanceTimersByTime(200));
    await press('Continue');
    expect(screen.getByText('That’s right.')).toBeOnTheScreen();
    await act(() => jest.advanceTimersByTime(400));
    await press('Continue');
    expect(screen.getByText('2 of 20')).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: second.question })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Pick an answer' })).toBeDisabled();
    await waitFor(async () => expect((await onDisk()).finalQuiz.run.marks).toEqual({ [first.id]: 'right' }));
  });

  it('passing unlocks the koala’s outfits', async () => {
    await open('/quiz', almostDone(PASS_MARK - 1));
    await screen.findByRole('header', { name: 'Final quiz' });
    await answerLast();
    expect(screen.getByText('You passed!')).toBeOnTheScreen();
    await press('Dress up your koala');
    await waitFor(() => expect(screen).toHavePathname('/dress-up'));
    expect(screen.getByRole('radio', { name: 'Graduation cap' })).toBeChecked();
    await choose('Honey');
    await choose('Crown');
    await waitFor(async () => expect((await onDisk()).look).toEqual({ fur: 'honey', hat: 'crown' }));
  });

  it('shows, speaks and saves a wrong answer', async () => {
    await open('/quiz', almostDone(3));
    await press(`Continue from question ${ids.length}`);
    await screen.findByRole('button', { name: 'Pick an answer' });
    await choose(last.options.find((_, i) => i !== last.answer)!);
    await press('Check answer');
    expect(screen.getByText('Not quite.')).toBeOnTheScreen();
    expect(announce).toHaveBeenLastCalledWith(expect.stringContaining(`Not quite. The answer is: ${last.options[last.answer]}.`));
    await waitFor(async () => expect((await onDisk()).finalQuiz.run.marks[last.id]).toBe('wrong'));
  });

  it.each([
    ['failed', 3, 'Not this time', 'Try again with new questions'],
    ['passed', PASS_MARK - 1, 'You passed!', 'Dress up your koala'],
  ])('a %s retake keeps the pass and the outfit', async (_, right, title, button) => {
    const look = { fur: 'honey', hat: 'crown' };
    await open('/quiz', { ...almostDone(right, 'first'), look });
    await screen.findByRole('header', { name: 'Final quiz' });
    await answerLast();
    expect(screen.getByText(title)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: button })).toBeOnTheScreen();
    expect(screen.queryByText(/earned a graduation cap/)).toBeNull();
    expect(screen.queryAllByText(/^You’ve passed before/)).toHaveLength(right < PASS_MARK - 1 ? 1 : 0);
    await waitFor(async () => expect(await onDisk()).toMatchObject({ look, finalQuiz: { passed: 'first', best: { score: right + 1 } } }));
  });

  it('missing the mark offers new questions and the lessons to go over', async () => {
    await open('/quiz', almostDone(3));
    await screen.findByRole('header', { name: 'Final quiz' });
    await answerLast();
    expect(screen.getByText('Not this time')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Dress up your koala' })).toBeNull();
    expect(screen.getByText('Lessons worth another look')).toBeOnTheScreen();
    await press('Try again with new questions');
    expect(screen.getByRole('button', { name: 'Pick an answer' })).toBeDisabled();
    await waitFor(async () => expect((await onDisk()).finalQuiz.run.ids.filter((id: string) => ids.includes(id))).toEqual([]));
  });

  it('reopens the results of a finished quiz', async () => {
    const marks = Object.fromEntries(ids.map((id, i) => [id, i < 9 ? 'right' : 'wrong']));
    await open('/quiz', { finalQuiz: { passed: null, best: { score: 9, total: ids.length }, run: { ids, marks } } });
    await press('See your last results');
    expect(await screen.findByText('Not this time')).toBeOnTheScreen();
    expect(screen.getByText('Lessons worth another look')).toBeOnTheScreen();
    expect(announce).toHaveBeenLastCalledWith('Not this time. You got 9 of 20.');
    await press('That’s enough for now');
    expect(screen).toHavePathname('/quiz');
    await act(() => jest.advanceTimersByTime(600));
    await press('That’s enough for now');
    await waitFor(() => expect(screen).toHavePathname('/'));
  });

  it('does not offer rewards that are already earned', async () => {
    await open('/quiz', { finalQuiz: { passed: 'x', best: null, run: null } });
    expect(await screen.findByText(/^You’ve already passed/)).toBeOnTheScreen();
    expect(screen.queryByText(/^If you pass/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'See your last results' })).toBeNull();
  });

  it.each([
    ['opened but not answered', { passed: null, best: null, run: { ids, marks: {} } }, 'Take the quiz'],
    ['part-way', { passed: null, best: null, run: { ids, marks: { [ids[0]]: 'right' } } }, 'Continue the quiz'],
    ['finished', { passed: null, best: null, run: { ids, marks: Object.fromEntries(ids.map((id) => [id, 'wrong'])) } }, 'Take it again'],
    ['passed before', { passed: 'x', best: null, run: null }, 'Take it again'],
  ])('home button when the quiz is %s', async (_, finalQuiz, label) => {
    await open('/', { finalQuiz });
    expect(await screen.findByRole('button', { name: label })).toBeOnTheScreen();
    expect(screen.queryAllByRole('button', { name: 'Final quiz passed. Dress up your koala' })).toHaveLength(finalQuiz.passed ? 1 : 0);
  });

  it('home shows the best score and links to the outfits after a pass', async () => {
    await open('/', { finalQuiz: { passed: 'x', best: { score: 18, total: 20 }, run: null } });
    expect(await screen.findByText('Passed. Best score: 18 of 20')).toBeOnTheScreen();
    await press('Final quiz passed. Dress up your koala');
    await waitFor(() => expect(screen).toHavePathname('/dress-up'));
  });

  it('settings can clear a quiz result when no lessons are finished', async () => {
    await open('/settings', { finalQuiz: { passed: 'x', best: { score: 18, total: 20 }, run: null }, look: { fur: 'sky', hat: 'sun' } });
    await screen.findByRole('button', { name: 'Clear my progress' });
    await press('Clear my progress');
    await press('Yes, clear my progress');
    await waitFor(async () =>
      expect(await onDisk()).toMatchObject({ finalQuiz: { passed: null, best: null, run: null }, look: { fur: 'gray', hat: 'none' } }),
    );
    expect(screen.getByRole('button', { name: 'No progress to clear yet' })).toBeDisabled();
  });

  it('keeps the outfits closed until the quiz is passed', async () => {
    await open('/dress-up');
    await waitFor(() => expect(screen).toHavePathname('/'));
  });
});
