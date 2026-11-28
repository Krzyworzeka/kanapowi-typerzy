export function parseGoals(value: unknown): number | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  if (typeof value === "string" && !/^\d+$/u.test(value)) return null;
  const number = Number(value);
  return Number.isInteger(number) && number >= 0 && number <= 2_147_483_647
    ? number : null;
}
