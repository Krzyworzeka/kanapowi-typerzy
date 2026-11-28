import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { scheduleContext, validId, validName } from "@/lib/schedule";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const input = await readSmallJson(request);
  const fields: Record<string, string> = {};
  if (!validId(input?.championshipId)) fields.championshipId = "Brak mistrzostw.";
  if (!validName(input?.name, 1, 80)) fields.name = "Podaj nazwę drużyny do 80 znaków.";
  if (Object.keys(fields).length) return NextResponse.json({ fieldErrors: fields }, { status: 400 });

  try {
    const { context, denied } = await scheduleContext(request, true);
    if (denied) return denied;
    const { data, error } = await context.auth.from("teams")
      .insert({ championship_id: input!.championshipId, name: input!.name })
      .select("id,championship_id,name").single();
    if (error || !data) return context.json({ error: "Nie udało się zapisać drużyny. Sprawdź nazwę." }, 400);
    return context.json({ team: data }, 201);
  } catch {
    return safeError();
  }
}
