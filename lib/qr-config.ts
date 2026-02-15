import type { QrState } from "@/types/qr";

export interface QRCodeStylingOptions {
  width: number;
  height: number;
  type: "svg";
  data: string;
  margin: number;
  qrOptions: {
    errorCorrectionLevel: "L" | "M" | "Q" | "H";
  };
  image?: string;
  imageOptions?: {
    hideBackgroundDots: boolean;
    imageSize: number;
    margin: number;
    crossOrigin: "anonymous";
  };
  dotsOptions: {
    type: "square" | "rounded";
    color: string;
  };
  backgroundOptions: {
    color: string;
  };
  cornersSquareOptions: {
    type: "square" | "extra-rounded";
    color: string;
  };
  cornersDotOptions: {
    type: "square" | "dot";
    color: string;
  };
}

export const DEFAULT_QR_STATE: QrState = {
  mode: "url",
  value: "https://example.com",
  fgColor: "#1b1b1b",
  bgColor: "#ffffff",
  dotStyle: "square",
  cornerStyle: "square",
  logoScale: 0.24
};

function clampLogoScale(value: number): number {
  return Math.max(0.1, Math.min(0.4, value));
}

export function buildQrOptions(state: QrState): QRCodeStylingOptions {
  const logoScale = clampLogoScale(state.logoScale);

  return {
    width: 320,
    height: 320,
    type: "svg",
    data: state.value,
    margin: 8,
    qrOptions: {
      errorCorrectionLevel: "H"
    },
    image: state.logoDataUrl,
    imageOptions: state.logoDataUrl
      ? {
          hideBackgroundDots: true,
          imageSize: logoScale,
          margin: 4,
          crossOrigin: "anonymous"
        }
      : undefined,
    dotsOptions: {
      type: state.dotStyle,
      color: state.fgColor
    },
    backgroundOptions: {
      color: state.bgColor
    },
    cornersSquareOptions: {
      type: state.cornerStyle === "rounded" ? "extra-rounded" : "square",
      color: state.fgColor
    },
    cornersDotOptions: {
      type: state.cornerStyle === "rounded" ? "dot" : "square",
      color: state.fgColor
    }
  };
}

export function getBoundedLogoScale(value: number): number {
  return clampLogoScale(value);
}
