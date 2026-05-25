export type PageType =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'industries'
  | 'industry-detail'
  | 'case-studies'
  | 'case-study-detail'
  | 'insights'
  | 'insight-detail'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'admin'
  | 'portal';

export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  heroStatement: string;
  growthGap: string;
  ourSystem: string;
  methodology: string[];
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  deliverables: string[];
  diagnosticSteps: {
    title: string;
    description: string;
  }[];
}

export interface IndustryDetail {
  id: string;
  title: string;
  shortDesc: string;
  marketPain: string;
  opportunityStatement: string;
  systemSolution: string;
  keyStrategies: string[];
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  caseStudyRefId?: string; // Links to case-studies
  imageHref?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientName: string;
  industry: string;
  scope: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  context: string;
  growthGaps: string[];
  strategyImplemented: string[];
  funnelChanges: string[];
  outcomes: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
  };
  summary: string;
  contentMarkdown: string; // Dynamic markdown string
}

export interface QualificationForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  country: string;
  industry: string;
  monthlyBudget: string;
  servicesNeeded: string[];
  goals: string;
  currentMarketing: string;
  timeline: string;
  message: string;
}
