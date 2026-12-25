import { asking } from './tracks/asking';
import { basics } from './tracks/basics';
import { everyday } from './tracks/everyday';
import { further } from './tracks/further';
import { safety } from './tracks/safety';
import { skills } from './tracks/skills';
import { work } from './tracks/work';
import type { Lesson, Step, Track } from './types';

/** In teaching order. */
export const tracks: Track[] = [basics, asking, safety, everyday, work, skills, further];

export const allLessons: { lesson: Lesson; track: Track }[] = tracks.flatMap((track) =>
  track.lessons.map((lesson) => ({ lesson, track })),
);

export const findTrack = (id: string) => tracks.find((t) => t.id === id);
export const findLesson = (id: string) => allLessons.find((l) => l.lesson.id === id);

/** The heading of a step. It also marks the reader's place in a lesson. */
export const headingOf = (step: Step) => (step.kind === 'quiz' ? step.question : step.title);

/** The step to resume on. Starts over if the saved heading is no longer in the lesson. */
export const resumeIndex = (lesson: Lesson, heading: string | undefined) =>
  Math.max(0, lesson.steps.findIndex((s) => headingOf(s) === heading));

/** Removes the bold marks, for text that is spoken. */
export const plain = (text: string) => text.replaceAll('**', '');

/** The result of a quiz, shown and spoken. */
export const verdict = (right: boolean) => (right ? 'That’s right.' : 'Not quite.');

/** The first unfinished lesson after `afterId`, wrapping round to the start. */
export function nextLesson(done: Record<string, unknown>, afterId?: string) {
  const start = afterId ? allLessons.findIndex((l) => l.lesson.id === afterId) + 1 : 0;
  const ordered = [...allLessons.slice(start), ...allLessons.slice(0, start)];
  return ordered.find((l) => !done[l.lesson.id]);
}
