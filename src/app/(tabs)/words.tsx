import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Page } from '@/components/Page';
import { Txt } from '@/components/ui';
import { glossary } from '@/content/glossary';
import { useSettings } from '@/state/store';
import { radius, space } from '@/theme';

export default function Words() {
  const { colors, isDark, scale } = useSettings();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const found = glossary.filter((g) => `${g.term} ${g.meaning}`.toLowerCase().includes(q));

  return (
    <Page title="Words" intro="AI words you’ll hear, explained in a sentence.">
      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.line }]}>
        <Icon name="search" color={colors.inkSoft} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Find a word"
          placeholderTextColor={colors.inkSoft}
          accessibilityLabel="Find a word"
          autoCorrect={false}
          keyboardAppearance={isDark ? 'dark' : 'light'}
          clearButtonMode="while-editing"
          style={[styles.input, { color: colors.ink, fontSize: 18 * scale }]}
        />
      </View>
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
  search: { flexDirection: 'row', alignItems: 'center', gap: space.s, borderWidth: 2, borderRadius: radius.m, paddingHorizontal: space.m },
  input: { flex: 1, minHeight: 54 },
  card: { borderRadius: radius.m, paddingHorizontal: space.m + 2 },
  item: { paddingVertical: space.m, gap: 2 },
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
});
