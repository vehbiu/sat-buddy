import { questions } from '@/server/db/schema';

export type Question = typeof questions.$inferSelect;

export type Answer = {
  questionId: string;
  selected: string;
  correct: boolean;
  timeSpent: number;
};
