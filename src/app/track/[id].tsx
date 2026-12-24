import { Redirect, useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { Koala } from '@/components/Koala';
import { IconButton, Txt } from '@/components/ui';
import { findTrack, resumeIndex } from '@/content';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, palettes, radius, space } from '@/theme';

export default function TrackScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useSettings();
  const { done, place } = useProgress();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  // The koala gives up space on small phones so the heading fits.
  const { width } = useWindowDimensions();
  const koalaSize = width < 375 ? width * 0.3 : 150;
  const track = findTrack(id);
  if (!track) return <Redirect href="/" />;

  // The banner is a light color in both themes, so its text is always dark.
  const onBanner = { color: palettes.light.ink };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      {/* This screen stays mounted under a lesson, so it only sets the status bar while in front. */}
      {focused ? <StatusBar style="dark" /> : null}
      {/* Keeps the status bar on the banner color when the page scrolls. */}
      <View style={{ height: insets.top, backgroundColor: track.color }} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + space.xl }}>
        <View style={{ backgroundColor: track.color }}>
          <View style={[styles.banner, { paddingTop: space.m }]}>
            <IconButton name="back" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
            <View style={styles.bannerRow}>
              <View style={styles.bannerText}>
                <Txt size="hero" style={onBanner}>
                  {track.title}
                </Txt>
                <Txt style={onBanner}>{track.summary}</Txt>
              </View>
              <Koala pose={track.pose} size={koalaSize} />
            </View>
          </View>
        </View>
        <View style={styles.list}>
          {track.lessons.map((lesson, i) => {
            const isDone = Boolean(done[lesson.id]);
            const started = !isDone && resumeIndex(lesson, place[lesson.id]) > 0;
            const status = isDone ? 'Done' : started ? 'Started' : `${lesson.minutes} minutes`;
            return (
              <Pressable
                key={lesson.id}
                accessibilityRole="button"
                accessibilityLabel={`Lesson ${i + 1}. ${lesson.title}. ${lesson.summary} ${status}.`}
                onPress={() => router.push(`/lesson/${lesson.id}`)}
                style={({ pressed }) => [styles.lesson, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
                <View style={[styles.badge, { backgroundColor: isDone ? colors.good : colors.sunken }]}>
                  {isDone ? <Icon name="check" color={colors.surface} size={22} /> : <Txt bold>{i + 1}</Txt>}
                </View>
                <View style={styles.lessonText}>
                  <Txt bold>{lesson.title}</Txt>
                  <Txt size="small" color="inkSoft">
                    {lesson.summary}
                  </Txt>
                  <Txt size="small" bold color={isDone ? 'good' : 'inkSoft'}>
                    {status}
                  </Txt>
                </View>
                <Icon name="forward" color={colors.inkSoft} />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  banner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4 },
  bannerRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.s, marginTop: space.m },
  bannerText: { flex: 1, gap: space.s, paddingBottom: space.l },
  list: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: space.m + 4, gap: space.m - 4 },
  lesson: { borderRadius: radius.m, padding: space.m, flexDirection: 'row', alignItems: 'center', gap: space.m },
  badge: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  lessonText: { flex: 1, gap: 2 },
  pressed: { opacity: 0.8 },
});
