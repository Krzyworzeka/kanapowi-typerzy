import { NextRequest, NextResponse } from "next/server";
import { createAuthContext, isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { parseGoals } from "@/lib/prediction-validation";
import { validId } from "@/lib/schedule";

export async function GET(request: NextRequest) {
  try {
    const context = createAuthContext(request);
    const { data: identity, error: authError } = await context.auth.auth.getUser();
    if (authError || !identity.user) return context.json({ error: "Zaloguj się, aby zobaczyć typy." }, 401);
    const { data, error } = await context.auth.from("predictions")
      .select("id,match_id,home_goals,away_goals,points")
      .eq("account_id", identity.user.id);
    if (error) return safeError();
    return context.json({ predictions: data });
  } catch {
    return safeError();
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const input = await readSmallJson(request);
  const homeGoals = parseGoals(input?.homeGoals);
  const awayGoals = parseGoals(input?.awayGoals);
  const fields: Record<string, string> = {};
  if (!validId(input?.matchId)) fields.matchId = "Nieprawidłowy mecz.";
  if (homeGoals === null) fields.homeGoals = "Podaj nieujemną całkowitą liczbę goli.";
  if (awayGoals === null) fields.awayGoals = "Podaj nieujemną całkowitą liczbę goli.";
  if (Object.keys(fields).length) return NextResponse.json({ fieldErrors: fields }, { status: 400 });

  try {
    const context = createAuthContext(request);
    const { data: identity, error: authError } = await context.auth.auth.getUser();
    if (authError || !identity.user) return context.json({ error: "Zaloguj się, aby zapisać typ." }, 401);
    const { data, error } = await context.auth.from("predictions")
      .upsert({
        account_id: identity.user.id,
        match_id: input!.matchId,
        home_goals: homeGoals,
        away_goals: awayGoals
      }, { onConflict: "account_id,match_id" })
      .select("id,match_id,home_goals,away_goals,points")
      .single();
    if (error || !data) {
      const closed = error?.code === "22023";
      return context.json(
        { error: closed ? "Typowanie tego meczu jest już zamknięte." : "Nie udało się zapisać typu. Spróbuj ponownie." },
        closed ? 409 : 400
      );
    }
    return context.json({ prediction: data });
  } catch {
    return safeError();
  }
}
