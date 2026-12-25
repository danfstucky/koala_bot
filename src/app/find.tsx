import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announce } from '@/components/announce';
import { LessonRow } from '@/components/LessonRow';
import { SearchField } from '@/components/SearchField';
import { IconButton, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { modules } from '@/content';
import { searchLessons } from '@/content/search';
import { useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

/** Waits for a pause in typing, so screen readers don't speak a result for every letter. */
const SPEAK_AFTER_MS = 1000;

/** Every lesson, grouped by module, with a search box that stays in view. */
export default function Find() {
  const { colors } = useSettings();
  const leave = useLeave();
  const list = useRef<ScrollViewInstance>(null);
  const [query, setQuery] = useState('');
  const typed = query.trim();
  const found = searchLessons(typed);
  const heading = !typed ? 'All lessons' : !found.length ? 'No lessons found' : found.length === 1 ? '1 lesson found' : `${found.length} lessons found`;

  useEffect(() => {
    if (!typed) return;
    const timer = setTimeout(() => announce(`${heading} for ${typed}.`), SPEAK_AFTER_MS);
    return () => clearTimeout(timer);
  }, [typed, heading]);

  const search = (text: string) => {
    setQuery(text);
    list.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <IconButton name="back" label="Back" onPress={leave} />
        <View style={styles.flex}>
          <SearchField label="Find a lesson" value={query} onChange={search} autoFocus />
        </View>
      </View>
      <ScrollView ref={list} contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <Txt size="title">{heading}</Txt>
        {!typed ? (
          modules.map((module) => (
            <View key={module.id} style={styles.group}>
              <Txt size="heading">{module.title}</Txt>
              {module.lessons.map((lesson) => (
                <LessonRow key={lesson.id} lesson={lesson} module={module} />
              ))}
            </View>
          ))
        ) : found.length ? (
          <View style={styles.group}>
            {found.map(({ lesson, module }) => (
              <LessonRow key={lesson.id} lesson={lesson} module={module} showModule />
            ))}
          </View>
        ) : (
          <Txt>No lessons match “{typed}”. Try a different word, or clear the search to see every lesson.</Txt>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  header: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: space.s, paddingHorizontal: space.m + 4, paddingVertical: space.s },
  list: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: space.m, paddingBottom: space.xxl, gap: space.xl },
  group: { gap: space.m - 4 },
});
