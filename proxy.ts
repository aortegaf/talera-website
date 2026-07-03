import { NextRequest, NextResponse } from "next/server";

// Rate limiting store: ip -> { count, resetAt }
// NOTE: This is in-memory and resets on server restart.
// For production multi-instance deployments, use Redis or Upstash.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const CONTACT_RATE_LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/contact" && request.method === "POST") {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (!record || now > record.resetAt) {
      rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    } else {
      if (record.count >= CONTACT_RATE_LIMIT) {
        return NextResponse.json(
          { message: "Too many requests. Please try again later." },
          {
            status: 429,
            headers: {
              "Retry-After": String(Math.ceil((record.resetAt - now) / 1000)),
            },
          }
        );
      }
      record.count += 1;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/contact"],
};
