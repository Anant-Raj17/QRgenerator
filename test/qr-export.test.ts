import { describe, expect, it } from "vitest";
import { isPngSize } from "@/lib/qr-export";

describe("isPngSize", () => {
  it("accepts fixed png sizes", () => {
    expect(isPngSize(512)).toBe(true);
    expect(isPngSize(1024)).toBe(true);
    expect(isPngSize(2048)).toBe(true);
  });

  it("rejects unsupported sizes", () => {
    expect(isPngSize(256)).toBe(false);
    expect(isPngSize(4096)).toBe(false);
  });
});
