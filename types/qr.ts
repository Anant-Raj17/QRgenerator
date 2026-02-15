export type QrContentMode = "url" | "text";
export type QrDotStyle = "square" | "rounded";
export type QrCornerStyle = "square" | "rounded";
export type PngSize = 512 | 1024 | 2048;

export interface QrState {
  mode: QrContentMode;
  value: string;
  fgColor: string;
  bgColor: string;
  dotStyle: QrDotStyle;
  cornerStyle: QrCornerStyle;
  logoFile?: File;
  logoDataUrl?: string;
  logoScale: number;
}
