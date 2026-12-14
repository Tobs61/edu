export * from './types';

import { SubjectNode } from './types';
import { MATH_ADVANCED } from './subjects/mathAdvanced';
import { PHYSICS } from './subjects/physics';
import { ENTERPRISE_COMPUTING } from './subjects/enterpriseComputing';
import { ENGLISH_STANDARD } from './subjects/englishStandard';
import { LEGAL_STUDIES } from './subjects/legalStudies';
import { BUSINESS_STUDIES } from './subjects/businessStudies';

export const SUBJECTS: SubjectNode[] = [
  MATH_ADVANCED,
  PHYSICS,
  ENTERPRISE_COMPUTING,
  ENGLISH_STANDARD,
  LEGAL_STUDIES,
  BUSINESS_STUDIES,
];
