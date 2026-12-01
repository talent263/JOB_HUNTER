import type {
  Application,
  CvContent,
  Job,
  JobFilters,
  JobSource,
  Role,
} from "@/types/jobhunter";

const now = "2026-11-29T09:00:00.000Z";

export const demoJobs: Job[] = [
  {
    id: "vb-101",
    externalId: "vacancybox-zw-101",
    source: "VACANCYBOX_ZW",
    status: "ACTIVE",
    title: "Senior Full Stack Software Engineer",
    company: "Cassava Technologies Zimbabwe",
    location: "Harare",
    workMode: "HYBRID",
    category: "Software & ICT",
    seniority: "Senior",
    currency: "USD",
    salaryMin: 2800,
    salaryMax: 3600,
    closingDate: "2026-12-18T00:00:00.000Z",
    description:
      "Architect high-throughput digital platforms for enterprise and consumer customers across Southern Africa. Partner with FinTech and cloud teams to ship secure, resilient web systems.",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Microservices", "AWS"],
    applyUrl: "https://vacancybox.co.zw/jobs/senior-full-stack-engineer",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 32, applications: 18 },
  },
  {
    id: "vb-102",
    externalId: "vacancybox-zw-102",
    source: "VACANCYBOX_ZW",
    status: "ACTIVE",
    title: "FinTech Payment Integrations Specialist",
    company: "EcoCash Holdings",
    location: "Harare",
    workMode: "ONSITE",
    category: "Finance & FinTech",
    seniority: "Mid-level",
    currency: "USD_ZIG",
    salaryMin: 2200,
    salaryMax: 3000,
    closingDate: "2026-12-12T00:00:00.000Z",
    description:
      "Lead merchant gateway integrations and real-time settlement pipelines. Improve reconciliation, observability, and secure operations across local payment rails.",
    skills: ["REST APIs", "ISO 8583", "Python", "SQL", "Payment Gateways", "Security"],
    applyUrl: "https://vacancybox.co.zw/jobs/payment-integrations",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 21, applications: 12 },
  },
  {
    id: "vb-103",
    externalId: "vacancybox-zw-103",
    source: "VACANCYBOX_ZW",
    status: "ACTIVE",
    title: "Cloud & Network Infrastructure Engineer",
    company: "Liquid Intelligent Technologies",
    location: "Bulawayo",
    workMode: "HYBRID",
    category: "Telecoms & Cloud",
    seniority: "Mid-level",
    currency: "USD",
    salaryMin: 2400,
    salaryMax: 3100,
    closingDate: "2026-12-20T00:00:00.000Z",
    description:
      "Architect hybrid cloud environments and automate dependable infrastructure for enterprise connectivity. Own complex Linux, routing, and provisioning challenges.",
    skills: ["Azure", "Linux", "Kubernetes", "BGP/MPLS", "Terraform", "Cybersecurity"],
    applyUrl: "https://vacancybox.co.zw/jobs/cloud-network-engineer",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 17, applications: 8 },
  },
  {
    id: "vb-104",
    externalId: "vacancybox-zw-104",
    source: "VACANCYBOX_ZW",
    status: "ACTIVE",
    title: "Product Operations & Data Analyst",
    company: "Mukuru Zimbabwe",
    location: "Remote",
    workMode: "REMOTE",
    category: "Operations & Product",
    seniority: "Mid-level",
    currency: "USD",
    salaryMin: 1900,
    salaryMax: 2500,
    closingDate: "2026-12-15T00:00:00.000Z",
    description:
      "Build insightful product operations reporting for cross-border remittance corridors, customer onboarding, and service improvements.",
    skills: ["SQL", "Power BI", "Python", "Product Analytics", "Agile"],
    applyUrl: "https://vacancybox.co.zw/jobs/product-operations-data",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 28, applications: 14 },
  },
  {
    id: "vb-105",
    externalId: "vacancybox-zw-105",
    source: "VACANCYBOX_ZW",
    status: "ACTIVE",
    title: "Systems & ERP Administrator",
    company: "Tanganda Tea Company",
    location: "Mutare",
    workMode: "ONSITE",
    category: "Software & ICT",
    seniority: "Mid-level",
    currency: "USD_ZIG",
    salaryMin: 1500,
    salaryMax: 2200,
    closingDate: "2026-12-10T00:00:00.000Z",
    description:
      "Keep ERP operations, database backup practices, and estate connectivity healthy across a regional business environment.",
    skills: ["ERP", "SQL Server", "Windows Server", "Networking", "IT Support"],
    applyUrl: "https://vacancybox.co.zw/jobs/systems-erp-administrator",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 8, applications: 5 },
  },
  {
    id: "rec-201",
    recruiterId: "demo-recruiter-profile",
    externalId: "direct-demo-frontend",
    source: "DIRECT_RECRUITER",
    status: "ACTIVE",
    title: "Frontend React & UI Engineer",
    company: "LENT THE DEVELOPER Studio",
    location: "Harare",
    workMode: "HYBRID",
    category: "Software & ICT",
    seniority: "Mid-level",
    currency: "USD",
    salaryMin: 2100,
    salaryMax: 2700,
    closingDate: "2026-12-22T00:00:00.000Z",
    description:
      "Craft fast, accessible product interfaces used by growing Zimbabwean teams. Work across design and platform engineering to deliver polished web experiences.",
    skills: ["React", "Tailwind CSS", "TypeScript", "Next.js", "REST APIs"],
    applyUrl: "https://jobhunter.local/apply/frontend-ui-engineer",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 14, applications: 9 },
  },
  {
    id: "rec-202",
    recruiterId: "demo-recruiter-profile",
    externalId: "direct-demo-ai",
    source: "DIRECT_RECRUITER",
    status: "DRAFT",
    title: "Lead AI & Automation Engineer",
    company: "LENT THE DEVELOPER Studio",
    location: "Remote",
    workMode: "REMOTE",
    category: "Software & ICT",
    seniority: "Lead",
    currency: "USD",
    salaryMin: 3200,
    salaryMax: 4000,
    closingDate: "2026-12-28T00:00:00.000Z",
    description:
      "Lead practical AI automation systems for African enterprises. Build safe LLM workflows, modern APIs, and product-grade developer experiences.",
    skills: ["Python", "LLM APIs", "TypeScript", "RAG", "Docker", "FastAPI"],
    applyUrl: "https://jobhunter.local/apply/lead-ai-engineer",
    createdAt: now,
    updatedAt: now,
    metrics: { saves: 3, applications: 0 },
  },
];

export const demoCvContent: CvContent = {
  fullName: "LENT THE DEVELOPER",
  headline: "Full Stack Software Engineer",
  contact: "Harare, Zimbabwe · portfolio available on request",
  summary:
    "Full stack engineer focused on dependable React and TypeScript applications, service integrations, and high-quality product delivery.",
  skills: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS", "Docker"],
  experience: [
    {
      role: "Full Stack Software Engineer",
      company: "Product Engineering",
      period: "2023 – Present · Harare / Remote",
      bullets: [
        "Built reliable React and TypeScript products with accessible, responsive interfaces.",
        "Improved API performance through PostgreSQL query design and pragmatic caching.",
        "Integrated payments and operational workflows with observable, secure services.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Digital Solutions",
      period: "2021 – 2023 · Zimbabwe",
      bullets: [
        "Shipped customer portals with React, Node.js, and modern CSS systems.",
        "Automated repeatable release workflows with Docker and CI/CD practices.",
      ],
    },
  ],
  projects:
    "Payment workflow toolkit — TypeScript utilities for dependable transactional integrations.\nOperations dashboard — data-rich interface for real-time product visibility.",
  education: "Technical portfolio, continuous learning, and applied software engineering practice.",
};

export const demoMasterCv = `LENT THE DEVELOPER
Full Stack Software Engineer · Harare, Zimbabwe

SUMMARY
Full stack engineer experienced in React, TypeScript, Next.js, Node.js, PostgreSQL, service integrations, cloud workflows, and product delivery.

SKILLS
React, TypeScript, Next.js, Node.js, PostgreSQL, REST APIs, Tailwind CSS, Docker, AWS, Git, Agile

EXPERIENCE
Full Stack Software Engineer | Product Engineering | 2023 – Present
- Built reliable React and TypeScript products with accessible, responsive interfaces.
- Improved API performance through PostgreSQL query design and pragmatic caching.
- Integrated payment and operational workflows with observable, secure services.

Software Engineer | Digital Solutions | 2021 – 2023
- Shipped customer portals using React, Node.js, and modern CSS systems.
- Automated release workflows using Docker and CI/CD practices.
`;

export const demoApplications: Application[] = [
  {
    id: "app-001",
    jobListingId: "vb-101",
    tailoredCvId: "cv-001",
    stage: "INTERVIEWING",
    priority: "HIGH",
    recruiterContact: "Talent team",
    interviewDate: "2026-12-03T09:00:00.000Z",
    notes: "Prepare examples of resilient multi-currency systems and API performance work.",
    checklist: [
      { id: "check-1", label: "Tailor CV to the role", done: true },
      { id: "check-2", label: "Practice system design", done: false },
    ],
    appliedAt: "2026-11-22T00:00:00.000Z",
    updatedAt: now,
    job: demoJobs[0],
  },
  {
    id: "app-002",
    jobListingId: "rec-201",
    stage: "APPLIED",
    priority: "HIGH",
    recruiterContact: "Hiring team",
    notes: "Portfolio link and tailored project examples submitted.",
    checklist: [{ id: "check-3", label: "Send a thoughtful follow-up", done: false }],
    appliedAt: "2026-11-26T00:00:00.000Z",
    updatedAt: now,
    job: demoJobs[5],
  },
  {
    id: "app-003",
    jobListingId: "vb-104",
    stage: "WISHLIST",
    priority: "MEDIUM",
    notes: "Research the product operations focus before applying.",
    checklist: [{ id: "check-4", label: "Read the job description", done: true }],
    updatedAt: now,
    job: demoJobs[3],
  },
];

export function demoSession(role: Role = "APPLICANT") {
  return {
    userId: role === "RECRUITER" ? "demo-recruiter" : "demo-applicant",
    email: role === "RECRUITER" ? "recruiter@jobhunter.demo" : "applicant@jobhunter.demo",
    name: "LENT THE DEVELOPER",
    role,
    isDemo: true,
  };
}

export function filterDemoJobs(filters: JobFilters = {}, allStatuses = false): Job[] {
  const search = filters.query?.toLowerCase().trim();

  return demoJobs.filter((job) => {
    if (!allStatuses && job.status !== "ACTIVE") return false;
    if (filters.status && filters.status !== "ALL" && job.status !== filters.status) return false;
    if (filters.source && filters.source !== "ALL" && job.source !== filters.source) return false;
    if (filters.category && filters.category !== "ALL" && job.category !== filters.category) return false;
    if (filters.location && filters.location !== "ALL" && job.location !== filters.location) return false;
    if (filters.workMode && filters.workMode !== "ALL" && job.workMode !== filters.workMode) return false;
    if (filters.currency && filters.currency !== "ALL" && job.currency !== filters.currency) return false;
    if (!search) return true;
    return [job.title, job.company, job.location, job.category, ...job.skills]
      .join(" ")
      .toLowerCase()
      .includes(search);
  });
}

export function demoRecruiterJobs(): Job[] {
  return demoJobs.filter((job) => job.source === "DIRECT_RECRUITER");
}

export function nextDemoJob(source: JobSource = "VACANCYBOX_ZW"): Job {
  const stamp = new Date().toISOString();
  return {
    id: `fresh-${Date.now()}`,
    externalId: `fresh-${Date.now()}`,
    source,
    status: "ACTIVE",
    title: "Digital Service Delivery Specialist",
    company: "Zimbabwe Growth Network",
    location: "Harare",
    workMode: "HYBRID",
    category: "Operations & Product",
    seniority: "Mid-level",
    currency: "USD_ZIG",
    salaryMin: 1700,
    salaryMax: 2400,
    closingDate: "2026-12-30T00:00:00.000Z",
    description: "Coordinate digital service improvements across product, operations, and customer experience teams.",
    skills: ["Project Delivery", "Data Analysis", "Stakeholder Management", "Agile"],
    applyUrl: "https://vacancybox.co.zw/jobs/digital-service-delivery",
    createdAt: stamp,
    updatedAt: stamp,
    metrics: { saves: 0, applications: 0 },
  };
}
