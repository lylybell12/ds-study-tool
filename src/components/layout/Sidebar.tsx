import { NavLink } from 'react-router-dom';
import { TOPICS } from '../../types/topic';
import { useProgress } from '../../lib/ProgressContext';
import { getDueCount } from '../../lib/scheduler';
import { allQuestions } from '../../data';
import styles from './Sidebar.module.css';

export function Sidebar() {
  const { progress } = useProgress();

  const totalDue = getDueCount(allQuestions, progress);

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <span className={styles.sectionTitle}>Study</span>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
          }
        >
          <span className={styles.icon}>{'\u{1F3E0}'}</span>
          Home
          {totalDue > 0 && <span className={styles.badge}>{totalDue}</span>}
        </NavLink>
        <NavLink
          to="/practice"
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
          }
        >
          <span className={styles.icon}>{'\u{1F4DA}'}</span>
          Practice
        </NavLink>

        <span className={styles.sectionTitle}>Topics</span>
        {Object.values(TOPICS).map((topic) => {
          const due = getDueCount(allQuestions, progress, topic.id);
          return (
            <NavLink
              key={topic.id}
              to={`/topic/${topic.id}`}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              <span className={styles.icon}>{topic.icon}</span>
              {topic.name}
              {due > 0 && <span className={styles.badge}>{due}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
