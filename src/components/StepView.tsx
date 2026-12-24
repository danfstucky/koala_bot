import { Pressable, StyleSheet, View } from 'react-native';

import { announce } from '@/components/announce';
import { Icon } from '@/components/Icon';
import { Koala } from '@/components/Koala';
import { PromptBox, Rich, tap, ToolPicker, Txt } from '@/components/ui';
import { plain } from '@/content';
import { FACTS_CHECKED, type Pose, type Step } from '@/content/types';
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
  /** The chosen quiz option, if any. */
  picked: number | undefined;
  onPick: (option: number) => void;
};

export function StepView({ step, back, picked, onPick }: Props) {
  const { colors, tool, update } = useSettings();
  const card = { backgroundColor: colors.surface };

  switch (step.kind) {
    case 'read':
      return (
        <View style={styles.stack}>
          {step.pose ? <PoseScene pose={step.pose} back={back} /> : null}
          <Txt size="title">{step.title}</Txt>
          {step.body.map((p) => (
            <Rich key={p}>{p}</Rich>
          ))}
        </View>
      );

    case 'list':
      return (
        <View style={styles.stack}>
          <Txt size="title">{step.title}</Txt>
          {step.intro ? <Rich>{step.intro}</Rich> : null}
          <View style={[styles.card, card]}>
            {step.items.map((item, i) => (
              <View key={item.head} style={[styles.item, i > 0 && { borderTopWidth: 1, borderTopColor: colors.line }]}>
                <Txt bold>{item.head}</Txt>
                <Rich color="inkSoft">{item.text}</Rich>
              </View>
            ))}
          </View>
        </View>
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
          <View style={[styles.card, card, styles.steps]}>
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
        <View style={styles.stack}>
          <Txt size="title">{step.title}</Txt>
          <Rich>{step.intro}</Rich>
          <PromptBox prompt={step.prompt} />
        </View>
      );

    case 'quiz': {
      const answered = picked !== undefined;
      const right = picked === step.answer;
      return (
        <View style={styles.stack}>
          <Txt size="small" bold color="inkSoft">
            Quick check
          </Txt>
          <Txt size="title">{step.question}</Txt>
          <View style={styles.options}>
            {step.options.map((option, i) => {
              const isAnswer = answered && i === step.answer;
              const isMiss = answered && i === picked && !right;
              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityLabel={isAnswer ? `${option}. Correct answer.` : isMiss ? `${option}. Your answer.` : option}
                  // Not `disabled`: browsers drop keyboard focus from a button that becomes disabled.
                  accessibilityState={{ disabled: answered }}
                  onPress={() => {
                    if (answered) return;
                    tap();
                    onPick(i);
                    const verdict = i === step.answer ? 'That’s right.' : `Not quite. The answer is: ${step.options[step.answer]}.`;
                    announce(`${verdict} ${plain(step.why)}`);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    { backgroundColor: colors.surface, borderColor: colors.line },
                    isAnswer && { backgroundColor: colors.goodSoft, borderColor: colors.good },
                    isMiss && { backgroundColor: colors.blossomSoft, borderColor: colors.blossom },
                    pressed && !answered && { borderColor: colors.primary },
                  ]}>
                  <Txt style={styles.flex}>{option}</Txt>
                  {isAnswer ? <Icon name="check" color={colors.good} /> : null}
                  {isMiss ? <Icon name="close" color={colors.blossom} /> : null}
                </Pressable>
              );
            })}
          </View>
          {answered ? (
            <View style={styles.feedback}>
              <Txt size="heading">{right ? 'That’s right.' : 'Not quite.'}</Txt>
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
  card: { borderRadius: radius.m, paddingHorizontal: space.m + 2 },
  item: { paddingVertical: space.m, gap: 2 },
  chat: { gap: space.m },
  you: { alignSelf: 'flex-end', maxWidth: '88%', gap: 4 },
  ai: { alignSelf: 'flex-start', maxWidth: '88%', gap: 4 },
  bubble: { padding: space.m, borderRadius: 20 },
  youBubble: { borderBottomRightRadius: 6 },
  aiBubble: { borderBottomLeftRadius: 6 },
  sample: { borderRadius: radius.m, padding: space.m + 2, gap: 6 },
  steps: { paddingVertical: space.m + 2, gap: space.m },
  stepRow: { flexDirection: 'row', gap: space.m - 2, alignItems: 'flex-start' },
  number: { minWidth: 32, minHeight: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  options: { gap: space.m - 4 },
  option: { minHeight: 64, borderRadius: radius.m, borderWidth: 2, padding: space.m, flexDirection: 'row', alignItems: 'center', gap: space.s },
  feedback: { gap: space.s },
});
