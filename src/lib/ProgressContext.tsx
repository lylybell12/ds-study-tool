import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  type ReactNode,
} from 'react';
import type { StudyProgress, QualityRating } from '../types';
import { loadProgress, saveProgress, getCardProgress, updateCardProgress } from './storage';
import { calculateSM2 } from './sm2';

type ProgressAction =
  | { type: 'REVIEW_CARD'; questionId: string; quality: QualityRating }
  | { type: 'RESET' }
  | { type: 'IMPORT'; progress: StudyProgress };

function progressReducer(state: StudyProgress, action: ProgressAction): StudyProgress {
  switch (action.type) {
    case 'REVIEW_CARD': {
      const card = getCardProgress(state, action.questionId);
      const newSM2 = calculateSM2(card.sm2, action.quality);
      const updatedCard = {
        ...card,
        sm2: newSM2,
        reviewCount: card.reviewCount + 1,
        correctCount: card.correctCount + (action.quality >= 3 ? 1 : 0),
      };
      const newState = updateCardProgress(state, updatedCard);
      saveProgress(newState);
      return newState;
    }
    case 'RESET': {
      const fresh: StudyProgress = {
        schemaVersion: 1,
        cards: {},
        dailyStats: {},
        startDate: new Date().toISOString().split('T')[0],
        lastStudyDate: null,
      };
      saveProgress(fresh);
      return fresh;
    }
    case 'IMPORT': {
      saveProgress(action.progress);
      return action.progress;
    }
    default:
      return state;
  }
}

interface ProgressContextValue {
  progress: StudyProgress;
  reviewCard: (questionId: string, quality: QualityRating) => void;
  resetProgress: () => void;
  importProgress: (progress: StudyProgress) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, dispatch] = useReducer(progressReducer, null, loadProgress);

  const reviewCard = useCallback(
    (questionId: string, quality: QualityRating) => {
      dispatch({ type: 'REVIEW_CARD', questionId, quality });
    },
    []
  );

  const resetProgress = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const importProgressFn = useCallback((p: StudyProgress) => {
    dispatch({ type: 'IMPORT', progress: p });
  }, []);

  return (
    <ProgressContext.Provider
      value={{ progress, reviewCard, resetProgress, importProgress: importProgressFn }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
