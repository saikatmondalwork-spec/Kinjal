export type DiagramKind =
  | 'polymer-chain'
  | 'extruder-screw'
  | 'stress-strain'
  | 'circular-loop'
  | 'mold-cavity'
  | 'composite-lamina';

export interface EngineeringInterest {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  focusTopics: string[];
  diagram: DiagramKind;
  selected: boolean;
}

export type ProjectCategory =
  | 'Polymer Material Research'
  | 'Plastic Product Design'
  | 'Injection Molding Study'
  | 'Recycling and Sustainability'
  | 'Material Testing and Characterization'
  | 'Academic Engineering Projects';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  statusLabel: string;
  isPlaceholder: boolean;
  coverImage: string;
  useSchematicVisual?: boolean;
  objective: string;
  materialsUsed: string;
  processMethod: string;
  technicalChallenges: string;
  resultsAndLearnings: string;
}

export type ProficiencyLevel =
  | 'Exploring'
  | 'Coursework'
  | 'Lab Practice'
  | 'Focused Study';

export type SkillCategoryKey =
  | 'Materials'
  | 'Processing'
  | 'Testing'
  | 'Tools'
  | 'Sustainability';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryKey;
  level: ProficiencyLevel;
  note: string;
  confirmed: boolean;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  department: string;
  duration: string;
  location: string;
  coursework: string[];
  academicInterests: string;
  isPlaceholder: boolean;
}

export type ExperienceCategory =
  | 'Internships'
  | 'Industrial Visits'
  | 'Workshops & Training'
  | 'Certifications'
  | 'Research & Achievements';

export interface ExperienceEntry {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period: string;
  summary: string;
  imageUrl?: string;
  credentialUrl?: string;
  isPlaceholder: boolean;
}

export interface ProfileData {
  name: string;
  subtitle: string;
  heroStatement: string;
  portraitUrl: string;
  aboutHeading: string;
  bio: string;
  academicBackground: string;
  interestsSummary: string;
  learningPhilosophy: string;
  centralIdea: string;
  locationLabel: string;
}

export interface ContactData {
  email: string;
  linkedinUrl: string;
  instagramUrl: string;
  githubUrl: string;
  resumeUrl: string;
  availabilityNote: string;
}

export interface BeyondStudyEntry {
  id: string;
  title: string;
  location: string;
  category: string;
  caption: string;
  imageUrl: string;
}

export interface PortfolioData {
  profile: ProfileData;
  interests: EngineeringInterest[];
  projects: ProjectItem[];
  skills: SkillItem[];
  education: EducationEntry[];
  experiences: ExperienceEntry[];
  beyondStudy: BeyondStudyEntry[];
  contact: ContactData;
}
