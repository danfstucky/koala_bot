import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PoseScene } from '@/components/StepView';
import { Button, Segments, ToolPicker, Txt } from '@/components/ui';
import { modules } from '@/content';
import { TOOLS } from '@/content/types';
import { TEXT_SIZES, useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

export default function Welcome() {
  const { colors, tool, textSize, update } = useSettings();
  const { name, company } = TOOLS[tool];
  const [page, setPage] = useState<0 | 1>(0);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {page === 0 ? (
          <View style={styles.stack}>
            <PoseScene pose="wave" back={modules[0].color} size={260} />
            <Txt size="hero">Welcome to Koalafied AI</Txt>
            <Txt>I’ll show you how to use AI at home and at work, one small step at a time. The lessons are easy to follow and take about four minutes each.</Txt>
            <Txt>You don’t need any experience.</Txt>
          </View>
        ) : (
          <View style={styles.stack}>
            <Txt size="hero">Make it yours</Txt>
            <View style={styles.group}>
              <Txt size="heading">What size text is comfortable?</Txt>
              <Segments label="Text size" options={TEXT_SIZES} value={textSize} onChange={(v) => update({ textSize: v })} />
            </View>
            <View style={styles.group}>
              <Txt size="heading">Which assistant will you use?</Txt>
              <Txt color="inkSoft">Not sure? Pick any. You can change it whenever you like.</Txt>
              <ToolPicker value={tool} onChange={(t) => update({ tool: t })} />
              <Txt color="inkSoft">
                {name} is made by {company}.
              </Txt>
            </View>
          </View>
        )}
      </ScrollView>
      <View style={styles.footer}>
        {page === 0 ? (
          <Button label="Get started" onPress={() => setPage(1)} />
        ) : (
          <Button label="Start learning" onPress={() => update({ welcomed: true })} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: space.m + 4, flexGrow: 1, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  stack: { gap: space.m },
  group: { gap: space.m - 4, marginTop: space.m },
  footer: { padding: space.m + 4, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
});
