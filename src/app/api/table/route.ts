import { NextRequest } from "next/server";
import { createAuthContext, safeError } from "@/lib/auth-server";

export async function GET(request: NextRequest) {
  try {
    const context = createAuthContext(request);
    const { data: identity, error: authError } = await context.auth.auth.getUser();
    if (authError || !identity.user) {
      return context.json({ error: "Zaloguj się, aby zobaczyć tabelę ligi." }, 401);
    }
    const { data, error } = await context.auth.rpc("league_table");
    if (error) return safeError();
    return context.json({ table: data });
  } catch {
    return safeError();
  }
}
