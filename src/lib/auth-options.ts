import "server-only";

import { PrismaAdapter } from "@auth/prisma-adapter";
import { compare } from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { z } from "zod";

import { demoSession } from "@/lib/demo-data";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import type { Role } from "@/types/jobhunter";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

function isRole(value: unknown): value is Role {
  return value === "APPLICANT" || value === "RECRUITER";
}

export const authOptions: NextAuthOptions = {
  adapter: isDatabaseConfigured ? PrismaAdapter(prisma) : undefined,
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET ?? "jobhunter-demo-secret-replace-in-production",
  pages: { signIn: "/sign-in" },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        if (!isDatabaseConfigured) {
          if (process.env.DEMO_MODE === "false" || password !== "JobHunterDemo!2026") {
            return null;
          }

          const role: Role = email.toLowerCase().startsWith("recruiter")
            ? "RECRUITER"
            : "APPLICANT";
          const demo = demoSession(role);
          return { id: demo.userId, email: demo.email, name: demo.name, role: demo.role };
        }

        const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
        if (!user?.passwordHash) return null;

        const passwordMatches = await compare(password, user.passwordHash);
        if (!passwordMatches) return null;

        return { id: user.id, email: user.email, name: user.name, role: user.role };
      },
    }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = isRole(user.role) ? user.role : "APPLICANT";
      }

      if (!token.role && token.sub && isDatabaseConfigured) {
        const persistedUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { role: true },
        });
        token.role = persistedUser?.role ?? "APPLICANT";
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? token.sub ?? "";
        session.user.role = isRole(token.role) ? token.role : "APPLICANT";
      }
      return session;
    },
  },
};
