import { describe, expect, it } from "vitest";
import { buildQrOptions, DEFAULT_QR_STATE, getBoundedLogoScale } from "@/lib/qr-config";

describe("buildQrOptions", () => {
  it("maps rounded styles correctly", () => {
    const options = buildQrOptions({
      ...DEFAULT_QR_STATE,
      dotStyle: "rounded",
      cornerStyle: "rounded"
    });

    expect(options.dotsOptions.type).toBe("rounded");
    expect(options.cornersSquareOptions.type).toBe("extra-rounded");
    expect(options.cornersDotOptions.type).toBe("dot");
  });

  it("keeps safe image options defaults when logo is missing", () => {
    const options = buildQrOptions({
      ...DEFAULT_QR_STATE,
      logoDataUrl: undefined
    });

    expect(options.image).toBeUndefined();
    expect(options.imageOptions).toEqual({
      hideBackgroundDots: true,
      imageSize: DEFAULT_QR_STATE.logoScale,
      margin: 4,
      crossOrigin: "anonymous"
    });
  });

  it("bounds logo scale", () => {
    expect(getBoundedLogoScale(0.05)).toBe(0.1);
    expect(getBoundedLogoScale(0.5)).toBe(0.4);
  });
});
