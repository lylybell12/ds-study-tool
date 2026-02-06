import { useParams, Link } from 'react-router-dom';
import { TOPICS, type TopicId } from '../types/topic';
import { useProgress } from '../lib/ProgressContext';
import { getDueCount } from '../lib/scheduler';
import { getCardProgress } from '../lib/storage';
import { isMastered, isDue } from '../lib/sm2';
import { allQuestions } from '../data';
import styles from './TopicPage.module.css';

function getQuestionText(q: (typeof allQuestions)[number]): string {
  switch (q.type) {
    case 'flashcard':
      return q.front;
    case 'coding':
    case 'sql':
      return q.title;
    case 'multiple-choice':
    case 'concept-explanation':
      return q.question;
  }
}

export function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const { progress } = useProgress();

  const topic = TOPICS[topicId as TopicId];
  if (!topic) {
    return <p>Topic not found.</p>;
  }

  const questions = allQuestions.filter((q) => q.topic === topic.id);
  const dueCount = getDueCount(questions, progress, topic.id);
  const reviewed = questions.filter((q) => progress.cards[q.id]).length;
  const mastered = questions.filter((q) => {
    const card = getCardProgress(progress, q.id);
    return progress.cards[q.id] && isMastered(card.sm2);
  }).length;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.icon}>{topic.icon}</span>
        <div className={styles.info}>
          <h1 className={styles.title}>{topic.name}</h1>
          <p className={styles.description}>{topic.description}</p>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <div className={styles.statValue}>{dueCount}</div>
          <div className={styles.statLabel}>Due</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{reviewed}</div>
          <div className={styles.statLabel}>Seen</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{mastered}</div>
          <div className={styles.statLabel}>Mastered</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{questions.length}</div>
          <div className={styles.statLabel}>Total</div>
        </div>
      </div>

      {dueCount > 0 && (
        <Link
          to={`/practice?topic=${topic.id}`}
          className={styles.startButton}
        >
          Study {dueCount} Due Cards
        </Link>
      )}

      <div className={styles.questionList}>
        {questions.map((q) => {
          const card = getCardProgress(progress, q.id);
          const hasProgress = !!progress.cards[q.id];

          let statusText: string;
          let statusClass: string;
          if (!hasProgress) {
            statusText = 'New';
            statusClass = styles.statusNew;
          } else if (isMastered(card.sm2)) {
            statusText = 'Mastered';
            statusClass = styles.statusMastered;
          } else if (isDue(card.sm2)) {
            statusText = 'Due';
            statusClass = styles.statusDue;
          } else {
            statusText = `Next: ${card.sm2.nextReviewDate}`;
            statusClass = '';
          }

          return (
            <div key={q.id} className={styles.questionItem}>
              <span className={styles.questionType}>{q.type}</span>
              <span className={styles.questionText}>
                {getQuestionText(q)}
              </span>
              <span className={`${styles.questionStatus} ${statusClass}`}>
                {statusText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
