import { NextRequest } from "next/server";
import { createAuthContext, safeError } from "@/lib/auth-server";

export async function GET(request: NextRequest) {
  try {
    const context = createAuthContext(request);
    const { data, error } = await context.auth.auth.getUser();
    if (error || !data.user) {
      return context.json({ error: "Zaloguj się, aby zobaczyć konto." }, 401);
    }

    const { data: profile, error: profileError } = await context.auth
      .from("profiles")
      .select("nick,role")
      .eq("id", data.user.id)
      .single();
    if (profileError || !profile) {
      return context.json({ error: "Usługa chwilowo niedostępna." }, 503);
    }
    return context.json({ nick: profile.nick, role: profile.role });
  } catch {
    return safeError();
  }
}
