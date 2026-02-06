import { useEffect } from 'react';
import type { QualityRating } from '../../types';
import { QUALITY_LABELS } from '../../types/spaced-repetition';
import styles from './SelfRatingButtons.module.css';

interface SelfRatingButtonsProps {
  visible: boolean;
  onRate: (quality: QualityRating) => void;
}

const RATINGS: { quality: QualityRating; key: string; style: string }[] = [
  { quality: 1, key: '1', style: styles.again },
  { quality: 3, key: '2', style: styles.hard },
  { quality: 4, key: '3', style: styles.good },
  { quality: 5, key: '4', style: styles.easy },
];

export function SelfRatingButtons({ visible, onRate }: SelfRatingButtonsProps) {
  useEffect(() => {
    if (!visible) return;

    function handleKey(e: KeyboardEvent) {
      if (e.target !== document.body) return;
      const rating = RATINGS.find((r) => r.key === e.key);
      if (rating) {
        e.preventDefault();
        onRate(rating.quality);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visible, onRate]);

  return (
    <div className={`${styles.container} ${!visible ? styles.hidden : ''}`}>
      {RATINGS.map((r) => (
        <button
          key={r.quality}
          className={`${styles.button} ${r.style}`}
          onClick={() => onRate(r.quality)}
          disabled={!visible}
        >
          {QUALITY_LABELS[r.quality]}
          <span className={styles.shortcut}>{r.key}</span>
        </button>
      ))}
    </div>
  );
}
