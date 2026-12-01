export const roles = ["APPLICANT", "RECRUITER"] as const;
export type Role = (typeof roles)[number];

export const currencies = ["USD", "ZIG", "USD_ZIG"] as const;
export type Currency = (typeof currencies)[number];

export const jobSources = ["VACANCYBOX_ZW", "DIRECT_RECRUITER"] as const;
export type JobSource = (typeof jobSources)[number];

export const jobStatuses = ["ACTIVE", "DRAFT", "CLOSED"] as const;
export type JobStatus = (typeof jobStatuses)[number];

export const workModes = ["REMOTE", "HYBRID", "ONSITE"] as const;
export type WorkMode = (typeof workModes)[number];

export const applicationStages = [
  "WISHLIST",
  "APPLIED",
  "INTERVIEWING",
  "OFFER",
  "REJECTED",
] as const;
export type ApplicationStage = (typeof applicationStages)[number];

export const priorities = ["LOW", "MEDIUM", "HIGH"] as const;
export type Priority = (typeof priorities)[number];

export interface AppSession {
  userId: string;
  email: string;
  name: string;
  role: Role;
  isDemo: boolean;
}

export interface Job {
  id: string;
  recruiterId?: string | null;
  externalId?: string | null;
  source: JobSource;
  status: JobStatus;
  title: string;
  company: string;
  location: string;
  workMode: WorkMode;
  category: string;
  seniority: string;
  currency: Currency;
  salaryMin?: number | null;
  salaryMax?: number | null;
  closingDate?: string | null;
  description: string;
  skills: string[];
  applyUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  metrics?: {
    saves: number;
    applications: number;
  };
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface Application {
  id: string;
  jobListingId: string;
  tailoredCvId?: string | null;
  stage: ApplicationStage;
  priority: Priority;
  recruiterContact?: string | null;
  interviewDate?: string | null;
  notes?: string | null;
  checklist: ChecklistItem[];
  appliedAt?: string | null;
  updatedAt: string;
  job: Job;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface CvContent {
  fullName: string;
  headline: string;
  contact: string;
  summary: string;
  skills: string[];
  experience: ExperienceEntry[];
  projects: string;
  education: string;
}

export interface TailoredCv {
  id?: string;
  jobListingId?: string | null;
  title: string;
  atsScore?: number | null;
  matchedKeywords: string[];
  addedKeywords: string[];
  summary: string;
  coverLetter: string;
  content: CvContent;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobFilters {
  query?: string;
  source?: JobSource | "ALL";
  category?: string | "ALL";
  location?: string | "ALL";
  workMode?: WorkMode | "ALL";
  currency?: Currency | "ALL";
  status?: JobStatus | "ALL";
}

export interface RecruiterJobInput {
  title: string;
  company: string;
  location: string;
  workMode: WorkMode;
  category: string;
  seniority: string;
  currency: Currency;
  salaryMin?: number | null;
  salaryMax?: number | null;
  closingDate?: string | null;
  description: string;
  skills: string[];
  status?: JobStatus;
  applyUrl?: string | null;
}

export const stageLabels: Record<ApplicationStage, string> = {
  WISHLIST: "Wishlist",
  APPLIED: "Applied",
  INTERVIEWING: "Interviewing",
  OFFER: "Offer",
  REJECTED: "Rejected",
};

export const sourceLabels: Record<JobSource, string> = {
  VACANCYBOX_ZW: "VacancyBox ZW",
  DIRECT_RECRUITER: "Direct recruiter",
};

export const currencyLabels: Record<Currency, string> = {
  USD: "USD",
  ZIG: "ZiG",
  USD_ZIG: "USD + ZiG",
};

export const workModeLabels: Record<WorkMode, string> = {
  REMOTE: "Remote",
  HYBRID: "Hybrid",
  ONSITE: "On-site",
};
