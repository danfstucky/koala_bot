import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Page } from '@/components/Page';
import { SearchField } from '@/components/SearchField';
import { Txt } from '@/components/ui';
import { glossary } from '@/content/glossary';
import { useSettings } from '@/state/store';
import { radius, space } from '@/theme';

export default function Words() {
  const { colors } = useSettings();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const found = glossary.filter((g) => `${g.term} ${g.meaning}`.toLowerCase().includes(q));

  return (
    <Page title="Glossary" intro="AI words you’ll hear, explained in a sentence.">
      <SearchField label="Find a word" value={query} onChange={setQuery} />
      {found.length ? (
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          {found.map((g, i) => (
            <View key={g.term} style={[styles.item, i > 0 && { borderTopWidth: 1, borderTopColor: colors.line }]}>
              <Txt bold>{g.term}</Txt>
              <Txt color="inkSoft">{g.meaning}</Txt>
              {g.lesson ? (
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`See the lesson about ${g.term}`}
                  onPress={() => router.push(`/lesson/${g.lesson}`)}
                  style={styles.link}>
                  <Txt size="small" bold color="primary">
                    See the lesson
                  </Txt>
                </Pressable>
              ) : null}
            </View>
          ))}
        </View>
      ) : (
        <Txt>No match for “{query.trim()}”. Try a shorter word, or ask your AI assistant what it means.</Txt>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.m, paddingHorizontal: space.m + 2 },
  item: { paddingVertical: space.m, gap: 2 },
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
});
