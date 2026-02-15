import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExportButtons } from "@/components/export-buttons";

describe("ExportButtons", () => {
  it("disables export actions when invalid", () => {
    render(
      <ExportButtons
        pngSize={1024}
        onPngSizeChange={vi.fn()}
        onExportSvg={vi.fn(async () => undefined)}
        onExportPng={vi.fn(async () => undefined)}
        onExportPdf={vi.fn(async () => undefined)}
        disabled
        busy={false}
      />
    );

    expect(screen.getByLabelText("Export SVG")).toBeDisabled();
    expect(screen.getByLabelText("Export PNG")).toBeDisabled();
    expect(screen.getByLabelText("Export PDF")).toBeDisabled();
  });

  it("emits png size changes", () => {
    const onPngSizeChange = vi.fn();

    render(
      <ExportButtons
        pngSize={1024}
        onPngSizeChange={onPngSizeChange}
        onExportSvg={vi.fn(async () => undefined)}
        onExportPng={vi.fn(async () => undefined)}
        onExportPdf={vi.fn(async () => undefined)}
        disabled={false}
        busy={false}
      />
    );

    fireEvent.change(screen.getByLabelText("PNG size"), { target: { value: "2048" } });
    expect(onPngSizeChange).toHaveBeenCalledWith(2048);
  });
});
