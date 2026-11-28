import "server-only";

export type SupabaseServerConfig = {
  url: string;
  publishableKey: string;
  serviceRoleKey: string;
};

export function getSupabaseServerConfig(): SupabaseServerConfig {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !publishableKey || !serviceRoleKey) {
    throw new Error("Brak konfiguracji usługi.");
  }

  return { url, publishableKey, serviceRoleKey };
}
