export type ProjectCategory =
  | 'All'
  | 'Cafes & Hospitality'
  | 'E-Commerce'
  | 'SaaS & Dashboards'
  | 'WordPress & Web';

export type ArchiveCategory =
  | 'All'
  | 'Cafes & Food'
  | 'WordPress Websites'
  | 'Shopify & E-Commerce'
  | 'SaaS & Dashboards'
  | 'Custom Web Apps';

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
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string;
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
}

export interface StudioPlatform {
  name: string;
  role: string;
  url: string;
  displayUrl: string;
  description: string;
  tag: string;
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
