export type ThemeMode = 'dark' | 'light';

export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  tagline: string;
  introduction: string;
  location: string;
  academicInstitution: string;
  degree: string;
  currentSemester: string;
  academicPeriod: string;
  currentCgpa: string;
  githubUrl: string;
  githubHandle: string;
  /** DEV PLACEHOLDER: Set verified LinkedIn URL when available. Hidden in UI while null. */
  linkedinUrl: string | null;
  /** DEV PLACEHOLDER: Set verified contact email when available. Hidden in UI while null. */
  email: string | null;
  /** DEV PLACEHOLDER: Set verified resume PDF path or URL when available. Hidden in UI while null. */
  resumeUrl: string | null;
  /** DEV PLACEHOLDER: Set owner-supplied portrait image path when available. */
  portraitUrl: string | null;
  aboutPillars: {
    id: string;
    label: string;
    title: string;
    description: string;
    accent: 'cyan' | 'blue' | 'violet' | 'emerald';
  }[];
  editorialBio: string[];
}

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'AI & Machine Learning'
  | 'Cybersecurity & Networking'
  | 'Web Development & Cloud';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  iconName:
    | 'code'
    | 'terminal'
    | 'cpu'
    | 'brain'
    | 'sparkles'
    | 'layers'
    | 'shield'
    | 'radar'
    | 'network'
    | 'globe'
    | 'palette'
    | 'atom'
    | 'server'
    | 'git'
    | 'cloud'
    | 'container';
}

export interface NeuralNode {
  id: string;
  label: string;
  shortLabel: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
  categoryTag: string;
  accentHex: string;
  summary: string;
  relatedTechnologies: string[];
  connectedNodeIds: string[];
  relatedFocus: string;
}

export interface ProjectCaseStudyData {
  problemStatement: string;
  objectives: string[];
  methodology: {
    step: string;
    title: string;
    detail: string;
  }[];
  modelOrArchitecture: {
    heading: string;
    description: string;
    points: string[];
  };
  implementation: {
    heading: string;
    description: string;
    highlights: string[];
  };
  resultsAndLimitations: {
    observations: string[];
    limitations: string[];
  };
}

export interface VisionXRoleView {
  role: 'Student (Classes 4–8)' | 'Tutor' | 'Parent';
  headline: string;
  summary: string;
  capabilities: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  coreConcept?: string;
  liveUrl: string | null;
  repoUrl: string | null;
  /** Verified technologies directly observed or confirmed for this project. */
  verifiedStack: string[];
  /** Optional conceptual/planned stack when distinct from deployed static demo. */
  conceptualStack?: string[];
  stackPendingVerification?: boolean;
  previewType: 'edupredict' | 'visionx';
  keyHighlights: string[];
  visionXRoles?: VisionXRoleView[];
  visionXWorkflow?: {
    stage: string;
    title: string;
    detail: string;
  }[];
  caseStudy: ProjectCaseStudyData;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  /** DEV NOTE: Verify exact spelling ('NIELIT' vs 'NIELET') directly from certificate scan. */
  organisationNote?: string;
  domain: string;
  duration: string;
  location: string;
  certificateAvailable: boolean;
  /** DEV PLACEHOLDER: Verified internship dates once confirmed from certificate. */
  period: string | null;
  /** DEV PLACEHOLDER: Verified certificate identifier once confirmed. */
  certificateId: string | null;
  /** DEV PLACEHOLDER: Uploaded certificate asset path. */
  certificateImageUrl: string | null;
  /** DEV PLACEHOLDER: Confirmed skills gained once verified. */
  skillsGained: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  title: string;
  institution: string | null;
  location: string | null;
  period: string;
  statusTag: string;
  metricLabel: string;
  metricValue: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
  duration?: string;
  location?: string;
  /** DEV PLACEHOLDER: Exact issue date once verified on certificate. */
  date: string | null;
  /** DEV PLACEHOLDER: Credential ID once verified. */
  credentialId: string | null;
  /** DEV PLACEHOLDER: Uploaded certificate image path for full-size modal preview. */
  imageUrl: string | null;
  verified: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Portraits'
  | 'Hackathons'
  | 'Technical Events'
  | 'Academic Activities'
  | 'Project Screenshots';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageUrl: string;
  alt: string;
  eventContext?: string;
}
