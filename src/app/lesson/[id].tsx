import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announce } from '@/components/announce';
import { Icon } from '@/components/Icon';
import { PoseScene, StepView } from '@/components/StepView';
import { Button, IconButton, ProgressBar, tap, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { findLesson, headingOf, nextLesson, plain, resumeIndex, verdict } from '@/content';
import type { Lesson, Module } from '@/content/types';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

/** Space above and below a step, which its picture can't use. */
const PAD = { top: space.m, bottom: space.xl };
/** How long Continue ignores presses after an answer is checked, so a double tap can't skip the result. */
const DOUBLE_TAP_MS = 500;

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const found = findLesson(id);
  if (!found) return <Redirect href="/" />;
  // The key gives each lesson fresh state when moving straight to the next one.
  return <LessonPlayer key={id} lesson={found.lesson} module={found.module} />;
}

function LessonPlayer({ lesson, module }: { lesson: Lesson; module: Module }) {
  const { colors } = useSettings();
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
  const checkedAt = useRef(0);
  const [room, setRoom] = useState<number>();
  const following = nextLesson({ ...done, [lesson.id]: true }, lesson.id);

  useEffect(() => {
    announce(heading);
  }, [heading]);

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
    checkedAt.current = Date.now();
    saveAnswer(lesson.id, quiz.question, quiz.options[selected]);
    const right = selected === quiz.answer;
    announce(`${verdict(right)} ${right ? '' : `The answer is: ${quiz.options[quiz.answer]}. `}${plain(quiz.why)}`);
  };

  const next = () => {
    if (Date.now() - checkedAt.current >= DOUBLE_TAP_MS) go(index + 1);
  };

  const leave = useLeave();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: quiz ? colors.sky : colors.bg }]}>
      <View style={styles.header}>
        <IconButton name="close" label="Close lesson" onPress={leave} />
        <View
          style={styles.flex}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index}
          aria-valuetext={step ? `Step ${index + 1} of ${total}` : 'Lesson complete'}>
          <ProgressBar value={index / total} />
        </View>
        <Txt size="small" color="inkSoft">
          {step ? `${index + 1} of ${total}` : 'Done'}
        </Txt>
      </View>

      {/* The key resets the scroll position on every step. */}
      <ScrollView
        key={index}
        testID="lesson-scroll"
        style={styles.flex}
        contentContainerStyle={styles.content}
        onLayout={(e) => setRoom(e.nativeEvent.layout.height - PAD.top - PAD.bottom)}>
        <Animated.View entering={FadeInRight.duration(220)}>
          {step ? (
            <StepView step={step} back={back} room={room} picked={picked} answered={answered} onPick={setSelected} />
          ) : (
            <View style={styles.stack}>
              <PoseScene pose="cheer" back={back} size={220} />
              <Txt size="hero">Nicely done</Txt>
              <Txt>What to remember from “{lesson.title}”:</Txt>
              {lesson.recap.map((point) => (
                <View key={point} style={styles.point}>
                  <Icon name="check" color={colors.good} />
                  <Txt style={styles.flex}>{point}</Txt>
                </View>
              ))}
            </View>
          )}
        </Animated.View>
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.line }]}>
        {step ? (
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
          <View style={styles.footerStack}>
            {following ? (
              <Button label={`Next: ${following.lesson.title}`} onPress={() => router.replace(`/lesson/${following.lesson.id}`)} />
            ) : null}
            <Button kind="quiet" label="That’s enough for now" onPress={leave} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  stack: { gap: space.m },
  header: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: space.m, paddingHorizontal: space.m, paddingVertical: space.s },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: PAD.top, paddingBottom: PAD.bottom },
  footer: { borderTopWidth: 1, paddingHorizontal: space.m + 4, paddingVertical: space.m - 4 },
  row: { flexDirection: 'row', gap: space.m - 4, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  footerStack: { gap: space.s, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  point: { flexDirection: 'row', gap: space.s + 2, alignItems: 'flex-start' },
});
