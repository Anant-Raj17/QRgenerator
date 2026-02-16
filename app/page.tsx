"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { ExportButtons } from "@/components/export-buttons";
import { QrControls } from "@/components/qr-controls";
import { QrPreview } from "@/components/qr-preview";
import { buildQrOptions, DEFAULT_QR_STATE, getBoundedLogoScale } from "@/lib/qr-config";
import { exportPdfFromPng, exportPng, exportSvg, isPngSize, type QrCodeInstance } from "@/lib/qr-export";
import { validateContent } from "@/lib/validation";
import type { PngSize, QrState } from "@/types/qr";

const MAX_LOGO_BYTES = 5 * 1024 * 1024;

interface QRCodeStylingCtor {
  new (options: ReturnType<typeof buildQrOptions>): {
    append: (target: HTMLDivElement) => void;
    update: (options: ReturnType<typeof buildQrOptions> | { width: number; height: number }) => void;
    getRawData: QrCodeInstance["getRawData"];
  };
}

export default function HomePage() {
  const [state, setState] = useState<QrState>(DEFAULT_QR_STATE);
  const [pngSize, setPngSize] = useState<PngSize>(1024);
  const [contentError, setContentError] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const qrRef = useRef<QrCodeInstance | null>(null);

  const hasValidationError = useMemo(() => Boolean(validateContent(state.mode, state.value)), [state.mode, state.value]);

  useEffect(() => {
    const nextError = validateContent(state.mode, state.value);
    setContentError(nextError);
  }, [state.mode, state.value]);

  useEffect(() => {
    let active = true;

    const init = () => {
      if (!mountRef.current || qrRef.current) {
        return;
      }

      if (!active || !mountRef.current) {
        return;
      }

      try {
        const QRCodeStylingClass = QRCodeStyling as unknown as QRCodeStylingCtor;
        const instance = new QRCodeStylingClass(buildQrOptions(state));
        instance.append(mountRef.current);
        qrRef.current = instance;
      } catch (error) {
        setExportError(error instanceof Error ? error.message : "Could not initialize QR preview.");
      }
    };

    init();

    return () => {
      active = false;
      if (mountRef.current) {
        mountRef.current.innerHTML = "";
      }
      qrRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!qrRef.current) {
      return;
    }

    try {
      qrRef.current.update(buildQrOptions(state));
    } catch (error) {
      setExportError(error instanceof Error ? error.message : "Could not update QR preview.");
    }
  }, [state]);

  const handleLogoUpload = (file: File | null) => {
    setLogoError(null);

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setLogoError("Logo must be an image file.");
      return;
    }

    if (file.size > MAX_LOGO_BYTES) {
      setLogoError("Logo is too large. Max file size is 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;

      if (typeof result !== "string") {
        setLogoError("Could not read image data. Try another file.");
        return;
      }

      setState((prev) => ({
        ...prev,
        logoFile: file,
        logoDataUrl: result
      }));
    };
    reader.onerror = () => {
      setLogoError("Could not read image data. Try another file.");
    };
    reader.readAsDataURL(file);
  };

  const runExport = async (job: () => Promise<void>) => {
    if (!qrRef.current || hasValidationError) {
      return;
    }

    setBusy(true);
    setExportError(null);

    try {
      await job();
    } catch (error) {
      setExportError(error instanceof Error ? error.message : "Export failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="font-display text-4xl tracking-tight text-ink sm:text-5xl">QR Studio</h1>
        <p className="mt-2 max-w-2xl text-black/70">
          Build branded QR codes with custom style, logo embedding, and one-click exports in SVG, PNG, and PDF.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <QrControls
            state={state}
            contentError={contentError}
            logoError={logoError}
            onModeChange={(mode) => setState((prev) => ({ ...prev, mode }))}
            onValueChange={(value) => setState((prev) => ({ ...prev, value }))}
            onForegroundChange={(fgColor) => setState((prev) => ({ ...prev, fgColor }))}
            onBackgroundChange={(bgColor) => setState((prev) => ({ ...prev, bgColor }))}
            onDotStyleChange={(dotStyle) => setState((prev) => ({ ...prev, dotStyle }))}
            onCornerStyleChange={(cornerStyle) => setState((prev) => ({ ...prev, cornerStyle }))}
            onLogoUpload={handleLogoUpload}
            onLogoScaleChange={(logoScale) =>
              setState((prev) => ({
                ...prev,
                logoScale: getBoundedLogoScale(logoScale)
              }))
            }
            onClearLogo={() =>
              setState((prev) => ({
                ...prev,
                logoFile: undefined,
                logoDataUrl: undefined
              }))
            }
          />

          <ExportButtons
            pngSize={pngSize}
            onPngSizeChange={(size) => {
              if (isPngSize(size)) {
                setPngSize(size);
              }
            }}
            onExportSvg={async () => runExport(async () => exportSvg(qrRef.current as QrCodeInstance))}
            onExportPng={async () => runExport(async () => exportPng(qrRef.current as QrCodeInstance, pngSize))}
            onExportPdf={async () => runExport(async () => exportPdfFromPng(qrRef.current as QrCodeInstance, pngSize))}
            disabled={hasValidationError}
            busy={busy}
          />

          {exportError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {exportError}
            </p>
          )}
        </div>

        <QrPreview mountRef={mountRef} hasValidationError={hasValidationError} />
      </div>
    </main>
  );
}
