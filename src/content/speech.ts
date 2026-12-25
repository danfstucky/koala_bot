import { headingOf, plain } from '.';
import { choices } from './blanks';
import type { Step, ToolId } from './types';

/** Drops marks that sound wrong when read out: bold stars, brackets and the slashes between choices. */
const say = (text: string) => plain(text).replace(/\[([^\]]+)\]/g, (_, blank: string) => choices(blank));

/** A step as short pieces to read aloud, in the order they show. */
export function stepSpeech(step: Step, tool: ToolId, answered = false): string[] {
  const rest = (): (string | undefined)[] => {
    switch (step.kind) {
      case 'read':
        return step.body;
      case 'list':
        return [step.intro, ...step.items.flatMap((i) => [i.head, i.text])];
      case 'chat':
        return [step.intro, ...step.turns.map((t) => `${t.who === 'you' ? 'You' : 'AI'}: ${t.text}`), step.note];
      case 'compare':
        return [`Vague: ${step.weak}`, `Better: ${step.better}`, step.why];
      case 'how':
        return [step.intro, ...step.tools[tool].map((line, i) => `Step ${i + 1}. ${line}`), step.note];
      case 'try':
        return [step.intro, `Here’s the prompt: ${step.prompt}`];
      case 'quiz':
        return answered
          ? [`The answer is: ${step.options[step.answer]}`, step.why]
          : step.options.map((option, i) => `Answer ${i + 1}: ${option}`);
    }
  };
  return [headingOf(step), ...rest()].flatMap((t) => (t ? [say(t)] : []));
}
