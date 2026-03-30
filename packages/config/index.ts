export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? process.env.EXPO_PUBLIC_APP_NAME ?? "Wizzle",
  region: "Namibia",
  audience: ["students", "teachers", "schools"] as const
};

export const env = {
  supabaseUrl:
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.EXPO_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ??
    "",
  supabaseDbUrl: process.env.SUPABASE_DB_URL ?? "",
  claudeApiKey: process.env.CLAUDE_API_KEY ?? "",
  claudeModel: process.env.CLAUDE_MODEL ?? "claude-3-haiku-20240307"
};

