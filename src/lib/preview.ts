export const FREE_PREVIEW_MESSAGES = 10;
export const PREVIEW_MESSAGE_COUNT_KEY = "nexora.previewMessages";

const complexPromptPattern =
  /\b(?:multi[- ]agent|workflow|automation|automate|orchestrat(?:e|ion)|end[- ]to[- ]end|full[- ]stack|production[- ]ready)\b|\b(?:build|create|develop|design|implement)\b.{0,80}\b(?:(?:complete|full|entire)\s+)?(?:app(?:lication)?|website|platform|system|chatbot)\b/i;

export function isComplexPreviewPrompt(prompt: string): boolean {
  const trimmedPrompt = prompt.trim();
  const numberedItems = trimmedPrompt.match(/(?:^|\n)\s*(?:\d+[.)]|[-*])\s+/g) ?? [];

  return trimmedPrompt.length > 500 || complexPromptPattern.test(trimmedPrompt) || numberedItems.length >= 3;
}
