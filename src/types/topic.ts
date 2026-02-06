export type TopicId =
  | 'python-fundamentals'
  | 'sql-queries'
  | 'statistics'
  | 'ml-algorithms'
  | 'dsa';

export interface Topic {
  id: TopicId;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const TOPICS: Record<TopicId, Topic> = {
  'python-fundamentals': {
    id: 'python-fundamentals',
    name: 'Python Fundamentals',
    description: 'Core Python concepts, data structures, and idioms',
    icon: '🐍',
    color: '#3776ab',
  },
  'sql-queries': {
    id: 'sql-queries',
    name: 'SQL Queries',
    description: 'SQL syntax, joins, aggregations, window functions',
    icon: '🗄️',
    color: '#e48900',
  },
  statistics: {
    id: 'statistics',
    name: 'Statistics',
    description: 'Probability, distributions, hypothesis testing, Bayesian thinking',
    icon: '📊',
    color: '#2ecc71',
  },
  'ml-algorithms': {
    id: 'ml-algorithms',
    name: 'ML Algorithms',
    description: 'Supervised/unsupervised learning, model evaluation, feature engineering',
    icon: '🤖',
    color: '#9b59b6',
  },
  dsa: {
    id: 'dsa',
    name: 'DSA',
    description: 'Data structures, algorithms, and coding patterns',
    icon: '🧮',
    color: '#e74c3c',
  },
};
