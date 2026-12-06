export const aiProviders = [
  { id: "gemini", name: "Google Gemini" },
  { id: "openai", name: "OpenAI" },
  { id: "anthropic", name: "Anthropic" },
] as const;

export type AIProvider = (typeof aiProviders)[number]["id"];

export const defaultAIProvider: AIProvider = "gemini";
