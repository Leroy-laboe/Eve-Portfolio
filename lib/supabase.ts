import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@supabase/supabase-js";

/**
 * Valeurs par défaut (clé anon = usage public navigateur, protégée par RLS côté Supabase).
 * Les variables `NEXT_PUBLIC_SUPABASE_*` priment si définies (.env.local, Vercel).
 */
const FALLBACK_SUPABASE_URL = "https://kwzmrnhzeiwkclyneqvv.supabase.co";
const FALLBACK_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3em1ybmh6ZWl3a2NseW5lcXZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3ODA2MjgsImV4cCI6MjA5MzM1NjYyOH0.2ks6kJ-Hf26ejuNim1wniHrQEYzzY5mgUuGxVCithXI";

function pickEnv(env: string | undefined, fallback: string): string {
  const t = env?.trim();
  return t || fallback;
}

let cached: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (cached) return cached;
  const url = pickEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, FALLBACK_SUPABASE_URL);
  const anonKey = pickEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, FALLBACK_SUPABASE_ANON_KEY);
  cached = createClient(url, anonKey);
  return cached;
}
