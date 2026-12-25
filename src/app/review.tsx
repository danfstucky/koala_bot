import { Redirect } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { LessonsToReview } from '@/components/LessonsToReview';
import { QuestionPlayer } from '@/components/QuestionPlayer';
import { PoseScene } from '@/components/StepView';
import { Button, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { modules } from '@/content';
import { dueReview } from '@/content/review';
import { useProgress } from '@/state/store';
import { space } from '@/theme';

const BACK = modules[1].color;

/** A few questions from lessons finished a while ago. */
export default function ReviewScreen() {
  const { done, markReview, reviews } = useProgress();
  const leave = useLeave();
  // Drawn once, because answering changes what's due.
  const [ids] = useState(() => dueReview(done, reviews, Date.now()));
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  if (!ids.length) return <Redirect href="/" />;

  const score = `You got ${ids.filter((id) => marks[id]).length} of ${ids.length}.`;
  return (
    <QuestionPlayer
      name="Review"
      ids={ids}
      back={BACK}
      onMark={(id, right) => {
        setMarks((m) => ({ ...m, [id]: right }));
        markReview(id, right);
      }}
      lastLabel="Finish"
      resultHeading={`Review done. ${score}`}
      resultButtons={(guarded) => <Button label="Back to lessons" onPress={guarded(leave)} />}>
      <View style={styles.stack}>
        <PoseScene pose="mug" back={BACK} size={220} />
        <Txt size="hero">Review done</Txt>
        <Txt>{score}</Txt>
        <LessonsToReview missed={ids.filter((id) => marks[id] === false)} />
      </View>
    </QuestionPlayer>
  );
}

const styles = StyleSheet.create({ stack: { gap: space.m } });
