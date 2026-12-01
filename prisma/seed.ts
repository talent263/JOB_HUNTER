import { PrismaClient, Role, Currency, JobSource, JobStatus, WorkMode, ApplicationStage, Priority } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const jobs = [
  {
    externalId: "vacancybox-zw-101",
    source: JobSource.VACANCYBOX_ZW,
    status: JobStatus.ACTIVE,
    title: "Senior Full Stack Software Engineer",
    company: "Cassava Technologies Zimbabwe",
    location: "Harare",
    workMode: WorkMode.HYBRID,
    category: "Software & ICT",
    seniority: "Senior",
    currency: Currency.USD,
    salaryMin: 2800,
    salaryMax: 3600,
    closingDate: new Date("2026-12-18"),
    description: "Build resilient digital platforms for enterprise and consumer customers across Southern Africa. Partner with product, cloud, and FinTech teams to ship secure, high-throughput experiences.",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Microservices"],
    applyUrl: "https://vacancybox.co.zw/jobs/senior-full-stack-engineer",
  },
  {
    externalId: "vacancybox-zw-102",
    source: JobSource.VACANCYBOX_ZW,
    status: JobStatus.ACTIVE,
    title: "FinTech Payment Integrations Specialist",
    company: "EcoCash Holdings",
    location: "Harare",
    workMode: WorkMode.ONSITE,
    category: "Finance & FinTech",
    seniority: "Mid-level",
    currency: Currency.USD_ZIG,
    salaryMin: 2200,
    salaryMax: 3000,
    closingDate: new Date("2026-12-12"),
    description: "Lead merchant payment gateway integrations and real-time settlement pipelines. Improve reconciliation, observability, and security across local payment rails.",
    skills: ["REST APIs", "Python", "SQL", "Payment Gateways", "ISO 8583", "Security"],
    applyUrl: "https://vacancybox.co.zw/jobs/payment-integrations",
  },
  {
    externalId: "vacancybox-zw-103",
    source: JobSource.VACANCYBOX_ZW,
    status: JobStatus.ACTIVE,
    title: "Cloud & Network Infrastructure Engineer",
    company: "Liquid Intelligent Technologies",
    location: "Bulawayo",
    workMode: WorkMode.HYBRID,
    category: "Telecoms & Cloud",
    seniority: "Mid-level",
    currency: Currency.USD,
    salaryMin: 2400,
    salaryMax: 3100,
    closingDate: new Date("2026-12-20"),
    description: "Design cloud deployments and manage enterprise routing and connectivity. Automate reliable infrastructure for customers across Zimbabwe.",
    skills: ["Azure", "Linux", "Kubernetes", "Terraform", "BGP/MPLS", "Cybersecurity"],
    applyUrl: "https://vacancybox.co.zw/jobs/cloud-network-engineer",
  },
  {
    externalId: "vacancybox-zw-104",
    source: JobSource.VACANCYBOX_ZW,
    status: JobStatus.ACTIVE,
    title: "Product Operations & Data Analyst",
    company: "Mukuru Zimbabwe",
    location: "Remote",
    workMode: WorkMode.REMOTE,
    category: "Operations & Product",
    seniority: "Mid-level",
    currency: Currency.USD,
    salaryMin: 1900,
    salaryMax: 2500,
    closingDate: new Date("2026-12-15"),
    description: "Use data to improve cross-border remittance corridors, onboarding funnels, and service operations. Build dashboards that guide product decisions.",
    skills: ["SQL", "Power BI", "Python", "Product Analytics", "Agile"],
    applyUrl: "https://vacancybox.co.zw/jobs/product-operations-data",
  },
  {
    externalId: "vacancybox-zw-105",
    source: JobSource.VACANCYBOX_ZW,
    status: JobStatus.ACTIVE,
    title: "Systems & ERP Administrator",
    company: "Tanganda Tea Company",
    location: "Mutare",
    workMode: WorkMode.ONSITE,
    category: "Software & ICT",
    seniority: "Mid-level",
    currency: Currency.USD_ZIG,
    salaryMin: 1500,
    salaryMax: 2200,
    closingDate: new Date("2026-12-10"),
    description: "Own ERP operations, database backups, and branch connectivity for a regional business. Keep systems dependable and well documented.",
    skills: ["ERP", "SQL Server", "Windows Server", "Networking", "IT Support"],
    applyUrl: "https://vacancybox.co.zw/jobs/systems-erp-administrator",
  },
];

async function main() {
  const passwordHash = await hash("JobHunterDemo!2026", 12);

  const applicant = await prisma.user.upsert({
    where: { email: "applicant@jobhunter.demo" },
    update: { role: Role.APPLICANT, passwordHash, name: "LENT THE DEVELOPER" },
    create: {
      email: "applicant@jobhunter.demo",
      name: "LENT THE DEVELOPER",
      role: Role.APPLICANT,
      authProviderId: "demo-applicant",
      passwordHash,
      applicant: {
        create: {
          headline: "Full Stack Software Engineer",
          location: "Harare, Zimbabwe",
          preferredCurrency: Currency.USD,
          masterCvRaw: "LENT THE DEVELOPER\nFull Stack Software Engineer\nReact, TypeScript, Node.js, PostgreSQL, cloud systems, and product delivery.",
        },
      },
    },
    include: { applicant: true },
  });

  const recruiter = await prisma.user.upsert({
    where: { email: "recruiter@jobhunter.demo" },
    update: { role: Role.RECRUITER, passwordHash, name: "LENT THE DEVELOPER" },
    create: {
      email: "recruiter@jobhunter.demo",
      name: "LENT THE DEVELOPER",
      role: Role.RECRUITER,
      authProviderId: "demo-recruiter",
      passwordHash,
      recruiter: {
        create: {
          companyName: "LENT THE DEVELOPER Studio",
          website: "https://jobhunter.local",
          verified: true,
        },
      },
    },
    include: { recruiter: true },
  });

  for (const job of jobs) {
    await prisma.jobListing.upsert({
      where: { externalId: job.externalId },
      update: job,
      create: job,
    });
  }

  const directJob = await prisma.jobListing.upsert({
    where: { externalId: "direct-demo-frontend" },
    update: {},
    create: {
      recruiterId: recruiter.recruiter!.id,
      externalId: "direct-demo-frontend",
      source: JobSource.DIRECT_RECRUITER,
      status: JobStatus.ACTIVE,
      title: "Frontend React & UI Engineer",
      company: "LENT THE DEVELOPER Studio",
      location: "Harare",
      workMode: WorkMode.HYBRID,
      category: "Software & ICT",
      seniority: "Mid-level",
      currency: Currency.USD,
      salaryMin: 2100,
      salaryMax: 2700,
      closingDate: new Date("2026-12-22"),
      description: "Craft fast, accessible payment and workflow interfaces used by growing Zimbabwean teams. Collaborate closely with product and platform engineering.",
      skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "REST APIs"],
      applyUrl: "https://jobhunter.local/apply/frontend-ui-engineer",
    },
  });

  const targetJob = await prisma.jobListing.findUniqueOrThrow({
    where: { externalId: "vacancybox-zw-101" },
  });

  const tailoredCv = await prisma.tailoredCv.upsert({
    where: { id: "demo-tailored-cv" },
    update: {},
    create: {
      id: "demo-tailored-cv",
      applicantId: applicant.applicant!.id,
      jobListingId: targetJob.id,
      title: "Senior Full Stack Software Engineer CV",
      atsScore: 88,
      matchedKeywords: ["React", "TypeScript", "Node.js", "PostgreSQL"],
      addedKeywords: ["Microservices", "AWS"],
      summary: "Full stack engineer experienced in reliable web applications, payment integrations, and cloud-native delivery.",
      coverLetter: "Dear Hiring Team,\n\nI am excited to bring practical full-stack engineering experience to this role. My work with React, TypeScript, Node.js, and PostgreSQL aligns closely with the systems you are building.\n\nRegards,\nLENT THE DEVELOPER",
      contentJson: {
        fullName: "LENT THE DEVELOPER",
        headline: "Senior Full Stack Software Engineer",
        contact: "Harare, Zimbabwe · portfolio available on request",
        skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
        experience: [],
        education: "Technical portfolio and continuing professional development",
      },
    },
  });

  await prisma.jobApplication.upsert({
    where: {
      applicantId_jobListingId: {
        applicantId: applicant.applicant!.id,
        jobListingId: targetJob.id,
      },
    },
    update: {},
    create: {
      applicantId: applicant.applicant!.id,
      jobListingId: targetJob.id,
      tailoredCvId: tailoredCv.id,
      stage: ApplicationStage.INTERVIEWING,
      priority: Priority.HIGH,
      recruiterContact: "Talent team",
      interviewDate: new Date("2026-12-03T09:00:00+02:00"),
      notes: "Prepare examples of resilient multi-currency systems and API performance work.",
      checklistJson: [
        { id: "prepare-cv", label: "Tailor CV", done: true },
        { id: "practice", label: "Practice system design", done: false },
      ],
      appliedAt: new Date("2026-11-22"),
    },
  });

  await prisma.jobApplication.upsert({
    where: {
      applicantId_jobListingId: {
        applicantId: applicant.applicant!.id,
        jobListingId: directJob.id,
      },
    },
    update: {},
    create: {
      applicantId: applicant.applicant!.id,
      jobListingId: directJob.id,
      stage: ApplicationStage.APPLIED,
      priority: Priority.HIGH,
      notes: "Portfolio link and tailored project examples submitted.",
      checklistJson: [{ id: "follow-up", label: "Send a thoughtful follow-up", done: false }],
      appliedAt: new Date("2026-11-26"),
    },
  });

  console.info("JobHunter seed complete.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
