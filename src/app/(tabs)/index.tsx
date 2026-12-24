import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ClimbingTree, Koala } from '@/components/Koala';
import { Button, ProgressBar, Txt } from '@/components/ui';
import { allLessons, nextLesson, resumeIndex, tracks } from '@/content';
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
              blossoms={tracks.map((t) => t.lessons.every((l) => done[l.id]))}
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
              {next.track.title}, {next.lesson.minutes} minutes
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

        <Txt size="heading" style={styles.sectionTitle}>
          All topics
        </Txt>
        {tracks.map((track) => {
          const count = track.lessons.filter((l) => done[l.id]).length;
          const total = track.lessons.length;
          return (
            <Pressable
              key={track.id}
              accessibilityRole="button"
              accessibilityLabel={`${track.title}. ${track.summary} ${count} of ${total} lessons done.`}
              onPress={() => router.push(`/track/${track.id}`)}
              style={({ pressed }) => [styles.track, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
              <View style={[styles.thumb, { backgroundColor: track.color }]}>
                <Koala pose={track.pose} size={92} />
              </View>
              <View style={styles.trackText}>
                <Txt size="heading">{track.title}</Txt>
                <Txt size="small" color="inkSoft">
                  {track.summary}
                </Txt>
                <View style={styles.trackProgress}>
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
  sectionTitle: { marginTop: space.m },
  track: { borderRadius: radius.l, padding: space.m - 4, flexDirection: 'row', alignItems: 'center', gap: space.m },
  thumb: { width: 100, alignSelf: 'stretch', minHeight: 112, borderRadius: radius.m, alignItems: 'center', justifyContent: 'center' },
  trackText: { flex: 1, gap: 4, paddingVertical: space.xs, paddingRight: space.s },
  trackProgress: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginTop: space.xs },
  pressed: { opacity: 0.8 },
});
