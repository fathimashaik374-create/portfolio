export type SkillCategoryId =
  | "programming"
  | "data-analysis"
  | "visualization"
  | "machine-learning"
  | "database"
  | "tools";

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  isPlaceholder?: boolean;
  statusLabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  period: string;
  graduationYear: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
  category: string;
  isPlaceholder?: boolean;
  note?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface PortfolioData {
  personal: {
    displayName: string;
    legalName: string;
    initials: string;
    headline: string;
    careerGoal: string;
    heroGreeting: string;
    heroIntro: string;
    availabilityBadge: string;
    location: string;
    profileImage: string;
    resumeFilePath: string;
    resumeFileName: string;
  };
  contact: {
    email: string;
    phone: string;
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinHandle: string;
  };
  about: {
    summary: string;
    paragraphs: string[];
    softSkills: string[];
    focusPillars: {
      title: string;
      description: string;
    }[];
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  navigation: NavItem[];
}
