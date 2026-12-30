import rawData from '../../shared/portfolioData.json';

export interface SocialLinkConfig {
  label: string;
  url: string | null;
  handle: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string | null;
  location: string;
  period: string;
  status: string;
  metricLabel: string;
  metricValue: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
  isPlaceholderPeriod: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  isPlaceholder: boolean;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  previewKind: 'analytics' | 'fullstack' | 'neural';
  highlights: string[];
}

export interface PortfolioData {
  identity: {
    brandMark: string;
    name: string;
    headline: string;
    title: string;
    typingRoles: string[];
    location: string;
    shortIntro: string;
    aboutParagraphs: string[];
    interests: string[];
    avatarUrl: string | null;
    avatarPlaceholderNote: string;
    resumeUrl: string | null;
    resumePlaceholderNote: string;
  };
  contact: {
    email: string | null;
    emailPlaceholderNote: string;
    github: SocialLinkConfig;
    linkedin: SocialLinkConfig;
    instagram: SocialLinkConfig;
  };
  education: EducationItem[];
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  assistant: {
    name: string;
    modelId: string;
    welcomeMessage: string;
  };
}

export interface PlaceholderDialogInfo {
  title: string;
  message: string;
  configHint: string;
}

export const portfolioData = rawData as PortfolioData;
