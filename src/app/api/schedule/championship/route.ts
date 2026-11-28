import { NextRequest, NextResponse } from "next/server";
import { isSameOrigin, readSmallJson, safeError } from "@/lib/auth-server";
import { scheduleContext, validDate, validName } from "@/lib/schedule";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  const input = await readSmallJson(request);
  const fields: Record<string, string> = {};
  if (!validName(input?.name, 1, 100)) fields.name = "Podaj nazwę do 100 znaków.";
  if (!Number.isInteger(input?.editionYear) || (input!.editionYear as number) <= 0) fields.editionYear = "Podaj poprawny rok.";
  if (input?.discipline !== "piłka nożna") fields.discipline = "Wybierz piłkę nożną.";
  if (!validDate(input?.startsOn)) fields.startsOn = "Podaj poprawną datę początku.";
  if (!validDate(input?.endsOn)) fields.endsOn = "Podaj poprawną datę końca.";
  if (validDate(input?.startsOn) && validDate(input?.endsOn)
      && input.startsOn > input.endsOn) fields.endsOn = "Koniec nie może poprzedzać początku.";
  if (Object.keys(fields).length) return NextResponse.json({ fieldErrors: fields }, { status: 400 });

  try {
    const { context, denied } = await scheduleContext(request, true);
    if (denied) return denied;
    const { data, error } = await context.auth.from("championships")
      .insert({
        name: input!.name,
        edition_year: input!.editionYear,
        discipline: input!.discipline,
        starts_on: input!.startsOn,
        ends_on: input!.endsOn
      })
      .select("id,name,edition_year,discipline,starts_on,ends_on")
      .single();
    if (error || !data) return context.json({ error: "Nie udało się zapisać mistrzostw. Sprawdź dane." }, 400);
    return context.json({ championship: data }, 201);
  } catch {
    return safeError();
  }
}
