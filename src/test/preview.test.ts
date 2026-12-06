import { describe, expect, it } from "vitest";

import { isComplexPreviewPrompt } from "@/lib/preview";

describe("guest preview prompt gating", () => {
  it("allows simple prompts", () => {
    expect(isComplexPreviewPrompt("Write a friendly thank-you note.")).toBe(false);
  });

  it("flags requests for large builds and workflows", () => {
    expect(isComplexPreviewPrompt("Create a complete app for my new business.")).toBe(true);
    expect(isComplexPreviewPrompt("Create an app that summarizes research papers.")).toBe(true);
    expect(isComplexPreviewPrompt("Automate my weekly reporting workflow.")).toBe(true);
  });

  it("flags long prompts and multi-item plans", () => {
    expect(isComplexPreviewPrompt("x".repeat(501))).toBe(true);
    expect(isComplexPreviewPrompt("1. Research\n2. Draft\n3. Publish")).toBe(true);
  });
});
