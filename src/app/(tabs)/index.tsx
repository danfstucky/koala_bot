import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { ClimbingTree, Koala } from '@/components/Koala';
import { searchFrame } from '@/components/SearchField';
import { Button, ProgressBar, Txt } from '@/components/ui';
import { allLessons, modules, nextLesson, resumeIndex } from '@/content';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, radius, space } from '@/theme';

export default function Learn() {
  const { colors } = useSettings();
  const { done, place } = useProgress();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // The tree gives up space on small phones so the heading fits.
  const treeWidth = Math.min(170, useWindowDimensions().width * 0.42);

  const finished = allLessons.filter((l) => done[l.lesson.id]).length;
  const next = nextLesson(done);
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
          </View>
          <View style={styles.tree}>
            <ClimbingTree
              width={treeWidth}
              progress={finished / allLessons.length}
              blossoms={modules.map((t) => t.lessons.every((l) => done[l.id]))}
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
            <Txt>Come back to any lesson for a refresher, or try something from the Prompts tab.</Txt>
          </View>
        )}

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
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingBottom: space.xxl },
  hero: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingBottom: 72, overflow: 'hidden' },
  heroText: { gap: space.s, paddingTop: space.m },
  tree: { position: 'absolute', right: 4, bottom: 0 },
  inner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, gap: space.m, marginTop: -56 },
  next: { borderRadius: radius.l, padding: space.l, gap: space.xs },
  nextButton: { marginTop: space.m },
  sectionTitle: { marginTop: space.s, gap: space.xs },
  card: { borderRadius: radius.l, padding: space.m - 4, flexDirection: 'row', alignItems: 'center', gap: space.m },
  thumb: { width: 100, alignSelf: 'stretch', minHeight: 112, borderRadius: radius.m, alignItems: 'center', justifyContent: 'center' },
  cardText: { flex: 1, gap: 4, paddingVertical: space.xs, paddingRight: space.s },
  cardProgress: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginTop: space.xs },
  pressed: { opacity: 0.8 },
});
