export interface ProjectTechStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  cloud?: string[];
  [key: string]: string[] | undefined;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  industry: string;
  clientType: string;
  duration: string;
  image: string;
  techStack: ProjectTechStack;
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  impact?: string[];
  testimonial?: {
    quote?: string;
    author?: string;
    clientName?: string;
    role?: string;
    designation?: string;
    company?: string;
    rating?: number;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface Service {
  id: string;
  name: string;
  heroTitle: string;
  description: string;
  heroImage: string;
  about: {
    what: string;
    why: string;
    how: string;
  };
  services?: string[];
  features: Array<{
    title: string;
    desc?: string;
    description?: string;
    icon?: string;
  }>;
  process?: Array<{
    step?: string;
    title: string;
    desc?: string;
    description?: string;
  }>;
  techStack: string[] | Record<string, string[] | undefined>;
  faqs: Array<{
    q: string;
    a: string;
  }>;
  [key: string]: unknown;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  summary: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  content: string;
}

export interface IndustryData {
  id: string;
  name: string;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  introText: string;
  about: {
    what: string;
    why: string;
    how: string;
  };
  features: Array<{
    title: string;
    desc: string;
  }>;
  techStack: string[];
  faqs: Array<{
    q: string;
    a: string;
  }>;
}

export interface ProgrammaticPageData {
  serviceKey: string;
  cityKey: string;
  serviceName: string;
  cityName: string;
  stateName: string;
  titleName: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  introText: string;
  challengeText: string;
  solutionText: string;
  features: string[];
  techStack: string[];
  address: string;
  phone: string;
  lat: number;
  lng: number;
  faqs: Array<{
    q: string;
    a: string;
  }>;
  reasons: string[];
  slug: string;
}
