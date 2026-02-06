import { useState, useEffect } from 'react';
import type { FlashcardQuestion } from '../../types';
import styles from './Flashcard.module.css';

interface FlashcardProps {
  question: FlashcardQuestion;
  onFlip?: (isFlipped: boolean) => void;
}

export function Flashcard({ question, onFlip }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFlipped(false);
  }, [question.id]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        setFlipped((f) => {
          const next = !f;
          onFlip?.(next);
          return next;
        });
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onFlip]);

  const handleClick = () => {
    setFlipped((f) => {
      const next = !f;
      onFlip?.(next);
      return next;
    });
  };

  return (
    <div className={styles.container}>
      <div
        className={`${styles.card} ${flipped ? styles.cardFlipped : ''}`}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label={flipped ? 'Show question' : 'Show answer'}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleClick();
        }}
      >
        <div className={`${styles.face} ${styles.front}`}>
          <span className={`${styles.difficulty} ${styles[question.difficulty]}`}>
            {question.difficulty}
          </span>
          <span className={styles.label}>Question</span>
          <p className={`${styles.content} ${styles.frontContent}`}>
            {question.front}
          </p>
          <p className={styles.hint}>Click or press Space to reveal answer</p>
        </div>

        <div className={`${styles.face} ${styles.back}`}>
          <span className={`${styles.difficulty} ${styles[question.difficulty]}`}>
            {question.difficulty}
          </span>
          <span className={styles.label}>Answer</span>
          <p className={styles.content}>{question.back}</p>
          <div className={styles.tags}>
            {question.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
