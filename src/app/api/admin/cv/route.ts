import { NextResponse, type NextRequest } from "next/server";
import { ZodError } from "zod";

import { isAuthenticated } from "@/lib/auth";
import { getCv, saveCv } from "@/lib/cv-store";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const cv = await getCv();
  return NextResponse.json({ data: cv });
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid-body" }, { status: 400 });
  }

  try {
    const saved = await saveCv(payload);
    return NextResponse.json({ ok: true, data: saved });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "validation", issues: error.issues },
        { status: 400 },
      );
    }

    console.error("[api/admin/cv] save failed", error);
    return NextResponse.json(
      {
        error: "save-failed",
        message: error instanceof Error ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}
