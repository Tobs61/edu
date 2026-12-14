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

export interface NoteFlowStep {
  title: string;
  detail: string;
}

export interface NoteTimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface NoteAuthority {
  name: string;
  kind: 'Legislation' | 'Case' | 'Treaty' | 'Case Study' | 'Experiment';
  summary: string;
}

export interface NoteRecallItem {
  question: string;
  answer: string;
}

export type NoteWidgetType =
  | 'break-even'
  | 'financial-ratios'
  | 'court-hierarchy'
  | 'risk-matrix'
  | 'sql-sandbox'
  | 'expert-system'
  | 'projectile-motion'
  | 'snell-optics'
  | 'special-relativity'
  | 'trig-unit-circle'
  | 'calculus-curve'
  | 'normal-zscore'
  | 'essay-architect'
  | 'craft-modes';

export interface NoteSection {
  id: string;
  title: string;
  syllabusTag: string;
  summary: string;
  points: NotePoint[];
  flow?: {
    caption?: string;
    steps: NoteFlowStep[];
  };
  timeline?: {
    caption?: string;
    events: NoteTimelineEvent[];
  };
  authorities?: {
    caption?: string;
    items: NoteAuthority[];
  };
  widget?: NoteWidgetType;
  formulas?: string[];
  table?: NoteTable;
  keyTerms?: NoteKeyTerm[];
  recall?: NoteRecallItem[];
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
