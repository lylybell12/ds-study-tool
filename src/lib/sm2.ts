import type { QualityRating, SM2State } from '../types';

export function createInitialSM2State(): SM2State {
  return {
    repetitions: 0,
    easinessFactor: 2.5,
    interval: 0,
    nextReviewDate: new Date().toISOString().split('T')[0],
    lastReviewDate: null,
  };
}

export function calculateSM2(state: SM2State, quality: QualityRating): SM2State {
  const today = new Date().toISOString().split('T')[0];

  let { repetitions, easinessFactor, interval } = state;

  // Update easiness factor
  easinessFactor = Math.max(
    1.3,
    easinessFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  if (quality < 3) {
    // Failed: reset
    repetitions = 0;
    interval = 0;
  } else {
    // Passed
    repetitions += 1;
    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(interval * easinessFactor);
    }
  }

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);
  const nextReviewDate = nextDate.toISOString().split('T')[0];

  return {
    repetitions,
    easinessFactor,
    interval,
    nextReviewDate,
    lastReviewDate: today,
  };
}

export function isDue(state: SM2State): boolean {
  const today = new Date().toISOString().split('T')[0];
  return state.nextReviewDate <= today;
}

export function isMastered(state: SM2State): boolean {
  return state.repetitions >= 3 && state.easinessFactor >= 2.0;
}

export function isLearning(state: SM2State): boolean {
  return state.repetitions > 0 && !isMastered(state);
}
