import { agents } from './modules/agents';
import { asking } from './modules/asking';
import { basics } from './modules/basics';
import { coding } from './modules/coding';
import { connect } from './modules/connect';
import { everyday } from './modules/everyday';
import { features } from './modules/features';
import { further } from './modules/further';
import { safety } from './modules/safety';
import { skills } from './modules/skills';
import { spreadsheets } from './modules/spreadsheets';
import { tasks } from './modules/tasks';
import { work } from './modules/work';
import type { Lesson, Module, Step } from './types';

/** In teaching order. */
export const modules: Module[] = [basics, asking, safety, everyday, further, features, work, tasks, spreadsheets, skills, agents, coding, connect];

export const allLessons: { lesson: Lesson; module: Module }[] = modules.flatMap((module) =>
  module.lessons.map((lesson) => ({ lesson, module })),
);

export const findModule = (id: string) => modules.find((t) => t.id === id);
export const findLesson = (id: string) => allLessons.find((l) => l.lesson.id === id);

/** Every lesson in it is finished. */
export const isModuleDone = (module: Module, done: Record<string, unknown>) => module.lessons.every((l) => done[l.id]);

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
