import type { TopicId } from './topic';

export type Difficulty = 'fundamental' | 'intermediate' | 'interview';

export type QuestionType =
  | 'flashcard'
  | 'coding'
  | 'sql'
  | 'multiple-choice'
  | 'concept-explanation';

interface BaseQuestion {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  tags: string[];
}

export interface FlashcardQuestion extends BaseQuestion {
  type: 'flashcard';
  front: string;
  back: string;
}

export interface CodingQuestion extends BaseQuestion {
  type: 'coding';
  title: string;
  prompt: string;
  starterCode: string;
  solution: string;
  testCases: string;
}

export interface SqlQuestion extends BaseQuestion {
  type: 'sql';
  title: string;
  prompt: string;
  setupSql: string;
  solutionQuery: string;
  expectedColumns: string[];
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  question: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
}

export interface ConceptExplanationQuestion extends BaseQuestion {
  type: 'concept-explanation';
  question: string;
  referenceAnswer: string;
  keyPoints: string[];
}

export type Question =
  | FlashcardQuestion
  | CodingQuestion
  | SqlQuestion
  | MultipleChoiceQuestion
  | ConceptExplanationQuestion;
