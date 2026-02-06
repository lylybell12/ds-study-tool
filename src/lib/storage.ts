import type { StudyProgress, CardProgress } from '../types';
import { createInitialSM2State } from './sm2';

const STORAGE_KEY = 'ds-study-progress';
const CURRENT_SCHEMA_VERSION = 1;

function createEmptyProgress(): StudyProgress {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    cards: {},
    dailyStats: {},
    startDate: new Date().toISOString().split('T')[0],
    lastStudyDate: null,
  };
}

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();

    const parsed = JSON.parse(raw) as StudyProgress;

    if (parsed.schemaVersion !== CURRENT_SCHEMA_VERSION) {
      return migrateProgress(parsed);
    }

    return parsed;
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: StudyProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getCardProgress(
  progress: StudyProgress,
  questionId: string
): CardProgress {
  return (
    progress.cards[questionId] ?? {
      questionId,
      sm2: createInitialSM2State(),
      reviewCount: 0,
      correctCount: 0,
    }
  );
}

export function updateCardProgress(
  progress: StudyProgress,
  card: CardProgress
): StudyProgress {
  const today = new Date().toISOString().split('T')[0];
  const dayStats = progress.dailyStats[today] ?? {
    date: today,
    cardsReviewed: 0,
    newCardsStudied: 0,
  };

  const isNew = !progress.cards[card.questionId];

  return {
    ...progress,
    cards: {
      ...progress.cards,
      [card.questionId]: card,
    },
    dailyStats: {
      ...progress.dailyStats,
      [today]: {
        ...dayStats,
        cardsReviewed: dayStats.cardsReviewed + 1,
        newCardsStudied: dayStats.newCardsStudied + (isNew ? 1 : 0),
      },
    },
    lastStudyDate: today,
  };
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function exportProgress(): string {
  return localStorage.getItem(STORAGE_KEY) ?? JSON.stringify(createEmptyProgress());
}

export function importProgress(json: string): StudyProgress {
  const parsed = JSON.parse(json) as StudyProgress;
  saveProgress(parsed);
  return parsed;
}

function migrateProgress(old: StudyProgress): StudyProgress {
  // Future migrations go here
  return { ...old, schemaVersion: CURRENT_SCHEMA_VERSION };
}
