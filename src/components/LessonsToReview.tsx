import { StyleSheet, View } from 'react-native';

import { LessonRow } from '@/components/LessonRow';
import { Txt } from '@/components/ui';
import { allLessons } from '@/content';
import { findQuestion } from '@/content/finalQuiz';
import { space } from '@/theme';

/** Links to the lessons behind the questions a reader missed. */
export function LessonsToReview({ missed }: { missed: string[] }) {
  const ids = new Set(missed.map((id) => findQuestion(id)?.lesson));
  const lessons = allLessons.filter((l) => ids.has(l.lesson.id));
  if (!lessons.length) return null;
  return (
    <View style={styles.review}>
      <Txt size="heading">{lessons.length === 1 ? 'A lesson worth another look' : 'Lessons worth another look'}</Txt>
      {lessons.map(({ lesson, module }) => (
        <LessonRow key={lesson.id} lesson={lesson} module={module} showModule />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ review: { gap: space.m - 4, marginTop: space.s } });
