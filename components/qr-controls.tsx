import React from "react";
import type { ChangeEvent } from "react";
import type { QrState } from "@/types/qr";

interface QrControlsProps {
  state: QrState;
  contentError: string | null;
  logoError: string | null;
  onModeChange: (mode: QrState["mode"]) => void;
  onValueChange: (value: string) => void;
  onForegroundChange: (color: string) => void;
  onBackgroundChange: (color: string) => void;
  onDotStyleChange: (style: QrState["dotStyle"]) => void;
  onCornerStyleChange: (style: QrState["cornerStyle"]) => void;
  onLogoUpload: (file: File | null) => void;
  onLogoScaleChange: (scale: number) => void;
  onClearLogo: () => void;
}

export function QrControls({
  state,
  contentError,
  logoError,
  onModeChange,
  onValueChange,
  onForegroundChange,
  onBackgroundChange,
  onDotStyleChange,
  onCornerStyleChange,
  onLogoUpload,
  onLogoScaleChange,
  onClearLogo
}: QrControlsProps) {
  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onLogoUpload(file);
    event.target.value = "";
  };

  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6 shadow-lg shadow-black/5">
      <h2 className="font-display text-xl text-ink">Customize</h2>
      <p className="mt-1 text-sm text-black/60">Tune style, colors, and logo.</p>

      <div className="mt-6 grid gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span>Content type</span>
          <select
            value={state.mode}
            onChange={(event) => onModeChange(event.target.value as QrState["mode"])}
            className="rounded-md border border-black/20 bg-white px-3 py-2"
            aria-label="Content type"
          >
            <option value="url">URL</option>
            <option value="text">Text</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>{state.mode === "url" ? "URL" : "Text"}</span>
          <textarea
            value={state.value}
            onChange={(event) => onValueChange(event.target.value)}
            rows={3}
            className="rounded-md border border-black/20 bg-white px-3 py-2"
            placeholder={state.mode === "url" ? "https://example.com" : "Enter text content"}
            aria-invalid={Boolean(contentError)}
            aria-label={state.mode === "url" ? "URL value" : "Text value"}
          />
          {contentError && <span className="text-red-700">{contentError}</span>}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span>QR color</span>
            <input
              type="color"
              value={state.fgColor}
              onChange={(event) => onForegroundChange(event.target.value)}
              className="h-10 w-full rounded-md border border-black/20 bg-white"
              aria-label="QR color"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span>Background color</span>
            <input
              type="color"
              value={state.bgColor}
              onChange={(event) => onBackgroundChange(event.target.value)}
              className="h-10 w-full rounded-md border border-black/20 bg-white"
              aria-label="Background color"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span>QR dot style</span>
            <select
              value={state.dotStyle}
              onChange={(event) => onDotStyleChange(event.target.value as QrState["dotStyle"])}
              className="rounded-md border border-black/20 bg-white px-3 py-2"
              aria-label="QR dot style"
            >
              <option value="square">Square</option>
              <option value="rounded">Rounded</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span>Corner style</span>
            <select
              value={state.cornerStyle}
              onChange={(event) => onCornerStyleChange(event.target.value as QrState["cornerStyle"])}
              className="rounded-md border border-black/20 bg-white px-3 py-2"
              aria-label="Corner style"
            >
              <option value="square">Square</option>
              <option value="rounded">Rounded</option>
            </select>
          </label>
        </div>

        <div className="rounded-lg border border-black/10 bg-panel/30 p-4">
          <label className="flex flex-col gap-2 text-sm">
            <span>Logo</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/svg+xml"
              onChange={handleLogoChange}
              className="rounded-md border border-black/20 bg-white px-3 py-2"
              aria-label="Upload logo"
            />
          </label>

          <label className="mt-3 flex flex-col gap-1 text-sm">
            <span>Logo size ({Math.round(state.logoScale * 100)}%)</span>
            <input
              type="range"
              min={0.1}
              max={0.4}
              step={0.01}
              value={state.logoScale}
              onChange={(event) => onLogoScaleChange(Number(event.target.value))}
              aria-label="Logo size"
            />
          </label>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            {state.logoDataUrl ? (
              <img src={state.logoDataUrl} alt="Logo preview" className="h-12 w-12 rounded-md border border-black/15 object-contain" />
            ) : (
              <span className="text-xs text-black/60">No logo selected</span>
            )}

            <button
              type="button"
              onClick={onClearLogo}
              className="rounded-md border border-black/20 px-3 py-1.5 text-sm"
              disabled={!state.logoDataUrl}
            >
              Clear logo
            </button>
          </div>

          {logoError && <p className="mt-2 text-sm text-red-700">{logoError}</p>}
        </div>
      </div>
    </section>
  );
}
