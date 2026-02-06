import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Question, QualityRating } from '../../types';
import { useProgress } from '../../lib/ProgressContext';
import { Flashcard } from './Flashcard';
import { SelfRatingButtons } from './SelfRatingButtons';
import styles from './PracticeSession.module.css';

interface PracticeSessionProps {
  cards: Question[];
}

interface SessionStats {
  reviewed: number;
  again: number;
  hard: number;
  good: number;
  easy: number;
}

export function PracticeSession({ cards }: PracticeSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [stats, setStats] = useState<SessionStats>({
    reviewed: 0,
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  });
  const { reviewCard } = useProgress();
  const navigate = useNavigate();

  const isComplete = currentIndex >= cards.length;
  const currentCard = cards[currentIndex];

  const handleRate = useCallback(
    (quality: QualityRating) => {
      if (!currentCard) return;
      reviewCard(currentCard.id, quality);
      setStats((prev) => ({
        ...prev,
        reviewed: prev.reviewed + 1,
        ...(quality === 1 && { again: prev.again + 1 }),
        ...(quality === 3 && { hard: prev.hard + 1 }),
        ...(quality === 4 && { good: prev.good + 1 }),
        ...(quality === 5 && { easy: prev.easy + 1 }),
      }));
      setIsFlipped(false);
      setCurrentIndex((i) => i + 1);
    },
    [currentCard, reviewCard]
  );

  if (cards.length === 0) {
    return (
      <div className={styles.complete}>
        <h2 className={styles.completeTitle}>No cards due!</h2>
        <p>You're all caught up. Come back later for more review.</p>
        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    const accuracy =
      stats.reviewed > 0
        ? Math.round(((stats.good + stats.easy) / stats.reviewed) * 100)
        : 0;

    return (
      <div className={styles.complete}>
        <h2 className={styles.completeTitle}>Session Complete!</h2>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statValue}>{stats.reviewed}</div>
            <div className={styles.statLabel}>Reviewed</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>{accuracy}%</div>
            <div className={styles.statLabel}>Accuracy</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>{stats.easy}</div>
            <div className={styles.statLabel}>Easy</div>
          </div>
        </div>
        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={() => navigate('/')}>
            Done
          </button>
          <button
            className={styles.secondaryButton}
            onClick={() => {
              setCurrentIndex(0);
              setIsFlipped(false);
              setStats({ reviewed: 0, again: 0, hard: 0, good: 0, easy: 0 });
            }}
          >
            Review Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.progress}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${(currentIndex / cards.length) * 100}%` }}
          />
        </div>
        <span className={styles.progressText}>
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      {currentCard.type === 'flashcard' && (
        <Flashcard
          question={currentCard}
          onFlip={(flipped) => setIsFlipped(flipped)}
        />
      )}

      <SelfRatingButtons visible={isFlipped} onRate={handleRate} />
    </div>
  );
}
