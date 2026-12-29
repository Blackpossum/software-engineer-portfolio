// @vitest-environment jsdom
// F-02 AC6, AC9, AC10.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { axeViolations } from "@/test/axe";

import { SectionHead } from "./SectionHead";

const EYEBROW = "04 · Selected work";
const HEADING = "Things I've built and shipped.";

describe("SectionHead", () => {
  it("renders the eyebrow and a level 2 heading", () => {
    render(<SectionHead eyebrow={EYEBROW} heading={HEADING} />);
    const heading = screen.getByRole("heading", { level: 2, name: HEADING });
    const root = heading.closest("[data-ui='section-head']");
    expect(root).not.toBeNull();
    expect(screen.getByText(EYEBROW)).toHaveAttribute("data-ui", "eyebrow");
    expect(root).not.toHaveAttribute("data-layout", "row");
  });

  it("switches to the row layout when meta is given", () => {
    render(
      <SectionHead eyebrow={EYEBROW} heading={HEADING} meta="5 case studies" />,
    );
    expect(screen.getByText("5 case studies")).toBeInTheDocument();
    const root = screen
      .getByRole("heading", { level: 2 })
      .closest("[data-ui='section-head']");
    expect(root).toHaveAttribute("data-layout", "row");
  });

  it("forwards native props and merges className", () => {
    render(
      <SectionHead
        className="extra"
        data-test="head"
        eyebrow={EYEBROW}
        heading={HEADING}
      />,
    );
    const root = screen
      .getByRole("heading", { level: 2 })
      .closest("[data-ui='section-head']");
    expect(root).toHaveAttribute("data-test", "head");
    expect(root).toHaveClass("extra");
    expect(root?.classList.length).toBeGreaterThan(1);
  });

  it("has no axe violations, with and without meta", async () => {
    const { container } = render(
      <div>
        <SectionHead eyebrow={EYEBROW} heading={HEADING} />
        <SectionHead
          eyebrow="05 · More on GitHub"
          heading="Smaller builds."
          meta="6 repos"
        />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
