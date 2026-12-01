import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "APPLICANT" | "RECRUITER";
    } & DefaultSession["user"];
  }

  interface User {
    role?: "APPLICANT" | "RECRUITER";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "APPLICANT" | "RECRUITER";
  }
}
