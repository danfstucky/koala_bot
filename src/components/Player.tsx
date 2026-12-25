import { useEffect, useRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { announce } from '@/components/announce';
import { KeyboardSpace } from '@/components/KeyboardSpace';
import { IconButton, ProgressBar, Txt } from '@/components/ui';
import { canReadAloud, useReadAloud } from '@/components/useReadAloud';
import { plain, verdict } from '@/content';
import { useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

/** Space above and below a step, which its picture can't use. */
const PAD = { top: space.m, bottom: space.xl };
/** How long the footer ignores presses after its buttons change, so a double tap can't press the new one. */
const DOUBLE_TAP_MS = 500;

/**
 * Stops a double tap from skipping an answer's result or leaving the finish screen.
 * Call `checked` when an answer is checked. Reaching the finish screen counts by itself.
 */
export function useDoubleTapGuard(finished: boolean) {
  const changedAt = useRef(0);
  useEffect(() => {
    if (finished) changedAt.current = Date.now();
  }, [finished]);
  return {
    checked: () => {
      changedAt.current = Date.now();
    },
    /** Wraps a press so it's ignored for a moment after the footer changes. */
    guarded: (press: () => void) => () => {
      if (Date.now() - changedAt.current >= DOUBLE_TAP_MS) press();
    },
  };
}

/** Speaks whether an answer was right, and why. */
export function announceResult({ options, answer, why }: { options: readonly string[]; answer: number; why: string }, right: boolean) {
  announce(`${verdict(right)} ${right ? '' : `The answer is: ${options[answer]}. `}${plain(why)}`);
}

type Props = {
  /** What this is, for the close button and the progress bar. */
  name: 'Lesson' | 'Quiz' | 'Review';
  /** What one screen is called. */
  unit: 'Step' | 'Question';
  /** The screen showing. Equal to `total` on the finish screen. */
  index: number;
  total: number;
  /** Spoken whenever it changes. */
  heading: string;
  /** What the Read aloud button reads out. */
  speech: string[];
  /** Whether this screen asks a question, which tints it. */
  asking: boolean;
  onClose: () => void;
  /** Gets the height a step can use, once it has been measured. */
  onRoom?: (height: number) => void;
  footer: ReactNode;
  children: ReactNode;
};

/** The frame around lessons and the final quiz: progress at the top, one screen at a time, buttons at the bottom. */
export function Player({ name, unit, index, total, heading, speech, asking, onClose, onRoom, footer, children }: Props) {
  const { colors } = useSettings();
  const finished = index >= total;
  const { speaking, toggle } = useReadAloud(speech);

  useEffect(() => {
    announce(heading);
  }, [heading]);

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: asking ? colors.sky : colors.bg }]}>
      <KeyboardSpace>
        <View style={styles.header}>
          <IconButton name="close" label={`Close ${name.toLowerCase()}`} onPress={onClose} />
          <View
            style={styles.flex}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={`${name} progress`}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={index}
            aria-valuetext={finished ? `${name} complete` : `${unit} ${index + 1} of ${total}`}>
            <ProgressBar value={index / total} />
          </View>
          <Txt size="small" color="inkSoft">
            {finished ? 'Done' : `${index + 1} of ${total}`}
          </Txt>
          {canReadAloud() ? (
            <IconButton name={speaking ? 'stop' : 'listen'} label={speaking ? 'Stop reading' : 'Read aloud'} onPress={toggle} />
          ) : null}
        </View>

        {/* The key resets the scroll position on every screen. */}
        <ScrollView
          key={index}
          testID="player-scroll"
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          style={styles.flex}
          contentContainerStyle={styles.content}
          onLayout={(e) => onRoom?.(e.nativeEvent.layout.height - PAD.top - PAD.bottom)}>
          <Animated.View entering={FadeInRight.duration(220)}>{children}</Animated.View>
        </ScrollView>

        <View style={[styles.footer, { borderTopColor: colors.line }]}>
          <View style={styles.footerStack}>{footer}</View>
        </View>
      </KeyboardSpace>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: space.m, paddingHorizontal: space.m, paddingVertical: space.s },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: PAD.top, paddingBottom: PAD.bottom },
  footer: { borderTopWidth: 1, paddingHorizontal: space.m + 4, paddingVertical: space.m - 4 },
  footerStack: { gap: space.s, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
});
