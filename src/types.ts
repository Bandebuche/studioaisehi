export type ProjectCategory =
  | 'All'
  | 'Flagship & Verified'
  | 'Cafes & Hospitality'
  | 'E-Commerce'
  | 'Dashboards & Portals';

export type ArchiveCategory =
  | 'All'
  | 'WordPress & Business'
  | 'E-Commerce'
  | 'Cafes & Food'
  | 'Dashboards & Portals'
  | 'Landing & Funnels';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All' | 'Flagship & Verified'>;
  flagship?: boolean;
  year: string;
  url: string;
  displayUrl: string;
  image: string;
  imageAlt: string;
  badge?: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  tradeoff: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export interface ArchiveProject {
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  url: string;
  displayUrl: string;
  description: string;
  tags: string[];
  badge?: string;
  note?: string;
}

export interface StudioPlatform {
  name: string;
  url: string;
  displayUrl: string;
  description: string;
  role: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  icon: 'palette' | 'code' | 'layers' | 'trending';
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  outputs: string[];
}

export interface GoogleProofItem {
  brand: string;
  rating: string;
  detail: string;
  url: string;
  domain: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
}
