// @vitest-environment jsdom
// F-02 AC5, AC9, AC10.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { axeViolations } from "@/test/axe";

import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders a span with default tone and size", () => {
    render(<Chip>React</Chip>);
    const chip = screen.getByText("React");
    expect(chip.tagName).toBe("SPAN");
    expect(chip).toHaveAttribute("data-ui", "chip");
    expect(chip).toHaveAttribute("data-tone", "default");
    expect(chip).toHaveAttribute("data-size", "default");
  });

  it("marks the accent tone and small size", () => {
    render(
      <Chip size="small" tone="accent">
        TypeScript
      </Chip>,
    );
    const chip = screen.getByText("TypeScript");
    expect(chip).toHaveAttribute("data-tone", "accent");
    expect(chip).toHaveAttribute("data-size", "small");
  });

  it("forwards native props and merges className", () => {
    render(
      <Chip className="extra" data-test="chip" title="Daily driver">
        React
      </Chip>,
    );
    const chip = screen.getByText("React");
    expect(chip).toHaveAttribute("data-test", "chip");
    expect(chip).toHaveAttribute("title", "Daily driver");
    expect(chip).toHaveClass("extra");
    expect(chip.classList.length).toBeGreaterThan(1);
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <div>
        <Chip>React</Chip>
        <Chip tone="accent">Next.js</Chip>
        <Chip size="small">Vite</Chip>
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
