import type { Question } from '../types';
import { pythonFlashcards } from './python-fundamentals';

export const allQuestions: Question[] = [
  ...pythonFlashcards,
];

export function getQuestionsByTopic(topic: string): Question[] {
  return allQuestions.filter((q) => q.topic === topic);
}
