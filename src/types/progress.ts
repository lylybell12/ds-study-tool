import type { SM2State } from './spaced-repetition';
import type { TopicId } from './topic';

export interface CardProgress {
  questionId: string;
  sm2: SM2State;
  reviewCount: number;
  correctCount: number;
}

export interface DayStats {
  date: string; // YYYY-MM-DD
  cardsReviewed: number;
  newCardsStudied: number;
}

export interface StudyProgress {
  schemaVersion: number;
  cards: Record<string, CardProgress>;
  dailyStats: Record<string, DayStats>;
  startDate: string;
  lastStudyDate: string | null;
}

export interface TopicStats {
  topicId: TopicId;
  totalCards: number;
  masteredCards: number;
  learningCards: number;
  newCards: number;
  dueCards: number;
  averageEasiness: number;
}
