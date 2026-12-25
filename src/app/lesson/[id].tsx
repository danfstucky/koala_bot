import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { announceResult, Player, useDoubleTapGuard } from '@/components/Player';
import { PoseScene, StepView } from '@/components/StepView';
import { Button, tap, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { findLesson, headingOf, nextLesson, resumeIndex } from '@/content';
import { stepSpeech } from '@/content/speech';
import type { Lesson, Module } from '@/content/types';
import { useProgress, useSettings } from '@/state/store';
import { space } from '@/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const found = findLesson(id);
  if (!found) return <Redirect href="/" />;
  // The key gives each lesson fresh state when moving straight to the next one.
  return <LessonPlayer key={id} lesson={found.lesson} module={found.module} />;
}

function LessonPlayer({ lesson, module }: { lesson: Lesson; module: Module }) {
  const { colors, tool } = useSettings();
  const { answers, done, finish, place, saveAnswer, savePlace } = useProgress();
  const router = useRouter();
  const total = lesson.steps.length;
  const [index, setIndex] = useState(() => resumeIndex(lesson, place[lesson.id]));

  const back = module.color;
  const step = index < total ? lesson.steps[index] : null;
  const heading = step ? headingOf(step) : 'Lesson complete';
  const quiz = step?.kind === 'quiz' ? step : null;
  const pick = quiz ? quiz.options.indexOf(answers[lesson.id]?.[quiz.question]) : -1;
  const answered = pick !== -1;
  // A selected answer isn't saved until the reader checks it, so a wrong tap can be changed.
  const [selected, setSelected] = useState<number>();
  const picked = answered ? pick : selected;
  const checking = quiz !== null && !answered;
  const { checked, guarded } = useDoubleTapGuard(step === null);
  const [room, setRoom] = useState<number>();
  const following = nextLesson({ ...done, [lesson.id]: true }, lesson.id);

  const go = (to: number) => {
    tap();
    if (to >= total) finish(lesson.id);
    else savePlace(lesson.id, to > 0 ? headingOf(lesson.steps[to]) : null);
    setSelected(undefined);
    setIndex(to);
  };

  const check = () => {
    if (!quiz || selected === undefined) return;
    tap();
    checked();
    saveAnswer(lesson.id, quiz.question, quiz.options[selected]);
    announceResult(quiz, selected === quiz.answer);
  };

  const next = guarded(() => go(index + 1));

  const leave = useLeave();
  const remember = `What to remember from “${lesson.title}”:`;

  return (
    <Player
      name="Lesson"
      unit="Step"
      index={index}
      total={total}
      heading={heading}
      speech={step ? stepSpeech(step, tool, answered) : ['Nicely done', remember, ...lesson.recap]}
      asking={quiz !== null}
      onClose={leave}
      onRoom={setRoom}
      footer={
        step ? (
          <View style={styles.row}>
            {index > 0 ? <Button kind="quiet" label="Back" onPress={() => go(index - 1)} /> : null}
            <Button
              style={styles.flex}
              label={checking ? (selected === undefined ? 'Pick an answer' : 'Check answer') : index === total - 1 ? 'Finish' : 'Continue'}
              disabled={checking && selected === undefined}
              onPress={checking ? check : next}
            />
          </View>
        ) : (
          <>
            {following ? (
              <Button label={`Next: ${following.lesson.title}`} onPress={guarded(() => router.replace(`/lesson/${following.lesson.id}`))} />
            ) : null}
            <Button kind="quiet" label="That’s enough for now" onPress={guarded(leave)} />
          </>
        )
      }>
      {step ? (
        <StepView step={step} back={back} room={room} picked={picked} answered={answered} onPick={setSelected} />
      ) : (
        <View style={styles.stack}>
          <PoseScene pose="cheer" back={back} size={220} />
          <Txt size="hero">Nicely done</Txt>
          <Txt>{remember}</Txt>
          {lesson.recap.map((point) => (
            <View key={point} style={styles.point}>
              <Icon name="check" color={colors.good} />
              <Txt style={styles.flex}>{point}</Txt>
            </View>
          ))}
        </View>
      )}
    </Player>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stack: { gap: space.m },
  row: { flexDirection: 'row', gap: space.m - 4 },
  point: { flexDirection: 'row', gap: space.s + 2, alignItems: 'flex-start' },
});
