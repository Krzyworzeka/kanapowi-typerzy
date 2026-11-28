import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { parseGoals } from "@/lib/prediction-validation";
import { scheduleContext, validId } from "@/lib/schedule";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const { id } = await params;
  const input = await readSmallJson(request);
  const home = parseGoals(input?.homeGoals);
  const away = parseGoals(input?.awayGoals);
  const fieldErrors: Record<string, string> = {};
  if (!validId(id)) fieldErrors.matchId = "Nieprawidłowy mecz.";
  if (home === null) fieldErrors.homeGoals = "Podaj nieujemną liczbę całkowitą.";
  if (away === null) fieldErrors.awayGoals = "Podaj nieujemną liczbę całkowitą.";
  if (Object.keys(fieldErrors).length) return NextResponse.json({ fieldErrors }, { status: 400 });

  try {
    const { context, denied } = await scheduleContext(request, true);
    if (denied) return denied;
    const { data, error } = await context.auth.from("matches")
      .update({ result_home: home, result_away: away })
      .eq("id", id)
      .select("id,result_home,result_away")
      .maybeSingle();
    if (error || !data) return context.json({ error: "Nie udało się zapisać wyniku. Sprawdź, czy mecz już się rozpoczął." }, 400);
    return context.json({ result: data });
  } catch {
    return safeError();
  }
}
