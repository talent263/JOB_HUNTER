import "server-only";

import { Prisma } from "@prisma/client";

import { cloneDemo, getDemoStore } from "@/lib/demo-store";
import { filterDemoJobs } from "@/lib/demo-data";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import type {
  Application,
  ApplicationStage,
  AppSession,
  ChecklistItem,
  Job,
  JobFilters,
  JobStatus,
  Priority,
  RecruiterJobInput,
  Role,
  TailoredCv,
} from "@/types/jobhunter";

const demoEnabled = () => process.env.DEMO_MODE !== "false";

type DatabaseJob = Prisma.JobListingGetPayload<{
  include: { _count: { select: { applications: true } } };
}>;

function toJob(job: DatabaseJob): Job {
  return {
    id: job.id,
    recruiterId: job.recruiterId,
    externalId: job.externalId,
    source: job.source,
    status: job.status,
    title: job.title,
    company: job.company,
    location: job.location,
    workMode: job.workMode,
    category: job.category,
    seniority: job.seniority,
    currency: job.currency,
    salaryMin: job.salaryMin,
    salaryMax: job.salaryMax,
    closingDate: job.closingDate?.toISOString() ?? null,
    description: job.description,
    skills: job.skills,
    applyUrl: job.applyUrl,
    createdAt: job.createdAt.toISOString(),
    updatedAt: job.updatedAt.toISOString(),
    metrics: { saves: 0, applications: job._count.applications },
  };
}

function databaseWhere(filters: JobFilters, includeInactive: boolean): Prisma.JobListingWhereInput {
  const where: Prisma.JobListingWhereInput = {};
  if (!includeInactive) where.status = "ACTIVE";
  if (filters.status && filters.status !== "ALL") where.status = filters.status;
  if (filters.source && filters.source !== "ALL") where.source = filters.source;
  if (filters.category && filters.category !== "ALL") where.category = filters.category;
  if (filters.location && filters.location !== "ALL") where.location = filters.location;
  if (filters.workMode && filters.workMode !== "ALL") where.workMode = filters.workMode;
  if (filters.currency && filters.currency !== "ALL") where.currency = filters.currency;
  if (filters.query?.trim()) {
    const query = filters.query.trim();
    where.OR = [
      { title: { contains: query, mode: "insensitive" } },
      { company: { contains: query, mode: "insensitive" } },
      { location: { contains: query, mode: "insensitive" } },
      { category: { contains: query, mode: "insensitive" } },
      { skills: { hasSome: query.split(/\s+/).filter(Boolean) } },
    ];
  }
  return where;
}

export async function listJobs(filters: JobFilters = {}, includeInactive = false): Promise<Job[]> {
  if (isDatabaseConfigured) {
    try {
      const jobs = await prisma.jobListing.findMany({
        where: databaseWhere(filters, includeInactive),
        include: { _count: { select: { applications: true } } },
        orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      });
      return jobs.map(toJob);
    } catch (error) {
      if (!demoEnabled()) throw error;
      console.warn("Using JobHunter demo jobs because the database is unavailable.");
    }
  }

  const store = getDemoStore();
  const filteredIds = new Set(filterDemoJobs(filters, includeInactive).map((job) => job.id));
  return cloneDemo(store.jobs.filter((job) => filteredIds.has(job.id)));
}

export async function getJob(id: string): Promise<Job | null> {
  if (isDatabaseConfigured) {
    try {
      const job = await prisma.jobListing.findUnique({
        where: { id },
        include: { _count: { select: { applications: true } } },
      });
      return job ? toJob(job) : null;
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }
  return cloneDemo(getDemoStore().jobs.find((job) => job.id === id) ?? null);
}

async function ensureDatabaseProfile(session: AppSession) {
  const user = await prisma.user.upsert({
    where: { id: session.userId },
    update: { email: session.email, name: session.name, role: session.role },
    create: {
      id: session.userId,
      email: session.email,
      name: session.name,
      role: session.role,
      authProviderId: session.userId,
    },
  });

  if (session.role === "APPLICANT") {
    const applicant = await prisma.applicantProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, location: "Zimbabwe", headline: "JobHunter applicant" },
    });
    return { user, applicant, recruiter: null };
  }

  const recruiter = await prisma.recruiterProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: { userId: user.id, companyName: "LENT THE DEVELOPER Studio" },
  });
  return { user, applicant: null, recruiter };
}

export async function getApplicantProfileId(session: AppSession): Promise<string> {
  if (!isDatabaseConfigured) return "demo-applicant-profile";
  try {
    const profiles = await ensureDatabaseProfile(session);
    if (!profiles.applicant) throw new Error("Applicant profile is required.");
    return profiles.applicant.id;
  } catch (error) {
    if (!demoEnabled()) throw error;
    return "demo-applicant-profile";
  }
}

export async function getRecruiterProfileId(session: AppSession): Promise<string> {
  if (!isDatabaseConfigured) return "demo-recruiter-profile";
  try {
    const profiles = await ensureDatabaseProfile(session);
    if (!profiles.recruiter) throw new Error("Recruiter profile is required.");
    return profiles.recruiter.id;
  } catch (error) {
    if (!demoEnabled()) throw error;
    return "demo-recruiter-profile";
  }
}

export async function listRecruiterJobs(session: AppSession): Promise<Job[]> {
  const recruiterId = await getRecruiterProfileId(session);
  if (isDatabaseConfigured && recruiterId !== "demo-recruiter-profile") {
    try {
      const jobs = await prisma.jobListing.findMany({
        where: { recruiterId },
        include: { _count: { select: { applications: true } } },
        orderBy: { updatedAt: "desc" },
      });
      return jobs.map(toJob);
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  return cloneDemo(getDemoStore().jobs.filter((job) => job.recruiterId === "demo-recruiter-profile"));
}

export async function createRecruiterJob(session: AppSession, input: RecruiterJobInput): Promise<Job> {
  const recruiterId = await getRecruiterProfileId(session);
  if (isDatabaseConfigured && recruiterId !== "demo-recruiter-profile") {
    try {
      const created = await prisma.jobListing.create({
        data: {
          ...input,
          recruiterId,
          source: "DIRECT_RECRUITER",
          status: input.status ?? "DRAFT",
          closingDate: input.closingDate ? new Date(input.closingDate) : null,
        },
        include: { _count: { select: { applications: true } } },
      });
      return toJob(created);
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  const store = getDemoStore();
  const date = new Date().toISOString();
  const job: Job = {
    id: `rec-${crypto.randomUUID()}`,
    externalId: null,
    recruiterId: "demo-recruiter-profile",
    source: "DIRECT_RECRUITER",
    status: input.status ?? "DRAFT",
    ...input,
    closingDate: input.closingDate ?? null,
    createdAt: date,
    updatedAt: date,
    metrics: { saves: 0, applications: 0 },
  };
  store.jobs.unshift(job);
  return cloneDemo(job);
}

export async function updateRecruiterJob(
  session: AppSession,
  id: string,
  patch: Partial<RecruiterJobInput> & { status?: JobStatus },
): Promise<Job | null> {
  const recruiterId = await getRecruiterProfileId(session);
  if (isDatabaseConfigured && recruiterId !== "demo-recruiter-profile") {
    try {
      const existing = await prisma.jobListing.findFirst({ where: { id, recruiterId } });
      if (!existing) return null;
      const updated = await prisma.jobListing.update({
        where: { id },
        data: {
          ...patch,
          closingDate: patch.closingDate ? new Date(patch.closingDate) : undefined,
        },
        include: { _count: { select: { applications: true } } },
      });
      return toJob(updated);
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  const job = getDemoStore().jobs.find((candidate) => candidate.id === id && candidate.recruiterId === "demo-recruiter-profile");
  if (!job) return null;
  Object.assign(job, patch, { updatedAt: new Date().toISOString() });
  return cloneDemo(job);
}

export async function listApplications(session: AppSession): Promise<Application[]> {
  const applicantId = await getApplicantProfileId(session);
  if (isDatabaseConfigured && applicantId !== "demo-applicant-profile") {
    try {
      const rows = await prisma.jobApplication.findMany({
        where: { applicantId },
        include: {
          jobListing: { include: { _count: { select: { applications: true } } } },
        },
        orderBy: { updatedAt: "desc" },
      });
      return rows.map((row) => ({
        id: row.id,
        jobListingId: row.jobListingId,
        tailoredCvId: row.tailoredCvId,
        stage: row.stage,
        priority: row.priority,
        recruiterContact: row.recruiterContact,
        interviewDate: row.interviewDate?.toISOString() ?? null,
        notes: row.notes,
        checklist: Array.isArray(row.checklistJson) ? (row.checklistJson as unknown as ChecklistItem[]) : [],
        appliedAt: row.appliedAt?.toISOString() ?? null,
        updatedAt: row.updatedAt.toISOString(),
        job: toJob(row.jobListing),
      }));
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }
  return cloneDemo(getDemoStore().applications);
}

export async function createApplication(
  session: AppSession,
  input: {
    jobListingId: string;
    stage?: ApplicationStage;
    priority?: Priority;
    notes?: string;
  },
): Promise<Application | null> {
  const applicantId = await getApplicantProfileId(session);
  if (isDatabaseConfigured && applicantId !== "demo-applicant-profile") {
    try {
      const job = await prisma.jobListing.findUnique({ where: { id: input.jobListingId } });
      if (!job) return null;
      const row = await prisma.jobApplication.upsert({
        where: { applicantId_jobListingId: { applicantId, jobListingId: job.id } },
        update: { stage: input.stage ?? "WISHLIST", priority: input.priority ?? "MEDIUM", notes: input.notes },
        create: {
          applicantId,
          jobListingId: job.id,
          stage: input.stage ?? "WISHLIST",
          priority: input.priority ?? "MEDIUM",
          notes: input.notes,
          checklistJson: [],
          appliedAt: input.stage && input.stage !== "WISHLIST" ? new Date() : null,
        },
        include: { jobListing: { include: { _count: { select: { applications: true } } } } },
      });
      return {
        id: row.id,
        jobListingId: row.jobListingId,
        tailoredCvId: row.tailoredCvId,
        stage: row.stage,
        priority: row.priority,
        recruiterContact: row.recruiterContact,
        interviewDate: row.interviewDate?.toISOString() ?? null,
        notes: row.notes,
        checklist: [],
        appliedAt: row.appliedAt?.toISOString() ?? null,
        updatedAt: row.updatedAt.toISOString(),
        job: toJob(row.jobListing),
      };
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  const store = getDemoStore();
  const existing = store.applications.find((application) => application.jobListingId === input.jobListingId);
  if (existing) {
    existing.stage = input.stage ?? existing.stage;
    existing.priority = input.priority ?? existing.priority;
    existing.notes = input.notes ?? existing.notes;
    existing.updatedAt = new Date().toISOString();
    return cloneDemo(existing);
  }
  const job = store.jobs.find((candidate) => candidate.id === input.jobListingId);
  if (!job) return null;
  const date = new Date().toISOString();
  const application: Application = {
    id: `app-${crypto.randomUUID()}`,
    jobListingId: job.id,
    stage: input.stage ?? "WISHLIST",
    priority: input.priority ?? "MEDIUM",
    notes: input.notes ?? null,
    checklist: [],
    appliedAt: input.stage && input.stage !== "WISHLIST" ? date : null,
    updatedAt: date,
    job: cloneDemo(job),
  };
  store.applications.unshift(application);
  return cloneDemo(application);
}

export async function updateApplication(
  session: AppSession,
  id: string,
  patch: Partial<{
    stage: ApplicationStage;
    priority: Priority;
    recruiterContact: string | null;
    interviewDate: string | null;
    notes: string | null;
    checklist: ChecklistItem[];
    tailoredCvId: string | null;
  }>,
): Promise<Application | null> {
  const applicantId = await getApplicantProfileId(session);
  if (isDatabaseConfigured && applicantId !== "demo-applicant-profile") {
    try {
      const existing = await prisma.jobApplication.findFirst({ where: { id, applicantId } });
      if (!existing) return null;
      const row = await prisma.jobApplication.update({
        where: { id },
        data: {
          ...patch,
          checklistJson: patch.checklist,
          interviewDate:
            patch.interviewDate === null
              ? null
              : patch.interviewDate
                ? new Date(patch.interviewDate)
                : undefined,
          appliedAt:
            patch.stage && patch.stage !== "WISHLIST" && !existing.appliedAt ? new Date() : undefined,
        },
        include: { jobListing: { include: { _count: { select: { applications: true } } } } },
      });
      return {
        id: row.id,
        jobListingId: row.jobListingId,
        tailoredCvId: row.tailoredCvId,
        stage: row.stage,
        priority: row.priority,
        recruiterContact: row.recruiterContact,
        interviewDate: row.interviewDate?.toISOString() ?? null,
        notes: row.notes,
        checklist: Array.isArray(row.checklistJson) ? (row.checklistJson as unknown as ChecklistItem[]) : [],
        appliedAt: row.appliedAt?.toISOString() ?? null,
        updatedAt: row.updatedAt.toISOString(),
        job: toJob(row.jobListing),
      };
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  const application = getDemoStore().applications.find((candidate) => candidate.id === id);
  if (!application) return null;
  Object.assign(application, patch, { updatedAt: new Date().toISOString() });
  if (patch.stage && patch.stage !== "WISHLIST" && !application.appliedAt) {
    application.appliedAt = new Date().toISOString();
  }
  return cloneDemo(application);
}

export async function saveTailoredCv(session: AppSession, cv: TailoredCv): Promise<TailoredCv> {
  const applicantId = await getApplicantProfileId(session);
  if (isDatabaseConfigured && applicantId !== "demo-applicant-profile") {
    try {
      const saved = await prisma.tailoredCv.create({
        data: {
          applicantId,
          jobListingId: cv.jobListingId ?? null,
          title: cv.title,
          atsScore: cv.atsScore ?? null,
          matchedKeywords: cv.matchedKeywords,
          addedKeywords: cv.addedKeywords,
          summary: cv.summary,
          coverLetter: cv.coverLetter,
          contentJson: cv.content as unknown as Prisma.InputJsonValue,
        },
      });
      return {
        id: saved.id,
        jobListingId: saved.jobListingId,
        title: saved.title,
        atsScore: saved.atsScore,
        matchedKeywords: saved.matchedKeywords,
        addedKeywords: saved.addedKeywords,
        summary: saved.summary,
        coverLetter: saved.coverLetter,
        content: saved.contentJson as unknown as TailoredCv["content"],
        createdAt: saved.createdAt.toISOString(),
        updatedAt: saved.updatedAt.toISOString(),
      };
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }

  const stored: TailoredCv = {
    ...cloneDemo(cv),
    id: `cv-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  getDemoStore().cvs.unshift(stored);
  return cloneDemo(stored);
}

export async function updateMasterCv(session: AppSession, raw: string, content?: unknown) {
  const applicantId = await getApplicantProfileId(session);
  if (isDatabaseConfigured && applicantId !== "demo-applicant-profile") {
    try {
      return await prisma.applicantProfile.update({
        where: { id: applicantId },
        data: { masterCvRaw: raw, masterCvJson: content as Prisma.InputJsonValue | undefined },
      });
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }
  return { masterCvRaw: raw, masterCvJson: content ?? null };
}

export async function assertRecruiterOwnsJob(session: AppSession, jobId: string): Promise<boolean> {
  const recruiterId = await getRecruiterProfileId(session);
  if (isDatabaseConfigured && recruiterId !== "demo-recruiter-profile") {
    try {
      return Boolean(await prisma.jobListing.findFirst({ where: { id: jobId, recruiterId }, select: { id: true } }));
    } catch (error) {
      if (!demoEnabled()) throw error;
    }
  }
  return getDemoStore().jobs.some((job) => job.id === jobId && job.recruiterId === "demo-recruiter-profile");
}

export function roleCanWriteJob(role: Role) {
  return role === "RECRUITER";
}
