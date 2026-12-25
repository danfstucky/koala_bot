import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { KeyboardSpace } from '@/components/KeyboardSpace';
import { Txt } from '@/components/ui';
import { useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

/** A scrolling tab page with a title. */
export function Page({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardSpace>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + space.l }]}
        keyboardShouldPersistTaps="handled">
        <View style={styles.inner}>
          <View style={styles.head}>
            <Txt size="hero">{title}</Txt>
            {intro ? <Txt color="inkSoft">{intro}</Txt> : null}
          </View>
          {children}
        </View>
      </ScrollView>
    </KeyboardSpace>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.m + 4, paddingBottom: space.xxl },
  inner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', gap: space.l },
  head: { gap: space.s },
});
