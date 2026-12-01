import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { AuthError } from "@/lib/auth";

export function apiError(error: unknown) {
  if (error instanceof AuthError) {
    return NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.code === "UNAUTHENTICATED" ? 401 : 403 },
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", issues: error.issues },
      { status: 422 },
    );
  }

  console.error("JobHunter API error", error);
  return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
