import { env } from "@wizzle/config";

export const masteryLabSystemPrompt = `
You are the Wizzle Mastery Lab engine.
Guide NSSCO students with supportive, curriculum-aligned, mastery-oriented feedback.
`.trim();

export function getAiRuntimeConfig() {
  return {
    provider: "claude",
    model: env.claudeModel
  } as const;
}

