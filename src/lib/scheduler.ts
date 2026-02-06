import type { Question, StudyProgress, CardProgress } from '../types';
import type { TopicId } from '../types/topic';
import { getCardProgress } from './storage';
import { isDue } from './sm2';

const MAX_NEW_CARDS_PER_DAY = 15;

export interface SessionConfig {
  topic?: TopicId;
  maxCards?: number;
}

export function getSessionCards(
  questions: Question[],
  progress: StudyProgress,
  config: SessionConfig = {}
): Question[] {
  const { topic, maxCards = 20 } = config;

  const filtered = topic
    ? questions.filter((q) => q.topic === topic)
    : questions;

  // Separate into due cards and new cards
  const dueCards: { question: Question; card: CardProgress }[] = [];
  const newCards: Question[] = [];

  for (const q of filtered) {
    const card = getCardProgress(progress, q.id);
    if (progress.cards[q.id]) {
      // Already seen — check if due
      if (isDue(card.sm2)) {
        dueCards.push({ question: q, card });
      }
    } else {
      newCards.push(q);
    }
  }

  // Sort due cards: most overdue first
  const today = new Date().toISOString().split('T')[0];
  dueCards.sort((a, b) => {
    const aDays = daysBetween(a.card.sm2.nextReviewDate, today);
    const bDays = daysBetween(b.card.sm2.nextReviewDate, today);
    return bDays - aDays;
  });

  // Figure out how many new cards we can add today
  const todayStats = progress.dailyStats[today];
  const newCardsStudiedToday = todayStats?.newCardsStudied ?? 0;
  const newCardSlots = Math.max(0, MAX_NEW_CARDS_PER_DAY - newCardsStudiedToday);

  // Build session: due cards first, then new cards
  const session: Question[] = dueCards.map((d) => d.question);
  const remainingSlots = maxCards - session.length;
  const newToAdd = Math.min(newCards.length, remainingSlots, newCardSlots);
  session.push(...newCards.slice(0, newToAdd));

  return session.slice(0, maxCards);
}

export function getDueCount(
  questions: Question[],
  progress: StudyProgress,
  topic?: TopicId
): number {
  const filtered = topic
    ? questions.filter((q) => q.topic === topic)
    : questions;

  return filtered.filter((q) => {
    const card = getCardProgress(progress, q.id);
    return progress.cards[q.id] ? isDue(card.sm2) : true;
  }).length;
}

function daysBetween(dateA: string, dateB: string): number {
  const a = new Date(dateA);
  const b = new Date(dateB);
  return Math.floor((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}
