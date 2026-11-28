import { NextRequest, NextResponse } from "next/server";
import {
  createAuthContext,
  isSameOrigin,
  readSmallJson,
  safeError
} from "@/lib/auth-server";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  }
  const input = await readSmallJson(request);
  if (
    !input ||
    input.type !== "email" ||
    typeof input.tokenHash !== "string" ||
    input.tokenHash.length < 8 ||
    input.tokenHash.length > 2048
  ) {
    return NextResponse.json({ error: "Nie udało się potwierdzić adresu." }, { status: 400 });
  }

  try {
    const context = createAuthContext(request);
    const { error } = await context.auth.auth.verifyOtp({
      type: "email",
      token_hash: input.tokenHash
    });
    if (error) {
      return context.json({ error: "Nie udało się potwierdzić adresu." }, 400);
    }
    return context.json({ ok: true });
  } catch {
    return safeError();
  }
}
