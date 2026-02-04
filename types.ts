export type GameState = 'HOME' | 'QUIZ' | 'VAULT' | 'PRESENT' | 'FINAL_REVEAL';

export interface Question {
  question: string;
  options: string[];
  answer: string;
}
