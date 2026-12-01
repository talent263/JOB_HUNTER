import "server-only";

import { cookies } from "next/headers";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth-options";
import { demoSession } from "@/lib/demo-data";
import type { AppSession, Role } from "@/types/jobhunter";

export const authProvider = process.env.AUTH_PROVIDER === "clerk" ? "clerk" : "nextauth";

function toRole(value: unknown): Role {
  return value === "RECRUITER" ? "RECRUITER" : "APPLICANT";
}

async function getClerkSession(): Promise<AppSession | null> {
  const clerk = await import("@clerk/nextjs/server");
  const authState = await clerk.auth();
  if (!authState.userId) return null;

  const user = await clerk.currentUser();
  const metadata = user?.publicMetadata as { role?: unknown } | undefined;
  const email = user?.primaryEmailAddress?.emailAddress ?? `${authState.userId}@clerk.local`;

  return {
    userId: authState.userId,
    email,
    name: user?.fullName ?? "LENT THE DEVELOPER",
    role: toRole(metadata?.role),
    isDemo: false,
  };
}

export async function getCurrentSession(): Promise<AppSession | null> {
  if (authProvider === "clerk") {
    const clerkSession = await getClerkSession();
    if (clerkSession) return clerkSession;
  } else {
    try {
      const session = await getServerSession(authOptions);
      if (session?.user?.id && session.user.email) {
        return {
          userId: session.user.id,
          email: session.user.email,
          name: session.user.name ?? "LENT THE DEVELOPER",
          role: toRole(session.user.role),
          isDemo: false,
        };
      }
    } catch {
      // Local demo mode intentionally works before a real auth provider is configured.
    }
  }

  if (process.env.DEMO_MODE !== "false") {
    const cookieStore = await cookies();
    const role = toRole(cookieStore.get("jobhunter-demo-role")?.value);
    return demoSession(role);
  }

  return null;
}

export async function requireSession(...allowedRoles: Role[]): Promise<AppSession> {
  const session = await getCurrentSession();
  if (!session) {
    throw new AuthError("UNAUTHENTICATED", "Sign in is required.");
  }
  if (allowedRoles.length > 0 && !allowedRoles.includes(session.role)) {
    throw new AuthError("FORBIDDEN", "This action is not available for your account type.");
  }
  return session;
}

export class AuthError extends Error {
  constructor(
    public readonly code: "UNAUTHENTICATED" | "FORBIDDEN",
    message: string,
  ) {
    super(message);
    this.name = "AuthError";
  }
}
