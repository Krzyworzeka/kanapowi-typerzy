import { NextRequest, NextResponse } from "next/server";
import { createAuthContext, isSameOrigin, safeError } from "@/lib/auth-server";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  }
  try {
    const context = createAuthContext(request);
    const { error } = await context.auth.auth.signOut();
    if (error) return context.json({ error: "Nie udało się wylogować." }, 503);
    return context.json({ ok: true });
  } catch {
    return safeError();
  }
}
