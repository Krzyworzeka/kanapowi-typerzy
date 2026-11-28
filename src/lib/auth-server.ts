import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerConfig } from "@/lib/server-config";

export function createAuthContext(request: NextRequest) {
  const config = getSupabaseServerConfig();
  const cookieWrites: Array<(response: NextResponse) => void> = [];

  const auth = createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        cookieWrites.push((response) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set({
              name,
              value,
              ...options,
              httpOnly: true,
              sameSite: "lax",
              secure: request.nextUrl.protocol === "https:"
            });
          });
          Object.entries(headers).forEach(([name, value]) =>
            response.headers.set(name, value)
          );
        });
      }
    }
  });

  const admin = createClient(config.url, config.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  function finish(response: NextResponse) {
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("X-Content-Type-Options", "nosniff");
    cookieWrites.forEach((write) => write(response));
    return response;
  }

  function json(body: object, status = 200) {
    return finish(NextResponse.json(body, { status }));
  }

  return { auth, admin, json, finish };
}

export function safeError(status = 503) {
  return NextResponse.json(
    { error: "Usługa chwilowo niedostępna. Spróbuj ponownie." },
    { status, headers: { "Cache-Control": "private, no-store" } }
  );
}

export function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function readSmallJson(request: NextRequest) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return null;
  }
  if (Number(request.headers.get("content-length") ?? 0) > 8192) {
    return null;
  }
  try {
    const raw = await request.text();
    if (raw.length > 8192) return null;
    const body: unknown = JSON.parse(raw);
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}
