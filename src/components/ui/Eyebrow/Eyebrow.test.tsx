// @vitest-environment jsdom
// F-02 AC9, AC10.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { axeViolations } from "@/test/axe";

import { Eyebrow } from "./Eyebrow";

describe("Eyebrow", () => {
  it("renders a paragraph with its hook", () => {
    render(<Eyebrow>01 · About</Eyebrow>);
    const eyebrow = screen.getByText("01 · About");
    expect(eyebrow.tagName).toBe("P");
    expect(eyebrow).toHaveAttribute("data-ui", "eyebrow");
  });

  it("forwards native props and merges className", () => {
    render(
      <Eyebrow className="extra" id="about-label">
        01 · About
      </Eyebrow>,
    );
    const eyebrow = screen.getByText("01 · About");
    expect(eyebrow).toHaveAttribute("id", "about-label");
    expect(eyebrow).toHaveClass("extra");
    expect(eyebrow.classList.length).toBeGreaterThan(1);
  });

  it("has no axe violations", async () => {
    const { container } = render(<Eyebrow>01 · About</Eyebrow>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
