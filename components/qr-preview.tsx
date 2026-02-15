import React from "react";
import type { RefObject } from "react";

interface QrPreviewProps {
  mountRef: RefObject<HTMLDivElement | null>;
  hasValidationError: boolean;
}

export function QrPreview({ mountRef, hasValidationError }: QrPreviewProps) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5">
      <h2 className="font-display text-xl text-ink">Preview</h2>
      <p className="mt-1 text-sm text-black/60">Live updates while you customize.</p>

      <div className="mt-6 flex min-h-80 items-center justify-center rounded-xl border border-dashed border-black/20 bg-panel/50 p-4">
        <div ref={mountRef} aria-live="polite" aria-label="QR code preview" />
      </div>

      {hasValidationError ? (
        <p className="mt-3 text-sm text-red-700">Fix validation errors before exporting.</p>
      ) : (
        <p className="mt-3 text-sm text-emerald-700">Ready to export.</p>
      )}
    </section>
  );
}
