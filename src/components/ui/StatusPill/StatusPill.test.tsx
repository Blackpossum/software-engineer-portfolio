// @vitest-environment jsdom
// F-02 AC7, AC9, AC10.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { axeViolations } from "@/test/axe";

import { StatusPill } from "./StatusPill";

const STATUS = "Open to remote roles · UTC+7";

function pill() {
  const root = screen.getByText(STATUS).closest("[data-ui='status-pill']");
  expect(root).not.toBeNull();
  return root as HTMLElement;
}

describe("StatusPill", () => {
  it("renders readable text inside the pill", () => {
    render(<StatusPill>{STATUS}</StatusPill>);
    expect(pill()).toHaveTextContent(STATUS);
  });

  it("hides the decorative dot from assistive tech", () => {
    render(<StatusPill>{STATUS}</StatusPill>);
    const hidden = pill().querySelectorAll("[aria-hidden='true']");
    expect(hidden).toHaveLength(1);
    expect(hidden[0]).toBeEmptyDOMElement();
  });

  it("forwards native props and merges className", () => {
    render(
      <StatusPill className="extra" data-test="status">
        {STATUS}
      </StatusPill>,
    );
    expect(pill()).toHaveAttribute("data-test", "status");
    expect(pill()).toHaveClass("extra");
    expect(pill().classList.length).toBeGreaterThan(1);
  });

  it("has no axe violations", async () => {
    const { container } = render(<StatusPill>{STATUS}</StatusPill>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
