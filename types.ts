
export type QuestionType = 'multiple-choice-single' | 'multiple-choice-multi' | 'fill-in-the-blank';

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[];
  correctAnswer?: string | string[]; 
}

export interface Passage {
  title: string;
  content: string;
  imageUrl: string;
}

export interface TestSection {
  id: number;
  title: string;
  passage: Passage;
  questions: Question[];
  password_ar: string;
}

export type AppState = 'LOGIN' | 'INSTRUCTIONS' | 'SECTION_1_PASSWORD' | 'SECTION_1_TEST' | 'BREAK' | 'SECTION_2_PASSWORD' | 'SECTION_2_TEST' | 'COMPLETE';

export interface Answer {
  questionId: number;
  value: string | string[];
}
