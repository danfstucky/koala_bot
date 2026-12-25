import { type ReactNode, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { ART_RATIO, ArtScene } from '@/components/Art';
import { Icon } from '@/components/Icon';
import { Koala } from '@/components/Koala';
import { PromptBox, radioKeys, Rich, tap, ToolPicker, Txt } from '@/components/ui';
import { verdict } from '@/content';
import { type ArtName, FACTS_CHECKED, type Pose, type Step } from '@/content/types';
import { useSettings } from '@/state/store';
import { radius, space } from '@/theme';

export function PoseScene({ pose, back, size = 190 }: { pose: Pose; back: string; size?: number }) {
  return (
    <View style={[styles.scene, { backgroundColor: back }]}>
      <Koala pose={pose} size={size} />
    </View>
  );
}

type Props = {
  step: Step;
  back: string;
  /** The room for a step on this screen, once it has been measured. */
  room: number | undefined;
  /** The quiz option the reader has selected, if any. */
  picked: number | undefined;
  /** Whether that option has been checked, so the result shows. */
  answered: boolean;
  onPick: (option: number) => void;
};

const ART_GAP = space.l;

/** The smallest a picture gets, so it can still be made out. */
const MIN_ART = 120;

/** A step's words, with its picture above them. The picture shrinks to help the words fit on the screen, but never disappears. */
function Illustrated({ art, back, room, children }: { art: ArtName | undefined; back: string; room: number | undefined; children: ReactNode }) {
  const [words, setWords] = useState<{ width: number; height: number }>();
  const height = room !== undefined && words ? Math.min(words.width / ART_RATIO, Math.max(MIN_ART, room - words.height - ART_GAP)) : undefined;
  return (
    <View>
      {art && height ? (
        <View testID="art-frame" style={[styles.art, { width: height * ART_RATIO }]}>
          <ArtScene name={art} back={back} />
        </View>
      ) : null}
      <View style={styles.stack} onLayout={(e) => setWords(e.nativeEvent.layout)}>
        {children}
      </View>
    </View>
  );
}

/** Marks an item in a list that is only for reading. Quiz answers use a circle instead. */
function LeafMark() {
  const { colors } = useSettings();
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18" style={styles.leaf} accessible={false}>
      <Path d="M2 16C1 6 7 1 17 1C17 11 12 17 2 16Z" fill={colors.leaf} />
      <Path d="M2 16L11 7" stroke={colors.bg} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}

export function StepView({ step, back, room, picked, answered, onPick }: Props) {
  const { colors, tool, update } = useSettings();

  switch (step.kind) {
    case 'read':
      return (
        <Illustrated art={step.art} back={back} room={room}>
          <Txt size="title">{step.title}</Txt>
          {step.body.map((p) => (
            <Rich key={p}>{p}</Rich>
          ))}
        </Illustrated>
      );

    case 'list':
      return (
        <Illustrated art={step.art} back={back} room={room}>
          <Txt size="title">{step.title}</Txt>
          {step.intro ? <Rich>{step.intro}</Rich> : null}
          <View style={styles.list}>
            {step.items.map((item) => (
              <View key={item.head} style={styles.item}>
                <LeafMark />
                <View style={styles.flex}>
                  <Txt bold>{item.head}</Txt>
                  <Rich color="inkSoft">{item.text}</Rich>
                </View>
              </View>
            ))}
          </View>
        </Illustrated>
      );

    case 'chat':
      return (
        <View style={styles.stack}>
          <Txt size="title">{step.title}</Txt>
          {step.intro ? <Rich>{step.intro}</Rich> : null}
          <View style={styles.chat}>
            {step.turns.map((turn) => {
              const you = turn.who === 'you';
              return (
                <View key={turn.text} style={you ? styles.you : styles.ai}>
                  <Txt size="small" color="inkSoft" style={you && styles.right}>
                    {you ? 'You' : 'AI (example)'}
                  </Txt>
                  <View style={[styles.bubble, you ? styles.youBubble : styles.aiBubble, { backgroundColor: you ? colors.primary : colors.surface }]}>
                    <Txt color={you ? 'onPrimary' : 'ink'}>{turn.text}</Txt>
                  </View>
                </View>
              );
            })}
          </View>
          {step.note ? <Rich>{step.note}</Rich> : null}
        </View>
      );

    case 'compare':
      return (
        <View style={styles.stack}>
          <Txt size="title">{step.title}</Txt>
          <View style={[styles.sample, { backgroundColor: colors.sunken }]}>
            <Txt size="small" bold color="inkSoft">
              Vague
            </Txt>
            <Txt>{step.weak}</Txt>
          </View>
          <View style={[styles.sample, { backgroundColor: colors.goodSoft }]}>
            <Txt size="small" bold color="good">
              Better
            </Txt>
            <Txt>{step.better}</Txt>
          </View>
          <Rich>{step.why}</Rich>
        </View>
      );

    case 'how':
      return (
        <View style={styles.stack}>
          <Txt size="title">{step.title}</Txt>
          {step.intro ? <Rich>{step.intro}</Rich> : null}
          <ToolPicker value={tool} onChange={(t) => update({ tool: t })} />
          <View style={styles.list}>
            {step.tools[tool].map((line, i) => (
              <View key={line} style={styles.stepRow}>
                <View style={[styles.number, { backgroundColor: colors.sunken }]}>
                  <Txt size="small" bold color="primary">
                    {i + 1}
                  </Txt>
                </View>
                <Rich style={styles.flex}>{line}</Rich>
              </View>
            ))}
          </View>
          {step.note ? <Rich>{step.note}</Rich> : null}
          <Txt size="small" color="inkSoft">
            Buttons and plans change. Checked {FACTS_CHECKED}.
          </Txt>
        </View>
      );

    case 'try':
      return (
        <Illustrated art={step.art} back={back} room={room}>
          <Txt size="title">{step.title}</Txt>
          <Rich>{step.intro}</Rich>
          <PromptBox prompt={step.prompt} />
        </Illustrated>
      );

    case 'quiz': {
      const right = picked === step.answer;
      return (
        <View style={styles.stack}>
          <View style={[styles.tag, { backgroundColor: colors.primary }]}>
            <Txt size="small" bold color="onPrimary">
              Your turn
            </Txt>
          </View>
          <Txt size="title">{step.question}</Txt>
          <Txt color="inkSoft">{answered ? 'Here’s the answer.' : 'Choose one answer.'}</Txt>
          <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel="Answers">
            {step.options.map((option, i) => {
              const chosen = i === picked;
              const isAnswer = answered && i === step.answer;
              const isMiss = answered && chosen && !right;
              const choose = (to: number) => {
                if (answered) return;
                tap();
                onPick(to);
              };
              return (
                <Pressable
                  key={option}
                  accessibilityRole="radio"
                  accessibilityLabel={isAnswer ? `${option}. Correct answer.` : isMiss ? `${option}. Your answer.` : option}
                  // Not `disabled`: browsers drop keyboard focus from a control that becomes disabled.
                  accessibilityState={{ checked: chosen, disabled: answered }}
                  aria-checked={chosen}
                  onPress={() => choose(i)}
                  // On the web, Pressable replaces `aria-disabled` with its own `disabled`, so this uses the older name.
                  {...(Platform.OS === 'web' ? { ...radioKeys(i, step.options.length, i === (picked ?? 0), choose), accessibilityDisabled: answered } : null)}
                  style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: colors.surface, borderColor: colors.primary },
                    chosen && !answered && { backgroundColor: colors.sunken },
                    answered && [styles.settled, { borderColor: colors.line }],
                    isAnswer && { backgroundColor: colors.goodSoft, borderColor: colors.good },
                    isMiss && { backgroundColor: colors.blossomSoft, borderColor: colors.blossom },
                    pressed && !answered && styles.pressed,
                  ]}>
                  <View style={styles.mark}>
                    {isAnswer ? (
                      <Icon name="check" color={colors.good} />
                    ) : isMiss ? (
                      <Icon name="close" color={colors.blossom} />
                    ) : answered ? null : (
                      <View style={[styles.circle, { borderColor: colors.primary }]}>
                        {chosen ? <View style={[styles.dot, { backgroundColor: colors.primary }]} /> : null}
                      </View>
                    )}
                  </View>
                  <Txt style={styles.flex}>{option}</Txt>
                </Pressable>
              );
            })}
          </View>
          {answered ? (
            <View style={styles.feedback}>
              <Txt size="heading">{verdict(right)}</Txt>
              <Rich>{step.why}</Rich>
            </View>
          ) : null}
        </View>
      );
    }
  }
}

const styles = StyleSheet.create({
  stack: { gap: space.m },
  flex: { flex: 1 },
  right: { textAlign: 'right' },
  scene: { borderRadius: radius.l, alignItems: 'center', paddingTop: space.l, paddingBottom: space.s, marginBottom: space.s, overflow: 'hidden' },
  art: { marginBottom: ART_GAP, alignSelf: 'center' },
  leaf: { marginTop: 5 },
  list: { gap: space.m + 4, paddingTop: space.xs },
  item: { flexDirection: 'row', gap: space.m - 4, alignItems: 'flex-start' },
  chat: { gap: space.m },
  you: { alignSelf: 'flex-end', maxWidth: '88%', gap: 4 },
  ai: { alignSelf: 'flex-start', maxWidth: '88%', gap: 4 },
  bubble: { padding: space.m, borderRadius: 20 },
  youBubble: { borderBottomRightRadius: 6 },
  aiBubble: { borderBottomLeftRadius: 6 },
  sample: { borderRadius: radius.m, padding: space.m + 2, gap: 6 },
  stepRow: { flexDirection: 'row', gap: space.m - 2, alignItems: 'flex-start' },
  number: { minWidth: 32, minHeight: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  tag: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingHorizontal: space.m, paddingVertical: space.xs },
  options: { gap: space.m - 2 },
  // The thick bottom edge makes an answer look like something to press.
  option: { minHeight: 68, borderRadius: radius.m, borderWidth: 2, borderBottomWidth: 6, padding: space.m, flexDirection: 'row', alignItems: 'center', gap: space.m - 4 },
  // The margin and the smaller minimum height keep the total the same, so nothing below moves.
  pressed: { borderBottomWidth: 2, marginTop: 4, minHeight: 64 },
  settled: { borderBottomWidth: 2, marginTop: 4, minHeight: 64 },
  mark: { width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  circle: { width: 26, height: 26, borderRadius: 13, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 13, height: 13, borderRadius: 6.5 },
  feedback: { gap: space.s },
});
