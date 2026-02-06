export type QualityRating = 1 | 3 | 4 | 5;

export interface SM2State {
  repetitions: number;
  easinessFactor: number;
  interval: number;
  nextReviewDate: string; // ISO date string
  lastReviewDate: string | null;
}

export interface ReviewAction {
  questionId: string;
  quality: QualityRating;
  timestamp: string;
}

export const QUALITY_LABELS: Record<QualityRating, string> = {
  1: 'Again',
  3: 'Hard',
  4: 'Good',
  5: 'Easy',
};
