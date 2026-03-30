import { createClient } from "@supabase/supabase-js";
import { env } from "@wizzle/config";

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};

export function createSupabaseClient() {
  return createClient<Database>(env.supabaseUrl, env.supabaseAnonKey);
}

