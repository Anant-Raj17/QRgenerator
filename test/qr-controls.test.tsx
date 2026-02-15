import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QrControls } from "@/components/qr-controls";
import { DEFAULT_QR_STATE } from "@/lib/qr-config";

describe("QrControls", () => {
  it("updates mode selection", () => {
    const onModeChange = vi.fn();

    render(
      <QrControls
        state={DEFAULT_QR_STATE}
        contentError={null}
        logoError={null}
        onModeChange={onModeChange}
        onValueChange={vi.fn()}
        onForegroundChange={vi.fn()}
        onBackgroundChange={vi.fn()}
        onDotStyleChange={vi.fn()}
        onCornerStyleChange={vi.fn()}
        onLogoUpload={vi.fn()}
        onLogoScaleChange={vi.fn()}
        onClearLogo={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText("Content type"), { target: { value: "text" } });
    expect(onModeChange).toHaveBeenCalledWith("text");
  });

  it("forwards logo uploads", () => {
    const onLogoUpload = vi.fn();

    render(
      <QrControls
        state={DEFAULT_QR_STATE}
        contentError={null}
        logoError={null}
        onModeChange={vi.fn()}
        onValueChange={vi.fn()}
        onForegroundChange={vi.fn()}
        onBackgroundChange={vi.fn()}
        onDotStyleChange={vi.fn()}
        onCornerStyleChange={vi.fn()}
        onLogoUpload={onLogoUpload}
        onLogoScaleChange={vi.fn()}
        onClearLogo={vi.fn()}
      />
    );

    const file = new File(["test"], "logo.png", { type: "image/png" });
    const input = screen.getByLabelText("Upload logo") as HTMLInputElement;

    fireEvent.change(input, { target: { files: [file] } });
    expect(onLogoUpload).toHaveBeenCalledWith(file);
  });
});
