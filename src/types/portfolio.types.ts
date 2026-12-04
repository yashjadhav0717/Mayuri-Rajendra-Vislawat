export type NavSectionId =
  | 'about'
  | 'impact'
  | 'experience'
  | 'competencies'
  | 'education'
  | 'contact';

export interface ContactChannel {
  id: 'phone' | 'email' | 'location';
  label: string;
  value: string;
  helperText: string;
  href?: string;
}

export interface ProfileData {
  fullName: string;
  monogram: string;
  availabilityBadge: string;
  title: string;
  subtitle: string;
  executiveSummary: string;
  aboutNarrative: string[];
  currentOrganization: string;
  currentTenureBadge: string;
  regulatoryMastery: string[];
  languages: {
    name: string;
    proficiency: string;
  }[];
  technicalStack: {
    name: string;
    category: string;
  }[];
  contacts: ContactChannel[];
}

export interface KpiMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  accent: 'amber' | 'emerald' | 'navy';
  icon: 'briefcase' | 'award' | 'shield' | 'barChart';
}

export type CompetencyCategory =
  | 'All'
  | 'Regulatory & NBFC Ops'
  | 'Leadership & MIS'
  | 'Soft Skills';

export interface CompetencyItem {
  id: string;
  name: string;
  category: Exclude<CompetencyCategory, 'All'>;
  kind: 'Core Competency' | 'Soft Skill';
  description: string;
}

export interface NestedRole {
  id: string;
  tabLabel: string;
  roleTitle: string;
  transitionNote: string;
  highlights: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  sector: string;
  roleTitle: string;
  tenure: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  nestedRoles?: NestedRole[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  shortCode: string;
  institution: string;
  boardOrUniversity: string;
  focus: string;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'trophy' | 'tv' | 'music';
}
