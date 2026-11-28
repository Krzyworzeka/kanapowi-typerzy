import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { scheduleContext, validId, warsawInstant } from "@/lib/schedule";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const { id } = await params;
  const input = await readSmallJson(request);
  const fields: Record<string, string> = {};
  if (!validId(id)) fields.matchId = "Nieprawidłowy mecz.";
  if (!validId(input?.homeTeamId)) fields.homeTeamId = "Wybierz gospodarzy.";
  if (!validId(input?.awayTeamId)) fields.awayTeamId = "Wybierz gości.";
  if (input?.homeTeamId === input?.awayTeamId) fields.awayTeamId = "Wybierz inną drużynę.";
  const instant = warsawInstant(input?.localStart);
  if (!instant) fields.localStart = "Podaj jednoznaczną datę i godzinę w Polsce.";
  if (Object.keys(fields).length) return NextResponse.json({ fieldErrors: fields }, { status: 400 });

  try {
    const { context, denied } = await scheduleContext(request, true);
    if (denied) return denied;
    const { data, error } = await context.auth.from("matches")
      .update({ home_team_id: input!.homeTeamId, away_team_id: input!.awayTeamId, starts_at: instant })
      .eq("id", id)
      .select("id,championship_id,home_team_id,away_team_id,starts_at")
      .maybeSingle();
    if (error || !data) return context.json({ error: "Nie udało się poprawić meczu. Sprawdź czas i drużyny." }, 400);
    return context.json({ match: data });
  } catch {
    return safeError();
  }
}
