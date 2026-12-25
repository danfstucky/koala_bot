import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Txt } from '@/components/ui';
import { resumeIndex } from '@/content';
import type { Lesson, Module } from '@/content/types';
import { useProgress, useSettings } from '@/state/store';
import { radius, space } from '@/theme';

/** A lesson in a list. Opens the lesson. */
export function LessonRow({ lesson, module, showModule = false }: { lesson: Lesson; module: Module; showModule?: boolean }) {
  const { colors } = useSettings();
  const { done, place } = useProgress();
  const router = useRouter();
  const number = module.lessons.indexOf(lesson) + 1;
  const isDone = Boolean(done[lesson.id]);
  const started = !isDone && resumeIndex(lesson, place[lesson.id]) > 0;
  const status = isDone ? 'Done' : started ? 'Started' : `${lesson.minutes} minutes`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${showModule ? `${module.title}, lesson` : 'Lesson'} ${number}. ${lesson.title}. ${lesson.summary} ${status}.`}
      onPress={() => router.push(`/lesson/${lesson.id}`)}
      style={({ pressed }) => [styles.lesson, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
      <View style={[styles.badge, { backgroundColor: isDone ? colors.good : colors.sunken }]}>
        {isDone ? <Icon name="check" color={colors.surface} size={22} /> : <Txt bold>{number}</Txt>}
      </View>
      <View style={styles.text}>
        {showModule ? (
          <Txt size="small" color="inkSoft">
            {module.title}
          </Txt>
        ) : null}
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
}

const styles = StyleSheet.create({
  lesson: { borderRadius: radius.m, padding: space.m, flexDirection: 'row', alignItems: 'center', gap: space.m },
  badge: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
  pressed: { opacity: 0.8 },
});
