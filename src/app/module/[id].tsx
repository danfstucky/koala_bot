import { Redirect, useIsFocused, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Koala } from '@/components/Koala';
import { LessonRow } from '@/components/LessonRow';
import { IconButton, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { findModule } from '@/content';
import { useSettings } from '@/state/store';
import { MAX_WIDTH, palettes, space } from '@/theme';

export default function ModuleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useSettings();
  const leave = useLeave();
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  // The koala gives up space on small phones so the heading fits.
  const { width } = useWindowDimensions();
  const koalaSize = width < 375 ? width * 0.3 : 150;
  const module = findModule(id);
  if (!module) return <Redirect href="/" />;

  // The banner is a light color in both themes, so its text is always dark.
  const onBanner = { color: palettes.light.ink };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      {/* This screen stays mounted under a lesson, so it only sets the status bar while in front. */}
      {focused ? <StatusBar style="dark" /> : null}
      {/* Keeps the status bar on the banner color when the page scrolls. */}
      <View style={{ height: insets.top, backgroundColor: module.color }} />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + space.xl }}>
        <View style={{ backgroundColor: module.color }}>
          <View style={[styles.banner, { paddingTop: space.m }]}>
            <IconButton name="back" label="Back" onPress={leave} />
            <View style={styles.bannerRow}>
              <View style={styles.bannerText}>
                <Txt size="hero" style={onBanner}>
                  {module.title}
                </Txt>
                <Txt style={onBanner}>{module.summary}</Txt>
              </View>
              <Koala pose={module.pose} size={koalaSize} />
            </View>
          </View>
        </View>
        <View style={styles.list}>
          {module.lessons.map((lesson) => (
            <LessonRow key={lesson.id} lesson={lesson} module={module} />
          ))}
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
});
