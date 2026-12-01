import "server-only";

import { demoApplications, demoCvContent, demoJobs } from "@/lib/demo-data";
import type { Application, Job, TailoredCv } from "@/types/jobhunter";

interface DemoStore {
  jobs: Job[];
  applications: Application[];
  cvs: TailoredCv[];
}

declare global {
  // eslint-disable-next-line no-var
  var jobHunterDemoStore: DemoStore | undefined;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function getDemoStore(): DemoStore {
  if (!global.jobHunterDemoStore) {
    global.jobHunterDemoStore = {
      jobs: clone(demoJobs),
      applications: clone(demoApplications),
      cvs: [
        {
          id: "cv-001",
          jobListingId: "vb-101",
          title: "Senior Full Stack Software Engineer CV",
          atsScore: 88,
          matchedKeywords: ["React", "TypeScript", "Node.js", "PostgreSQL"],
          addedKeywords: ["Microservices", "AWS"],
          summary: demoCvContent.summary,
          coverLetter:
            "Dear Hiring Team,\n\nI am excited to bring practical full-stack engineering experience to this role. My work with React, TypeScript, Node.js, and PostgreSQL aligns closely with the systems you are building.\n\nRegards,\nLENT THE DEVELOPER",
          content: clone(demoCvContent),
          createdAt: "2026-11-22T00:00:00.000Z",
          updatedAt: "2026-11-22T00:00:00.000Z",
        },
      ],
    };
  }
  return global.jobHunterDemoStore;
}

export function cloneDemo<T>(value: T): T {
  return clone(value);
}
