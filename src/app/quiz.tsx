import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { LessonRow } from '@/components/LessonRow';
import { announceResult, Player, useDoubleTapGuard } from '@/components/Player';
import { PoseScene, StepView } from '@/components/StepView';
import { Button, IconButton, tap, Txt } from '@/components/ui';
import { useLeave } from '@/components/useLeave';
import { allLessons, modules } from '@/content';
import { findQuestion, isFinished, isMidway, isPass, PASS_MARK, passMark, QUIZ_LENGTH, quizPlace, scoreOf, type QuizRun } from '@/content/finalQuiz';
import { useProgress, useSettings } from '@/state/store';
import { MAX_WIDTH, space } from '@/theme';

const BACK = modules[1].color;

/** The optional quiz on the whole course. */
export default function QuizScreen() {
  const { finalQuiz, startFinalQuiz } = useProgress();
  const { run } = finalQuiz;
  const midway = run !== null && isMidway(run);
  const [playing, setPlaying] = useState(false);
  // Whether the quiz had already been passed when this run began, which changes what the results say.
  const [passedBefore, setPassedBefore] = useState(finalQuiz.passed !== null);

  const start = () => {
    tap();
    setPassedBefore(finalQuiz.passed !== null);
    if (!midway) startFinalQuiz();
    setPlaying(true);
  };

  const showResults = () => {
    tap();
    setPlaying(true);
  };

  // The key gives each run fresh state. A finished run opens on its results.
  return playing && run ? (
    <Play key={run.ids.join()} run={run} passedBefore={passedBefore} onAgain={start} />
  ) : (
    <Intro
      midway={midway ? quizPlace(run) : 0}
      passed={finalQuiz.passed !== null}
      onStart={start}
      onResults={run && isFinished(run) ? showResults : undefined}
    />
  );
}

type IntroProps = {
  /** How many questions of a run in progress are answered. */
  midway: number;
  passed: boolean;
  onStart: () => void;
  /** Opens the last run's results, if it was finished. */
  onResults?: () => void;
};

function Intro({ midway, passed, onStart, onResults }: IntroProps) {
  const { colors } = useSettings();
  const leave = useLeave();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <IconButton name="close" label="Close quiz" onPress={leave} />
      </View>
      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
        <View style={styles.stack}>
          <PoseScene pose="clipboard" back={BACK} size={200} />
          <Txt size="hero">Final quiz</Txt>
          <Txt>
            {QUIZ_LENGTH} questions from the whole course. Get {PASS_MARK} right to pass.
          </Txt>
          <Txt>
            {passed
              ? 'You’ve already passed, so your tree and your koala’s outfit are yours to keep, however this one goes.'
              : 'If you pass, the tree lights up and you can change your koala’s color and give it a hat.'}
          </Txt>
          <Txt color="inkSoft">It’s optional and doesn’t count toward your lessons. You can stop part-way, and try as often as you like with different questions.</Txt>
        </View>
      </ScrollView>
      <View style={[styles.footer, { borderTopColor: colors.line }]}>
        <View style={styles.footerStack}>
          <Button label={midway ? `Continue from question ${midway + 1}` : 'Start the quiz'} onPress={onStart} />
          {onResults ? <Button kind="quiet" label="See your last results" onPress={onResults} /> : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

function Play({ run, passedBefore, onAgain }: { run: QuizRun; passedBefore: boolean; onAgain: () => void }) {
  const { markFinalQuiz } = useProgress();
  const router = useRouter();
  const leave = useLeave();
  const total = run.ids.length;
  const [index, setIndex] = useState(() => quizPlace(run));
  const [selected, setSelected] = useState<number>();
  const [checked, setChecked] = useState(false);
  const question = index < total ? findQuestion(run.ids[index]) : undefined;
  const guard = useDoubleTapGuard(question === undefined);
  const passed = isPass(run);
  const heading = question ? question.question : `${passed ? 'You passed!' : 'Not this time.'} You got ${scoreOf(run)} of ${total}.`;

  const check = () => {
    if (!question || selected === undefined) return;
    tap();
    guard.checked();
    const right = selected === question.answer;
    setChecked(true);
    markFinalQuiz(question.id, right);
    announceResult(question, right);
  };

  const next = guard.guarded(() => {
    tap();
    setSelected(undefined);
    setChecked(false);
    setIndex(index + 1);
  });

  return (
    <Player
      name="Quiz"
      unit="Question"
      index={index}
      total={total}
      heading={heading}
      asking={question !== undefined}
      onClose={leave}
      footer={
        question ? (
          <Button
            label={checked ? (index === total - 1 ? 'See your score' : 'Continue') : selected === undefined ? 'Pick an answer' : 'Check answer'}
            disabled={!checked && selected === undefined}
            onPress={checked ? next : check}
          />
        ) : (
          <ResultButtons passed={passed} onAgain={guard.guarded(onAgain)} onLeave={guard.guarded(leave)} onDressUp={guard.guarded(() => router.replace('/dress-up'))} />
        )
      }>
      {question ? (
        <StepView
          step={{ kind: 'quiz', question: question.question, options: question.options, answer: question.answer, why: question.why }}
          back={BACK}
          room={undefined}
          picked={selected}
          answered={checked}
          onPick={setSelected}
        />
      ) : (
        <Results run={run} passedBefore={passedBefore} />
      )}
    </Player>
  );
}

function ResultButtons({ passed, onAgain, onLeave, onDressUp }: { passed: boolean; onAgain: () => void; onLeave: () => void; onDressUp: () => void }) {
  return (
    <>
      {passed ? (
        <Button label="Dress up your koala" onPress={onDressUp} />
      ) : (
        <Button label="Try again with new questions" onPress={onAgain} />
      )}
      <Button kind="quiet" label="That’s enough for now" onPress={onLeave} />
    </>
  );
}

function Results({ run, passedBefore }: { run: QuizRun; passedBefore: boolean }) {
  const { colors } = useSettings();
  const total = run.ids.length;
  const passed = isPass(run);
  const missed = new Set(run.ids.filter((id) => run.marks[id] === 'wrong').map((id) => findQuestion(id)?.lesson));
  const review = allLessons.filter((l) => missed.has(l.lesson.id));
  return (
    <View style={styles.stack}>
      <PoseScene pose={passed ? 'cheer' : 'mug'} back={BACK} size={220} />
      <Txt size="hero">{passed ? 'You passed!' : 'Not this time'}</Txt>
      <Txt>
        You got {scoreOf(run)} of {total}.{passed ? '' : ` You need ${passMark(total)} to pass, and you can try as often as you like.`}
      </Txt>
      {passed && !passedBefore ? (
        <View style={styles.award}>
          <Icon name="star" color={colors.primary} />
          <Txt style={styles.flex}>Your koala earned a graduation cap, and there are lights and stars on your tree. Now you can change its color and hat too.</Txt>
        </View>
      ) : null}
      {!passed && passedBefore ? <Txt>You’ve passed before, so your tree and your koala’s outfit stay as they are.</Txt> : null}
      {review.length ? (
        <View style={styles.review}>
          <Txt size="heading">{review.length === 1 ? 'A lesson worth another look' : 'Lessons worth another look'}</Txt>
          {review.map(({ lesson, module }) => (
            <LessonRow key={lesson.id} lesson={lesson} module={module} showModule />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  stack: { gap: space.m },
  header: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: space.m, paddingHorizontal: space.m, paddingVertical: space.s },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space.m + 4, paddingTop: space.m, paddingBottom: space.xl },
  footer: { borderTopWidth: 1, paddingHorizontal: space.m + 4, paddingVertical: space.m - 4 },
  footerStack: { gap: space.s, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  award: { flexDirection: 'row', gap: space.s + 2, alignItems: 'flex-start' },
  review: { gap: space.m - 4, marginTop: space.s },
});
