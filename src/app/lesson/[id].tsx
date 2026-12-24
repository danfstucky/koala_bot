import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announce } from '@/components/announce';
import { Icon } from '@/components/Icon';
import { PoseScene, StepView } from '@/components/StepView';
import { Button, IconButton, ProgressBar, tap, Txt } from '@/components/ui';
import { findLesson, headingOf, nextLesson, resumeIndex } from '@/content';
import type { Lesson, Track } from '@/content/types';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const found = findLesson(id);
  if (!found) return <Redirect href="/" />;
  // The key gives each lesson fresh state when moving straight to the next one.
  return <LessonPlayer key={id} lesson={found.lesson} track={found.track} />;
}

function LessonPlayer({ lesson, track }: { lesson: Lesson; track: Track }) {
  const { colors } = useSettings();
  const { answers, done, finish, place, saveAnswer, savePlace } = useProgress();
  const router = useRouter();
  const total = lesson.steps.length;
  const [index, setIndex] = useState(() => resumeIndex(lesson, place[lesson.id]));

  const back = track.color;
  const step = index < total ? lesson.steps[index] : null;
  const heading = step ? headingOf(step) : 'Lesson complete';
  const quiz = step?.kind === 'quiz' ? step : null;
  const pick = quiz ? quiz.options.indexOf(answers[lesson.id]?.[quiz.question]) : -1;
  const picked = pick === -1 ? undefined : pick;
  const waiting = quiz !== null && picked === undefined;
  const following = nextLesson({ ...done, [lesson.id]: true }, lesson.id);

  useEffect(() => {
    announce(heading);
  }, [heading]);

  const go = (to: number) => {
    tap();
    if (to >= total) finish(lesson.id);
    else savePlace(lesson.id, to > 0 ? headingOf(lesson.steps[to]) : null);
    setIndex(to);
  };

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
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
      <ScrollView key={index} style={styles.flex} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInRight.duration(220)}>
          {step ? (
            <StepView step={step} back={back} picked={picked} onPick={(o) => quiz && saveAnswer(lesson.id, quiz.question, quiz.options[o])} />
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
              label={waiting ? 'Pick an answer' : index === total - 1 ? 'Finish' : 'Continue'}
              disabled={waiting}
              onPress={() => go(index + 1)}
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
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: space.m, paddingBottom: space.xl },
  footer: { borderTopWidth: 1, paddingHorizontal: space.m + 4, paddingVertical: space.m - 4 },
  row: { flexDirection: 'row', gap: space.m - 4, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  footerStack: { gap: space.s, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  point: { flexDirection: 'row', gap: space.s + 2, alignItems: 'flex-start' },
});
