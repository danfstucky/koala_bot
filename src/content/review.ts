import { finalQuestions } from './finalQuiz';

/** How many questions a day's review asks. */
export const REVIEW_LENGTH = 3;

const DAY = 24 * 60 * 60 * 1000;
/** How long after finishing a lesson its questions can come up. */
const AFTER_LESSON = DAY;
/** How long until a question comes back, by how it went last time. */
const AFTER_RIGHT = 14 * DAY;
const AFTER_WRONG = DAY;

/** The last time a question was reviewed. */
export type Review = { at: string; right: boolean };

/**
 * The questions for today's review, or none if there aren't enough yet.
 * A missed question is worth a shorter review. Otherwise it waits for a full one.
 * Missed questions come first, then the ones that have waited longest. Stopping part-way leaves the rest for later that day.
 */
export function dueReview(done: Record<string, string>, reviews: Record<string, Review>, now: number): string[] {
  const today = new Date(now).toDateString();
  const answeredToday = Object.values(reviews).filter((r) => new Date(r.at).toDateString() === today).length;
  const wanted = REVIEW_LENGTH - answeredToday;
  if (wanted <= 0) return [];

  const due = finalQuestions
    .flatMap((q) => {
      const finished = Date.parse(done[q.lesson] ?? '');
      const last = reviews[q.id];
      const since = last ? Date.parse(last.at) : finished;
      const wait = !last ? AFTER_LESSON : last.right ? AFTER_RIGHT : AFTER_WRONG;
      // An unreadable date is NaN, which is never due.
      return !Number.isNaN(finished) && now - since >= wait ? [{ id: q.id, missed: last?.right === false, since }] : [];
    })
    .sort((a, b) => Number(b.missed) - Number(a.missed) || a.since - b.since);
  return due.length >= wanted || due[0]?.missed ? due.slice(0, wanted).map((q) => q.id) : [];
}
