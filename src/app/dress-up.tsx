import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KoalaFace } from '@/components/Koala';
import { FUR_IDS, FURS, HAT_IDS, HATS } from '@/theme/koalaLooks';
import { PoseScene } from '@/components/StepView';
import { Button, IconButton, radioKeys, tap, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { modules } from '@/content';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, radius, space } from '@/theme';

/** Change the koala's color and hat. Opens up once the final quiz is passed. */
export default function DressUp() {
  const { colors, look, update } = useSettings();
  const { finalQuiz } = useProgress();
  const leave = useLeave();
  // The koala gives up space on small phones so more of the choices fit.
  const previewSize = Math.min(170, useWindowDimensions().height * 0.2);
  if (finalQuiz.passed === null) return <Redirect href="/" />;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <IconButton name="back" label="Back" onPress={leave} />
      </View>
      {/* Stays in view while the choices scroll, so every change can be seen. */}
      <View style={styles.preview}>
        <PoseScene pose="wave" back={modules[0].color} size={previewSize} />
      </View>
      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
        <Txt size="title">Dress up your koala</Txt>
        <Choices
          label="Color"
          ids={FUR_IDS}
          nameOf={(id) => FURS[id].label}
          value={look.fur}
          onChange={(fur) => update({ look: { ...look, fur } })}
          picture={(id) => <View style={[styles.swatch, { backgroundColor: FURS[id].fur }]} />}
        />
        <Choices
          label="Hat"
          ids={HAT_IDS}
          nameOf={(id) => HATS[id]}
          value={look.hat}
          onChange={(hat) => update({ look: { ...look, hat } })}
          picture={(id) => <KoalaFace look={{ fur: look.fur, hat: id }} size={72} />}
        />
      </ScrollView>
      <View style={[styles.footer, { borderTopColor: colors.line }]}>
        <Button label="Done" onPress={leave} style={styles.done} />
      </View>
    </SafeAreaView>
  );
}

/** The space between choices. */
const GAP = space.s + 2;
/** Room for the longest word in a name, "Graduation", in bold at the standard text size. */
const LONGEST_WORD = 90;

/** Three choices to a row, or fewer when the text is too big for its longest word to fit. */
function useChoiceWidth() {
  const { scale } = useSettings();
  const { width, fontScale } = useWindowDimensions();
  const row = Math.min(width, MAX_WIDTH) - 2 * (space.m + 4);
  const needed = LONGEST_WORD * scale * fontScale + 2 * (space.xs + 3);
  const columns = Math.min(3, Math.max(1, Math.floor((row + GAP) / (needed + GAP))));
  return Math.floor((row - GAP * (columns - 1)) / columns);
}

function Choices<T extends string>({
  label,
  ids,
  nameOf,
  value,
  onChange,
  picture,
}: {
  label: string;
  ids: T[];
  nameOf: (id: T) => string;
  value: T;
  onChange: (id: T) => void;
  picture: (id: T) => ReactNode;
}) {
  const { colors } = useSettings();
  const width = useChoiceWidth();
  return (
    <View style={styles.group}>
      <Txt size="heading">{label}</Txt>
      <View style={styles.choices} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {ids.map((id, i) => {
          const on = id === value;
          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={nameOf(id)}
              accessibilityState={{ checked: on }}
              aria-checked={on}
              onPress={() => {
                tap();
                onChange(id);
              }}
              {...(Platform.OS === 'web' ? radioKeys(i, ids.length, on, (to) => onChange(ids[to])) : null)}
              style={[styles.choice, { width }, { backgroundColor: on ? colors.goodSoft : colors.surface, borderColor: on ? colors.primary : colors.line }]}>
              {picture(id)}
              <Txt size="small" bold={on} style={styles.name}>
                {nameOf(id)}
              </Txt>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  header: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m, paddingVertical: space.s },
  preview: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4 },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: space.s, paddingBottom: space.xl, gap: space.l },
  group: { gap: space.m - 4 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  choice: { minHeight: 100, borderRadius: radius.m, borderWidth: 3, paddingVertical: space.s, paddingHorizontal: space.xs, alignItems: 'center', justifyContent: 'center', gap: space.xs },
  swatch: { width: 48, height: 48, borderRadius: 24 },
  name: { textAlign: 'center' },
  footer: { borderTopWidth: 1, paddingHorizontal: space.m + 4, paddingVertical: space.m - 4 },
  done: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
});
