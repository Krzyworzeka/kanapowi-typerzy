import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { scheduleContext, validId, warsawInstant } from "@/lib/schedule";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const input = await readSmallJson(request);
  const fields: Record<string, string> = {};
  if (!validId(input?.championshipId)) fields.championshipId = "Brak mistrzostw.";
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
      .insert({
        championship_id: input!.championshipId,
        home_team_id: input!.homeTeamId,
        away_team_id: input!.awayTeamId,
        starts_at: instant
      })
      .select("id,championship_id,home_team_id,away_team_id,starts_at").single();
    if (error || !data) return context.json({ error: "Nie udało się zapisać meczu. Sprawdź drużyny i czas." }, 400);
    return context.json({ match: data }, 201);
  } catch {
    return safeError();
  }
}
