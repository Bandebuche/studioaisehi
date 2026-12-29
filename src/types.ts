export type ProjectCategory =
  | 'All'
  | 'Cafes & Hospitality'
  | 'E-Commerce'
  | 'AI & SaaS'
  | 'Websites';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  tag: string;
  year: string;
  url: string;
  displayUrl: string;
  image: string;
  badge?: string;
  accentColor: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  icon: 'palette' | 'code' | 'cpu' | 'trending';
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  outputs: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceInr: string;
  priceUsd: string;
  timeline: string;
  popular?: boolean;
  idealFor: string;
  features: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface GoogleProofItem {
  brand: string;
  rating: string;
  detail: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
