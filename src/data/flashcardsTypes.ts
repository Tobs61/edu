import { StageYear } from './types';

export interface Flashcard {
  id: string;
  moduleId: string;
  moduleTitle: string;
  year: StageYear;
  topic: string;
  front: string;
  back: string;
  hint?: string;
}

export interface SubjectFlashcards {
  subjectId: string;
  subjectName: string;
  cards: Flashcard[];
}
