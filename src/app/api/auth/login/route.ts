import { NextRequest, NextResponse } from "next/server";
import {
  createAuthContext,
  isSameOrigin,
  readSmallJson,
  safeError
} from "@/lib/auth-server";
import { validNick } from "@/lib/auth-validation";

const loginError = { error: "Nieprawidłowy nick lub hasło." };

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  }
  const input = await readSmallJson(request);
  if (
    !input ||
    typeof input.nick !== "string" ||
    !validNick(input.nick) ||
    typeof input.password !== "string" ||
    !input.password
  ) {
    return NextResponse.json(loginError, { status: 401 });
  }

  try {
    const context = createAuthContext(request);
    const { data: profile, error: profileError } = await context.admin
      .from("profiles")
      .select("id")
      .eq("nick_key", input.nick.toLowerCase())
      .maybeSingle();
    if (profileError || !profile) return context.json(loginError, 401);

    const { data: identity, error: identityError } =
      await context.admin.auth.admin.getUserById(profile.id);
    if (identityError || !identity.user?.email) {
      return context.json(loginError, 401);
    }

    const { error } = await context.auth.auth.signInWithPassword({
      email: identity.user.email,
      password: input.password
    });
    if (error) return context.json(loginError, 401);
    return context.json({ ok: true });
  } catch {
    return safeError();
  }
}
