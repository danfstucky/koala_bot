/** Blanks whose text is a sample answer. The form shows a clear label, with the sample as a hint. */
export const SAMPLES: Record<string, string> = {
  '30': 'Minutes per meal',
  '100': 'Most words',
  'a raise': 'What you’re asking for',
  beginner: 'Your level',
  'ordering in a café': 'Scene to practice',
  'plan a family reunion': 'What you want to do',
  'a neighborhood book club': 'What the website is for',
  'knee pain that’s worse on stairs': 'What’s bothering you',
  'Excel / Google Sheets': 'Your spreadsheet app',
  'message / email / plan': 'What to write',
  'friendly / formal / calm': 'How it should sound',
  'refund / repair / apology': 'What you want from them',
  'customers / staff / a survey': 'Who the comments are from',
  'rename / combine / sort': 'What to do with the files',
  'rename / combine / convert / sort': 'What to do with the files',
};

/** Blanks that need more words than the prompt gives them. Any other blank is its own label. */
export const LABELS: Record<string, string> = {
  amount: 'Your budget',
  date: 'Date it’s needed by',
  'describe it': 'The job',
  'describe the result': 'The result you want',
  document: 'Kind of document',
  first: 'What matters most',
  second: 'What matters second',
  third: 'What matters third',
  foods: 'Foods to avoid',
  item: 'What needs fixing',
  job: 'Your job',
  message: 'Kind of message',
  name: 'Name of your Skill',
  number: 'Last row number',
  person: 'Who it’s for or from',
  problem: 'What’s wrong',
  purpose: 'What it’s for',
  reader: 'Who will read it',
  request: 'What they asked for',
  result: 'The result you want',
  town: 'Your town',
  use: 'What it’s for',
  'what and why': 'The project, and why you’re doing it',
  who: 'Who it’s for',
};

/** Turns “email / letter / plan” into “email, letter or plan”. */
export const choices = (text: string) => text.replaceAll(' / ', ', ').replace(/, (?=[^,]*$)/, (comma) => (text.includes(' / ') ? ' or ' : comma));

export type Blank = { key: string; label: string; hint?: string };
export type PromptPart = string | Blank;

/** Long text is easier to paste into the assistant, so those blanks stay in brackets. “[brackets]” is part of a prompt's wording. */
const staysInBrackets = (key: string) => key.startsWith('paste') || key === 'brackets';

/** Splits a prompt into plain text and the blanks a reader can fill in. */
export function promptParts(prompt: string): PromptPart[] {
  return prompt
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((part) => {
      const key = /^\[(.+)\]$/s.exec(part)?.[1];
      if (!key || staysInBrackets(key)) return part;
      const label = SAMPLES[key] ?? LABELS[key] ?? key[0].toUpperCase() + key.slice(1);
      return key in SAMPLES ? { key, label, hint: key } : { key, label };
    });
}

/** The blanks to show in the form. One that appears twice is only asked for once. */
export const blanksIn = (parts: PromptPart[]) =>
  parts.filter((p, i): p is Blank => typeof p !== 'string' && parts.findIndex((q) => typeof q !== 'string' && q.key === p.key) === i);

/** What goes in a blank's place. An empty one keeps its brackets, so it can still be filled in later. */
export const fillBlank = (blank: Blank, values: Record<string, string>) => values[blank.key]?.trim() || `[${blank.key}]`;

export const fillPrompt = (parts: PromptPart[], values: Record<string, string>) =>
  parts.map((p) => (typeof p === 'string' ? p : fillBlank(p, values))).join('');
