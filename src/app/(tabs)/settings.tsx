import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { announce } from '@/components/announce';
import { Page } from '@/components/Page';
import { Button, Segments, ToolPicker, Txt } from '@/components/ui';
import { FACTS_CHECKED } from '@/content/types';
import { TEXT_SIZES, useProgress, useSettings } from '@/state/store';
import { space } from '@/theme';

const CONFIRM = 'Clear every finished lesson, your quiz result and your koala’s outfit? You can’t undo this.';

export default function Settings() {
  const { appearance, textSize, tool, update } = useSettings();
  const { answers, done, finalQuiz, place, resetProgress } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const hasProgress = finalQuiz.run !== null || finalQuiz.passed !== null || [done, place, answers].some((r) => Object.keys(r).length > 0);

  return (
    <Page title="Settings">
      <View style={styles.group}>
        <Txt size="heading">Text size</Txt>
        <Segments label="Text size" options={TEXT_SIZES} value={textSize} onChange={(v) => update({ textSize: v })} />
      </View>

      <View style={styles.group}>
        <Txt size="heading">Your assistant</Txt>
        <Txt color="inkSoft">Lessons show steps for this one first.</Txt>
        <ToolPicker value={tool} onChange={(t) => update({ tool: t })} />
      </View>

      <View style={styles.group}>
        <Txt size="heading">Appearance</Txt>
        <Segments
          label="Appearance"
          options={[
            { value: 'system', label: 'Match phone' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          value={appearance}
          onChange={(v) => update({ appearance: v })}
        />
      </View>

      <View style={styles.group}>
        <Txt size="heading">Your progress</Txt>
        <Txt color="inkSoft">Saved on this device only. You don’t need an account, and we don’t track you.</Txt>
        {confirming ? (
          <>
            <Txt>{CONFIRM}</Txt>
            <Button
              label="Yes, clear my progress"
              onPress={() => {
                resetProgress();
                setConfirming(false);
                announce('Progress cleared.');
              }}
            />
            <Button kind="quiet" label="Keep my progress" onPress={() => setConfirming(false)} />
          </>
        ) : (
          <Button
            kind="quiet"
            label={hasProgress ? 'Clear my progress' : 'No progress to clear yet'}
            disabled={!hasProgress}
            onPress={() => {
              setConfirming(true);
              announce(CONFIRM);
            }}
          />
        )}
      </View>

      <View style={styles.group}>
        <Txt size="heading">About Koalafied AI</Txt>
        <Txt color="inkSoft">
          Koalafied AI is independent. It is not made or endorsed by Anthropic, Google, Microsoft or OpenAI. Claude, Copilot, Gemini, ChatGPT and other product names belong to their owners.
        </Txt>
        <Txt color="inkSoft">Product steps were last checked in {FACTS_CHECKED}. Lessons are for general learning, not medical, legal or financial advice.</Txt>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({ group: { gap: space.m - 4 } });
