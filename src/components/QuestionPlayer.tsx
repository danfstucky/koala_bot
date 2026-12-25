import { type ComponentProps, type ReactNode, useState } from 'react';

import { announceResult, Player, useDoubleTapGuard } from '@/components/Player';
import { StepView } from '@/components/StepView';
import { Button, tap } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { stepSpeech } from '@/content/speech';
import { findQuestion } from '@/content/finalQuiz';
import type { Step } from '@/content/types';
import { useSettings } from '@/state/store';

type Props = {
  name: ComponentProps<typeof Player>['name'];
  ids: string[];
  /** The question to open on. The length of `ids` opens the results. */
  startAt?: number;
  back: string;
  onMark: (id: string, right: boolean) => void;
  lastLabel: string;
  /** The results in a sentence, for screen readers. */
  resultHeading: string;
  /** Buttons for the results. Wrap each press in `guarded`, so a double tap on the last question can't press it. */
  resultButtons: (guarded: (press: () => void) => () => void) => ReactNode;
  /** The results. */
  children: ReactNode;
};

/** Asks questions from the final quiz's pool one at a time, then shows results. */
export function QuestionPlayer({ name, ids, startAt = 0, back, onMark, lastLabel, resultHeading, resultButtons, children }: Props) {
  const { tool } = useSettings();
  const leave = useLeave();
  const total = ids.length;
  const [index, setIndex] = useState(startAt);
  const [selected, setSelected] = useState<number>();
  const [checked, setChecked] = useState(false);
  const question = index < total ? findQuestion(ids[index]) : undefined;
  const guard = useDoubleTapGuard(question === undefined);
  const step: Step | null = question
    ? { kind: 'quiz', question: question.question, options: question.options, answer: question.answer, why: question.why }
    : null;

  const check = () => {
    if (!question || selected === undefined) return;
    tap();
    guard.checked();
    const right = selected === question.answer;
    setChecked(true);
    onMark(question.id, right);
    announceResult(question, right);
  };

  const next = guard.guarded(() => {
    tap();
    setSelected(undefined);
    setChecked(false);
    setIndex(index + 1);
  });

  return (
    <Player
      name={name}
      unit="Question"
      index={index}
      total={total}
      heading={question ? question.question : resultHeading}
      speech={step ? stepSpeech(step, tool, checked) : [resultHeading]}
      asking={question !== undefined}
      onClose={leave}
      footer={
        question ? (
          <Button
            label={checked ? (index === total - 1 ? lastLabel : 'Continue') : selected === undefined ? 'Pick an answer' : 'Check answer'}
            disabled={!checked && selected === undefined}
            onPress={checked ? next : check}
          />
        ) : (
          resultButtons(guard.guarded)
        )
      }>
      {step ? <StepView step={step} back={back} room={undefined} picked={selected} answered={checked} onPick={setSelected} /> : children}
    </Player>
  );
}
