import "server-only";
import { NextRequest } from "next/server";
import { createAuthContext } from "@/lib/auth-server";

export async function scheduleContext(request: NextRequest, adminOnly = false) {
  const context = createAuthContext(request);
  const { data, error } = await context.auth.auth.getUser();
  if (error || !data.user) {
    return { context, denied: context.json({ error: "Zaloguj się, aby zobaczyć terminarz." }, 401) };
  }
  if (adminOnly) {
    const { data: profile, error: profileError } = await context.auth
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();
    if (profileError || profile?.role !== "administrator") {
      return { context, denied: context.json({ error: "Brak uprawnienia do zapisu terminarza." }, 403) };
    }
  }
  return { context, denied: null };
}

export function validName(value: unknown, min: number, max: number): value is string {
  return typeof value === "string" && value === value.trim()
    && value.length >= min && value.length <= max
    && !/[\x00-\x1f\x7f]/u.test(value);
}

export function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/u.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu.test(value);
}

// datetime-local nie zawiera offsetu. Nieistniejące i podwójne godziny DST
// odrzucamy, aby zawsze zapisać jeden jednoznaczny moment UTC.
export function warsawInstant(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const parts = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/u.exec(value);
  if (!parts) return null;
  const [year, month, day, hour, minute] = parts.slice(1).map(Number);
  const wall = Date.UTC(year, month - 1, day, hour, minute);
  if (!Number.isFinite(wall)) return null;
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  const candidates = [60, 120]
    .map((offset) => new Date(wall - offset * 60_000))
    .filter((candidate) => {
      const formatted = Object.fromEntries(
        formatter.formatToParts(candidate).map(({ type, value: part }) => [type, part])
      );
      return Number(formatted.year) === year && Number(formatted.month) === month
        && Number(formatted.day) === day && Number(formatted.hour) === hour
        && Number(formatted.minute) === minute;
    });
  return candidates.length === 1 ? candidates[0].toISOString() : null;
}
