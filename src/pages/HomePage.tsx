import { Link } from 'react-router-dom';
import { TOPICS } from '../types/topic';
import { useProgress } from '../lib/ProgressContext';
import { getDueCount } from '../lib/scheduler';
import { allQuestions } from '../data';
import styles from './HomePage.module.css';

export function HomePage() {
  const { progress } = useProgress();
  const totalDue = getDueCount(allQuestions, progress);

  return (
    <div className={styles.container}>
      <p className={styles.greeting}>DS Interview Prep</p>
      <h1 className={styles.title}>Today's Study</h1>

      <div className={styles.dueCard}>
        <div className={styles.dueCount}>{totalDue}</div>
        <div className={styles.dueLabel}>
          {totalDue === 1 ? 'card' : 'cards'} ready to review
        </div>
        <Link
          to="/practice"
          className={styles.startButton}
          aria-disabled={totalDue === 0}
        >
          {totalDue > 0 ? 'Start Session' : 'All Caught Up!'}
        </Link>
      </div>

      <h2 className={styles.sectionTitle}>Topics</h2>
      <div className={styles.topicGrid}>
        {Object.values(TOPICS).map((topic) => {
          const due = getDueCount(allQuestions, progress, topic.id);
          const topicQuestions = allQuestions.filter(
            (q) => q.topic === topic.id
          );
          const reviewed = topicQuestions.filter(
            (q) => progress.cards[q.id]
          ).length;

          return (
            <Link
              key={topic.id}
              to={`/topic/${topic.id}`}
              className={styles.topicCard}
            >
              <div className={styles.topicIcon}>{topic.icon}</div>
              <div className={styles.topicName}>{topic.name}</div>
              <div className={styles.topicDue}>
                {due} due &middot; {reviewed}/{topicQuestions.length} seen
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
