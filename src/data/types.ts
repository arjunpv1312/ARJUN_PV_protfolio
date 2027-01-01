export type DocType = 'image' | 'pdf';

export type CredentialCategory =
  | 'all'
  | 'ai'
  | 'data'
  | 'internships'
  | 'competitions';

export type CredentialTier = 'verified' | 'course';

export interface ProofDocument {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CredentialCategory, 'all'>;
  tier: CredentialTier;
  type: DocType;
  src: string;
  credentialId?: string;
  summary: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  mode: string;
  summary: string;
  highlights: string[];
  stack: string;
  proofs: {
    label: string;
    title: string;
    issuer: string;
    date: string;
    type: DocType;
    src: string;
    credentialId?: string;
  }[];
}

export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'vision' | 'impact';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  award?: string;
  featured?: boolean;
  stack: string;
  problem: string;
  solution: string;
  impact: string;
  repoUrl?: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
}

export interface ProjectCaseDetail {
  role: string;
  architecture: string;
  highlights: string[];
}

export type SkillLevel = 'Advanced' | 'Intermediate' | 'Hands-On';

export interface ProficiencySkill {
  name: string;
  category: string;
  level: SkillLevel;
  percent: number;
  note: string;
}

export type TimelineKind = 'all' | 'experience' | 'milestone' | 'education';

export interface TimelineEvent {
  id: string;
  date: string;
  kind: Exclude<TimelineKind, 'all'>;
  title: string;
  subtitle: string;
  detail: string;
  proofId?: string;
}

export interface ImpactInitiative {
  id: string;
  category: string;
  title: string;
  organization: string;
  metric: string;
  metricLabel: string;
  summary: string;
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  proofId?: string;
}
