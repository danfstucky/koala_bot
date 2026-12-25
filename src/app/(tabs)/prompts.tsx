import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Page } from '@/components/Page';
import { PromptBox, Segments, Txt } from '@/components/ui';
import { PROMPT_GROUPS, prompts, type PromptGroup } from '@/content/prompts';
import { useSettings } from '@/state/store';
import { radius, space } from '@/theme';

export default function Prompts() {
  const { colors } = useSettings();
  const [group, setGroup] = useState<PromptGroup>('Work');
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Page title="Prompts" intro="Fill in the blanks, copy the prompt and paste it into your assistant. Then replace anything still in [brackets].">
      <Segments label="Kind of prompt" options={PROMPT_GROUPS.map((g) => ({ value: g, label: g }))} value={group} onChange={setGroup} />
      <View style={styles.list}>
        {prompts
          .filter((p) => p.group === group)
          .map((p) => {
            const isOpen = open === p.id;
            return (
              <View key={p.id} style={[styles.card, { backgroundColor: colors.surface }]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                  aria-expanded={isOpen}
                  onPress={() => setOpen(isOpen ? null : p.id)}
                  style={styles.row}>
                  <Txt bold style={styles.flex}>
                    {p.title}
                  </Txt>
                  <View style={{ transform: [{ rotate: isOpen ? '-90deg' : '90deg' }] }}>
                    <Icon name="forward" color={colors.inkSoft} />
                  </View>
                </Pressable>
                {isOpen ? (
                  <View style={styles.body}>
                    <PromptBox prompt={p.text} />
                  </View>
                ) : null}
              </View>
            );
          })}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { gap: space.m - 4 },
  card: { borderRadius: radius.m },
  row: { minHeight: 64, padding: space.m, flexDirection: 'row', alignItems: 'center', gap: space.s },
  body: { padding: space.m, paddingTop: 0 },
});
