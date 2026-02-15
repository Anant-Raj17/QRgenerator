import { jsPDF } from "jspdf";
import type { PngSize } from "@/types/qr";

export interface QrCodeInstance {
  update: (options: { width: number; height: number }) => void;
  getRawData: (extension: "png" | "svg") => Promise<Blob | ArrayBuffer | Uint8Array | string | null | undefined>;
}

const PNG_SIZES: PngSize[] = [512, 1024, 2048];

function isBlob(value: unknown): value is Blob {
  return value instanceof Blob;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function asBlob(
  raw: Blob | ArrayBuffer | Uint8Array | string | null | undefined,
  mimeType: string
): Blob {
  if (!raw) {
    throw new Error("QR export returned empty data");
  }

  if (isBlob(raw)) {
    return raw;
  }

  if (typeof raw === "string") {
    return new Blob([raw], { type: mimeType });
  }

  if (raw instanceof ArrayBuffer) {
    return new Blob([raw], { type: mimeType });
  }

  return new Blob([new Uint8Array(raw)], { type: mimeType });
}

async function getPngBlob(qr: QrCodeInstance, size: PngSize): Promise<Blob> {
  qr.update({ width: size, height: size });

  try {
    const raw = await qr.getRawData("png");
    return asBlob(raw, "image/png");
  } finally {
    qr.update({ width: 320, height: 320 });
  }
}

export function isPngSize(value: number): value is PngSize {
  return PNG_SIZES.includes(value as PngSize);
}

export async function exportSvg(qr: QrCodeInstance): Promise<void> {
  const raw = await qr.getRawData("svg");
  const blob = asBlob(raw, "image/svg+xml");
  triggerBlobDownload(blob, "qr-code.svg");
}

export async function exportPng(qr: QrCodeInstance, size: PngSize): Promise<void> {
  const blob = await getPngBlob(qr, size);
  triggerBlobDownload(blob, `qr-code-${size}.png`);
}

export async function exportPdfFromPng(qr: QrCodeInstance, size: PngSize): Promise<void> {
  const pngBlob = await getPngBlob(qr, size);
  const imageBytes = await pngBlob.arrayBuffer();
  const imageData = new Uint8Array(imageBytes);

  const doc = new jsPDF({
    unit: "mm",
    format: "a4"
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const qrSize = 140;
  const x = (pageWidth - qrSize) / 2;
  const y = (pageHeight - qrSize) / 2;

  doc.addImage(imageData, "PNG", x, y, qrSize, qrSize, undefined, "FAST");
  doc.save("qr-code-a4.pdf");
}
