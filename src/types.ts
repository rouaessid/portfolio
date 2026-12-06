export type DomainId = 'ai' | 'data' | 'software' | 'bigdata' | 'security';

export interface Domain {
  id: DomainId;
  number: string;
  name: string;
  short: string;
  description: string;
  accent: string;
  primary?: boolean;
  /** What case studies in this domain put forward. */
  focus: string[];
}

export interface ArchStage {
  label: string;
  detail?: string;
}

export interface CaseChallenge {
  challenge: string;
  solution: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  domain: DomainId;
  featured?: boolean;
  featuredOrder?: number;
  context?: string;
  summary: string;
  /** Leave empty until confirmed; the page shows an editable placeholder. */
  technologies: string[];
  keyAspects: string[];
  dataset?: string;
  problem?: string;
  objectives?: string[];
  approach?: string[];
  architecture?: { stages: ArchStage[]; draft?: boolean };
  contributions?: string[];
  challenges?: CaseChallenge[];
  screenshots?: Screenshot[];
  links?: { github?: string; demo?: string };
}

export interface ExperienceItem {
  id: string;
  org: string;
  role: string;
  period: string;
  project: string;
  projectSlug: string;
  focus: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  location?: string;
  distinction?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}
