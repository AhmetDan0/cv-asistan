import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { buildCacheKey, readCache, writeCache } from "@/lib/cache";
import { askAssistant, buildSystemPrompt, ChatError } from "@/lib/chat";
import { getCv } from "@/lib/cv-store";
import { hitRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const bodySchema = z.object({
  message: z.string().trim().min(1).max(500),
  locale: z.enum(["tr", "en"]).default("tr"),
});

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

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

  const { message, locale } = parsed.data;

  const limit = await hitRateLimit(`chat:${clientIp(request)}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "rate-limited" },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const cacheKey = buildCacheKey(locale, message);
  const cached = await readCache(cacheKey);
  if (cached) {
    return NextResponse.json({ answer: cached, cached: true });
  }

  try {
    const cv = await getCv();
    const answer = await askAssistant({ system: buildSystemPrompt(cv), message });
    await writeCache(cacheKey, answer);
    return NextResponse.json({ answer, cached: false });
  } catch (error) {
    if (error instanceof ChatError) {
      const status =
        error.code === "rate-limit" ? 429 : error.code === "missing-key" ? 503 : 502;
      return NextResponse.json({ error: error.code }, { status });
    }

    console.error("[api/chat] unexpected error", error);
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
