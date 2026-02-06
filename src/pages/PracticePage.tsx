import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { TopicId } from '../types/topic';
import { useProgress } from '../lib/ProgressContext';
import { getSessionCards } from '../lib/scheduler';
import { allQuestions } from '../data';
import { PracticeSession } from '../components/practice/PracticeSession';

export function PracticePage() {
  const { progress } = useProgress();
  const [searchParams] = useSearchParams();
  const topic = searchParams.get('topic') as TopicId | null;

  const cards = useMemo(
    () =>
      getSessionCards(allQuestions, progress, {
        topic: topic ?? undefined,
      }),
    // Only compute session cards once on mount, not on every progress update
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [topic]
  );

  return <PracticeSession cards={cards} />;
}
