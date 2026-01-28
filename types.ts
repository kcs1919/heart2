export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number; // 0=A, 1=B, 2=C, 3=D
}

export enum QuizState {
  INTRO = 'INTRO',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED'
}

export interface UserAnswer {
  questionId: number;
  selectedOptionIndex: number;
  isCorrect: boolean;
}