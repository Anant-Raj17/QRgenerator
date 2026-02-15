import { describe, expect, it } from "vitest";
import { validateContent } from "@/lib/validation";

describe("validateContent", () => {
  it("accepts valid URL", () => {
    expect(validateContent("url", "https://example.com")).toBeNull();
  });

  it("rejects invalid URL", () => {
    expect(validateContent("url", "example.com")).toBeTruthy();
  });

  it("accepts non-empty text", () => {
    expect(validateContent("text", "hello world")).toBeNull();
  });

  it("rejects empty text", () => {
    expect(validateContent("text", "   ")).toBeTruthy();
  });
});
