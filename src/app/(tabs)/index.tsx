import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { ClimbingTree, Koala, KoalaFace } from '@/components/Koala';
import { searchFrame } from '@/components/SearchField';
import { Button, ProgressBar, Txt } from '@/components/ui';
import { useNow } from '@/components/useNow';
import { allLessons, isModuleDone, modules, nextLesson, resumeIndex } from '@/content';
import { isFinished, isMidway, PASS_MARK, QUIZ_LENGTH } from '@/content/finalQuiz';
import { dueReview } from '@/content/review';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, radius, space } from '@/theme';

export default function Learn() {
  const { colors, look } = useSettings();
  const { done, finalQuiz, place, reviews } = useProgress();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // The tree gives up space on small phones so the heading fits.
  const treeWidth = Math.min(170, useWindowDimensions().width * 0.42);

  const finished = allLessons.filter((l) => done[l.lesson.id]).length;
  const next = nextLesson(done);
  const due = dueReview(done, reviews, useNow()).length;
  const dueLabel = due === 1 ? '1 question' : `${due} questions`;
  const passed = finalQuiz.passed !== null;
  const midQuiz = finalQuiz.run !== null && isMidway(finalQuiz.run);
  const started = next ? resumeIndex(next.lesson, place[next.lesson.id]) > 0 : false;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.content}>
      <View style={{ backgroundColor: colors.sky }}>
        <View style={[styles.hero, { paddingTop: insets.top + space.l, minHeight: insets.top + 320 }]}>
          <View style={[styles.heroText, { paddingRight: treeWidth - 20 }]}>
            <Txt size="hero">{finished === 0 ? 'Let’s start climbing' : next ? 'Keep climbing' : 'You reached the top'}</Txt>
            <Txt>
              {finished} of {allLessons.length} lessons done
            </Txt>
            {passed ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Final quiz passed. Dress up your koala"
                onPress={() => router.push('/dress-up')}
                style={({ pressed }) => [styles.award, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
                <Icon name="star" color={colors.primary} size={22} />
                <Txt size="small" bold color="primary" style={styles.awardText}>
                  Dress up your koala
                </Txt>
              </Pressable>
            ) : null}
          </View>
          <View style={styles.tree}>
            <ClimbingTree
              width={treeWidth}
              progress={finished / allLessons.length}
              blossoms={modules.map((m) => isModuleDone(m, done))}
              celebrate={passed}
              trunk={colors.trunk}
              trunkShade={colors.trunkShade}
            />
          </View>
        </View>
      </View>

      <View style={styles.inner}>
        {next ? (
          <View style={[styles.next, { backgroundColor: colors.surface }]}>
            <Txt size="small" color="inkSoft">
              {next.module.title}, {next.lesson.minutes} minutes
            </Txt>
            <Txt size="title">{next.lesson.title}</Txt>
            <Txt color="inkSoft">{next.lesson.summary}</Txt>
            <Button
              label={started ? 'Continue lesson' : 'Start lesson'}
              onPress={() => router.push(`/lesson/${next.lesson.id}`)}
              style={styles.nextButton}
            />
          </View>
        ) : (
          <View style={[styles.next, { backgroundColor: colors.surface }]}>
            <Txt size="title">Every lesson, done.</Txt>
            <Txt>Come back to any lesson for a refresher, try something from the Prompts tab, or take the final quiz at the bottom of this page.</Txt>
          </View>
        )}

        {due ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Quick review, ${dueLabel}`}
            onPress={() => router.push('/review')}
            style={({ pressed }) => [searchFrame, { backgroundColor: colors.surface, borderColor: colors.line }, pressed && styles.pressed]}>
            <Icon name="check" color={colors.primary} />
            <Txt style={styles.reviewText}>
              <Txt bold>Quick review</Txt>, {dueLabel}
            </Txt>
            <Icon name="forward" color={colors.inkSoft} />
          </Pressable>
        ) : null}

        {/* Looks like a search box, but opens the search screen, where results have room above the keyboard. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Find a lesson"
          onPress={() => router.push('/find')}
          style={({ pressed }) => [searchFrame, { backgroundColor: colors.surface, borderColor: colors.line }, pressed && styles.pressed]}>
          <Icon name="search" color={colors.inkSoft} />
          <Txt color="inkSoft">Find a lesson</Txt>
        </Pressable>

        <View style={styles.sectionTitle}>
          <Txt size="heading">Modules</Txt>
          <Txt color="inkSoft">If you’re new to AI, go in order. Otherwise, start anywhere.</Txt>
        </View>
        {modules.map((module) => {
          // A finished module shrinks, so the ones left to do are easier to reach.
          if (isModuleDone(module, done)) {
            return (
              <Pressable
                key={module.id}
                accessibilityRole="button"
                accessibilityLabel={`${module.title}. Done.`}
                onPress={() => router.push(`/module/${module.id}`)}
                style={({ pressed }) => [styles.doneRow, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
                <View style={[styles.doneThumb, { backgroundColor: module.color }]}>
                  <KoalaFace look={look} size={52} />
                </View>
                {/* Stacked, so large text has the whole width. */}
                <View style={styles.flex}>
                  <Txt bold>{module.title}</Txt>
                  <View style={styles.doneMark}>
                    <Icon name="check" color={colors.good} size={20} />
                    <Txt size="small" bold color="good">
                      Done
                    </Txt>
                  </View>
                </View>
              </Pressable>
            );
          }
          const count = module.lessons.filter((l) => done[l.id]).length;
          const total = module.lessons.length;
          return (
            <Pressable
              key={module.id}
              accessibilityRole="button"
              accessibilityLabel={`${module.title}. ${module.summary} ${count} of ${total} lessons done.`}
              onPress={() => router.push(`/module/${module.id}`)}
              style={({ pressed }) => [styles.card, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
              <View style={[styles.thumb, { backgroundColor: module.color }]}>
                <Koala pose={module.pose} size={92} />
              </View>
              <View style={styles.cardText}>
                <Txt size="heading">{module.title}</Txt>
                <Txt size="small" color="inkSoft">
                  {module.summary}
                </Txt>
                <View style={styles.cardProgress}>
                  <View style={styles.flex}>
                    <ProgressBar value={count / total} />
                  </View>
                  <Txt size="small" color="inkSoft">
                    {count}/{total}
                  </Txt>
                </View>
              </View>
            </Pressable>
          );
        })}

        <View style={[styles.next, { backgroundColor: colors.surface }]}>
          <Txt size="small" color="inkSoft">
            {!passed ? 'Optional' : finalQuiz.best ? `Passed. Best score: ${finalQuiz.best.score} of ${finalQuiz.best.total}` : 'Passed'}
          </Txt>
          <Txt size="title">Final quiz</Txt>
          <Txt color="inkSoft">
            {passed
              ? 'Take it again whenever you like. You’ll get different questions, and you can’t lose what you’ve earned.'
              : `${QUIZ_LENGTH} questions from the whole course. Get ${PASS_MARK} right to light up the tree and dress up your koala.`}
          </Txt>
          <Button
            kind={passed ? 'quiet' : 'primary'}
            label={midQuiz ? 'Continue the quiz' : passed || (finalQuiz.run && isFinished(finalQuiz.run)) ? 'Take it again' : 'Take the quiz'}
            onPress={() => router.push('/quiz')}
            style={styles.nextButton}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingBottom: space.xxl },
  hero: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingBottom: 72, overflow: 'hidden' },
  heroText: { gap: space.s, paddingTop: space.m },
  award: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space.s, minHeight: 48, borderRadius: radius.m, paddingHorizontal: space.m - 2, paddingVertical: space.s, marginTop: space.s },
  awardText: { flexShrink: 1 },
  tree: { position: 'absolute', right: 4, bottom: 0 },
  inner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, gap: space.m, marginTop: -56 },
  next: { borderRadius: radius.l, padding: space.l, gap: space.xs },
  nextButton: { marginTop: space.m },
  reviewText: { flex: 1, paddingVertical: space.s },
  sectionTitle: { marginTop: space.s, gap: space.xs },
  card: { borderRadius: radius.l, padding: space.m - 4, flexDirection: 'row', alignItems: 'center', gap: space.m },
  thumb: { width: 100, alignSelf: 'stretch', minHeight: 112, borderRadius: radius.m, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, gap: 4, paddingVertical: space.xs, paddingRight: space.s },
  doneRow: { borderRadius: radius.m, padding: space.s, paddingRight: space.m, flexDirection: 'row', alignItems: 'center', gap: space.m - 4 },
  doneThumb: { width: 60, alignSelf: 'stretch', minHeight: 48, borderRadius: radius.s, alignItems: 'center', justifyContent: 'center' },
  doneMark: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  cardProgress: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginTop: space.xs },
  pressed: { opacity: 0.8 },
});
