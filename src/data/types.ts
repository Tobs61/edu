export type StageYear = 'Year 11' | 'Year 12';

export interface SubPointItem {
  text: string;
  subPoints?: string[];
}

export type SubPoint = string | SubPointItem;

export interface DotPointItem {
  text: string;
  subHeading?: string;
  subPoints?: SubPoint[];
}

export type DotPoint = string | DotPointItem;

export interface SyllabusSection {
  heading: string;
  inquiryQuestion?: string;
  leadIn?: string;
  dotPoints: DotPoint[];
}

export interface SyllabusModule {
  id: string;
  code: string;
  title: string;
  year: StageYear;
  hours: string;
  summary: string;
  syllabusSections: SyllabusSection[];
  formulas?: string[];
}

export interface SubjectNode {
  id: string;
  name: string;
  code: string;
  units: string;
  accentHex: string;
  overview: string;
  examFormat: string;
  modules: SyllabusModule[];
}
