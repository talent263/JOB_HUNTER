import "server-only";

import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var jobHunterPrisma: PrismaClient | undefined;
}

export const isDatabaseConfigured = Boolean(
  process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("jobhunter:jobhunter@localhost:5432/jobhunter"),
);

export const prisma =
  global.jobHunterPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.jobHunterPrisma = prisma;
}
