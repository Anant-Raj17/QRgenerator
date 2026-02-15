import { z } from "zod";
import type { QrContentMode } from "@/types/qr";

const urlSchema = z
  .string()
  .trim()
  .min(1, "URL is required")
  .url("Enter a valid URL including protocol")
  .refine((value) => {
    try {
      const parsed = new URL(value);
      return parsed.protocol.length > 0;
    } catch {
      return false;
    }
  }, "URL must include a valid protocol");

const textSchema = z.string().trim().min(1, "Text is required");

export function validateContent(mode: QrContentMode, value: string): string | null {
  const schema = mode === "url" ? urlSchema : textSchema;
  const result = schema.safeParse(value);
  return result.success ? null : result.error.issues[0]?.message ?? "Invalid input";
}
