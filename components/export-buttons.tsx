import React from "react";
import type { PngSize } from "@/types/qr";

interface ExportButtonsProps {
  pngSize: PngSize;
  onPngSizeChange: (size: PngSize) => void;
  onExportSvg: () => Promise<void>;
  onExportPng: () => Promise<void>;
  onExportPdf: () => Promise<void>;
  disabled: boolean;
  busy: boolean;
}

export function ExportButtons({
  pngSize,
  onPngSizeChange,
  onExportSvg,
  onExportPng,
  onExportPdf,
  disabled,
  busy
}: ExportButtonsProps) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl text-ink">Export</h2>
          <p className="mt-1 text-sm text-black/60">Download as SVG, PNG, or PDF.</p>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span>PNG size</span>
          <select
            className="rounded-md border border-black/20 bg-white px-3 py-2"
            value={pngSize}
            onChange={(event) => onPngSizeChange(Number(event.target.value) as PngSize)}
            aria-label="PNG size"
          >
            <option value={512}>512</option>
            <option value={1024}>1024</option>
            <option value={2048}>2048</option>
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          className="rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-black/30"
          onClick={() => void onExportSvg()}
          disabled={disabled || busy}
          aria-label="Export SVG"
        >
          Export SVG
        </button>
        <button
          type="button"
          className="rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-black/30"
          onClick={() => void onExportPng()}
          disabled={disabled || busy}
          aria-label="Export PNG"
        >
          Export PNG
        </button>
        <button
          type="button"
          className="rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-accent/50"
          onClick={() => void onExportPdf()}
          disabled={disabled || busy}
          aria-label="Export PDF"
        >
          Export PDF
        </button>
      </div>
    </section>
  );
}
