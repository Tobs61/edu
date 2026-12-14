import { StageYear } from './types';

export interface NoteKeyTerm {
  term: string;
  definition: string;
}

export interface NoteTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface NotePoint {
  heading: string;
  explanation: string;
  bullets?: string[];
  example?: string;
}

export interface NoteSection {
  id: string;
  title: string;
  syllabusTag: string;
  summary: string;
  points: NotePoint[];
  formulas?: string[];
  table?: NoteTable;
  keyTerms?: NoteKeyTerm[];
}

export interface ModuleNotes {
  moduleId: string;
  code: string;
  title: string;
  year: StageYear;
  hours: string;
  overview: string;
  examFocus: string[];
  sections: NoteSection[];
}

export interface SubjectNotes {
  subjectId: string;
  subjectName: string;
  code: string;
  overview: string;
  modules: ModuleNotes[];
}
