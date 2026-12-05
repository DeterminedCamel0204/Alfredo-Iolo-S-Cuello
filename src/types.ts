export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'email' | 'website';
  label: string;
  url: string;
  username: string;
  primary?: boolean;
}

export interface MetricHighlight {
  label: string;
  value: string;
  subtext?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Full Stack' | 'Cloud & Systems' | 'Frontend & Mobile' | 'Open Source';
  featured?: boolean;
  year: string;
  description: string;
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    keyFeatures: string[];
    technicalArchitecture: string[];
  };
  metrics?: MetricHighlight[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  starsCount?: number;
  badge?: string;
}

export interface SkillItem {
  name: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  yearsOfExp: number;
  category: string;
  description?: string;
}

export interface SkillGroup {
  id: string;
  categoryName: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Open Source';
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  honors?: string;
  details?: string[];
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  statusText: string;
  availableForOpportunities: boolean;
  email: string;
  bio: {
    summary: string;
    narrative: string[];
    coreValues: { title: string; description: string }[];
  };
  socialLinks: SocialLink[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  projects: Project[];
}
