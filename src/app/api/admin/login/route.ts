import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import {
  ADMIN_COOKIE,
  ADMIN_MAX_AGE,
  createSessionToken,
  verifyPassword,
} from "@/lib/auth";

const bodySchema = z.object({ password: z.string().min(1).max(200) });

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid-body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid-body" }, { status: 400 });
  }

  if (!verifyPassword(parsed.data.password)) {
    // Slow down brute-force attempts.
    await new Promise((resolve) => setTimeout(resolve, 500));
    return NextResponse.json({ error: "invalid-password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE,
    value: createSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_MAX_AGE,
  });

  return response;
}
