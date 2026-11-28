import { NextRequest } from "next/server";
import { safeError } from "@/lib/auth-server";
import { scheduleContext } from "@/lib/schedule";

export async function GET(request: NextRequest) {
  try {
    const { context, denied } = await scheduleContext(request);
    if (denied) return denied;
    const [championship, teams, matches] = await Promise.all([
      context.auth.from("championships")
        .select("id,name,edition_year,discipline,starts_on,ends_on")
        .maybeSingle(),
      context.auth.from("teams").select("id,championship_id,name").order("name"),
      context.auth.from("match_public")
        .select("id,championship_id,home_team_id,away_team_id,starts_at,result_home,result_away,status")
        .order("starts_at")
    ]);
    if (championship.error || teams.error || matches.error) return safeError();
    return context.json({
      championship: championship.data,
      teams: teams.data,
      matches: matches.data
    });
  } catch {
    return safeError();
  }
}
